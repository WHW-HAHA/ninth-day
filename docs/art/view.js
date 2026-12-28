(()=>{var ag=Object.defineProperty;var og=(i,e)=>{for(var t in e)ag(i,t,{get:e[t],enumerable:!0})};var Ld=0,Jh=1,Nd=2;var cs=1,Ud=2,Tr=3,hs=0,Sn=1,bt=2,Fi=0,us=1,An=2,jh=3,Qh=4,pi=5;var Is=100,Fd=101,Od=102,Bd=103,kd=104,zd=200,si=201,Hd=202,Gd=203,eu=204,Oi=205,Vd=206,Wd=207,qd=208,Xd=209,Yd=210,Zd=211,$d=212,Kd=213,Jd=214,il=0,sl=1,rl=2,hr=3,al=4,ol=5,ll=6,cl=7,Fl=0,jd=1,Qd=2,mi=0,tu=1,nu=2,iu=3,su=4,ru=5,au=6,ou=7,zh="attached",ep="detached",lu=300,Ds=301,Ar=302,Ol=303,Bl=304,ur=1e3,ci=1001,hl=1002,sn=1003,tp=1004;var Na=1005;var _t=1006,kl=1007;var On=1008;var hn=1009,cu=1010,hu=1011,Rr=1012,zl=1013,Bn=1014,kn=1015,Ct=1016,Hl=1017,Gl=1018,Ls=1020,uu=35902,fu=35899,du=1021,pu=1022,wn=1023,Pi=1026,Bi=1027,ki=1028,Vl=1029,gi=1030,Wl=1031;var ql=1033,Ua=33776,Fa=33777,Oa=33778,Ba=33779,Xl=35840,Yl=35841,Zl=35842,$l=35843,Kl=36196,Jl=37492,jl=37496,Ql=37488,ec=37489,ka=37490,tc=37491,nc=37808,ic=37809,sc=37810,rc=37811,ac=37812,oc=37813,lc=37814,cc=37815,hc=37816,uc=37817,fc=37818,dc=37819,pc=37820,mc=37821,gc=36492,xc=36494,vc=36495,_c=36283,yc=36284,za=36285,bc=36286;var la=2300,ul=2301,tl=2302,Hh=2303,Gh=2400,Vh=2401,Wh=2402;var np=3200;var Ha=0,ip=1,zi="",Ln="srgb",ca="srgb-linear",ha="linear",pt="srgb";var nl=7680;var sp=519,rp=512,ap=513,op=514,Ga=515,lp=516,cp=517,mu=518,gu=519,xu=35044,Hi=35048;var Va="300 es",qn=2e3,fr=2001;function lg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function cg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hp(){let i=ua("canvas");return i.style.display="block",i}var $f={},dr=null;function fa(...i){let e="THREE."+i.shift();dr?dr("log",e,...i):console.log(e,...i)}function up(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=up(i);let e="THREE."+i.shift();if(dr)dr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ze(...i){i=up(i);let e="THREE."+i.shift();if(dr)dr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function oa(...i){let e=i.join(" ");e in $f||($f[e]=!0,ke(...i))}function fp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var dp={[il]:il,[rl]:ll,[al]:al,[hr]:ol,[sl]:sl,[ll]:rl,[cl]:cl,[ol]:hr},hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mh=Math.PI/180,fl=180/Math.PI;function fs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function hg(i,e){return(i%e+e)%e}function gh(i,e,t){return(1-t)*i+t*e}function pp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Mc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mp(i,e){if(e.constructor===Float32Array)return i;let t=Mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function gp(i,e){if(e.constructor===Float32Array)return i;let t=Mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ue=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],g=r[a+3];if(u!==g||l!==f||c!==d||h!==m){let p=l*f+c*d+h*m+u*g;p<0&&(f=-f,d=-d,m=-m,g=-g,p=-p);let x=1-o;if(p<.9995){let v=Math.acos(p),b=Math.sin(v);x=Math.sin(x*v)/b,o=Math.sin(o*v)/b,l=l*x+f*o,c=c*x+d*o,h=h*x+m*o,u=u*x+g*o}else{l=l*x+f*o,c=c*x+d*o,h=h*x+m*o,u=u*x+g*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-o*d,e[t+2]=c*m+h*d+o*f-l*u,e[t+3]=h*m-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xh.copy(this).projectOnVector(e),this.sub(xh)}reflect(e){return this.sub(xh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xh=new k,Kf=new rn,Ve=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],g=s[0],p=s[3],x=s[6],v=s[1],b=s[4],_=s[7],E=s[2],T=s[5],y=s[8];return r[0]=a*g+o*v+l*E,r[3]=a*p+o*b+l*T,r[6]=a*x+o*_+l*y,r[1]=c*g+h*v+u*E,r[4]=c*p+h*b+u*T,r[7]=c*x+h*_+u*y,r[2]=f*g+d*v+m*E,r[5]=f*p+d*b+m*T,r[8]=f*x+d*_+m*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=u*g,e[1]=(s*c-h*n)*g,e[2]=(o*n-s*a)*g,e[3]=f*g,e[4]=(h*t-s*l)*g,e[5]=(s*r-o*t)*g,e[6]=d*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return oa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vh.makeScale(e,t)),this}rotate(e){return oa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vh.makeRotation(-e)),this}translate(e,t){return oa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vh=new Ve,Jf=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jf=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ug(){let i={enabled:!0,workingColorSpace:ca,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pt&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(s.r=cr(s.r),s.g=cr(s.g),s.b=cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ca]:{primaries:e,whitePoint:n,transfer:ha,toXYZ:Jf,fromXYZ:jf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Jf,fromXYZ:jf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),i}var at=ug();function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $s,dl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$s===void 0&&($s=ua("canvas")),$s.width=e.width,$s.height=e.height;let s=$s.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=$s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ua("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ci(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ci(t[n]/255)*255):t[n]=Ci(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fg=0,pr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=fs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_h(s[a].image)):r.push(_h(s[a]))}else r=_h(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function _h(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var dg=0,yh=new k,bn=class i extends hi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ci,s=ci,r=_t,a=On,o=wn,l=hn,c=i.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=fs(),this.name="",this.source=new pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yh).x}get height(){return this.source.getSize(yh).y}get depth(){return this.source.getSize(yh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ur:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case hl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ur:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case hl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=lu;bn.DEFAULT_ANISOTROPY=1;var lt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],g=l[2],p=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,_=(d+1)/2,E=(x+1)/2,T=(h+f)/4,y=(u+g)/4,S=(m+p)/4;return b>_&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=y/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=y/r,s=S/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-m)*(p-m)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(u-g)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pl=class extends hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new pr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tt=class extends pl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},da=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ss=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Oe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,m,g,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,m,g,p)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,m,g,p){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=m,x[11]=g,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ks.setFromMatrixColumn(e,0).length(),r=1/Ks.setFromMatrixColumn(e,1).length(),a=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,m=o*h,g=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-g*c,t[9]=-o*l,t[2]=g-f*c,t[6]=m+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,m=c*h,g=c*u;t[0]=f+g*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=g+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,m=c*h,g=c*u;t[0]=f-g*o,t[4]=-a*u,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=g-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,m=o*h,g=o*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+g,t[1]=l*u,t[5]=g*c+f,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,m=o*l,g=o*c;t[0]=l*h,t[4]=g-f*u,t[8]=m*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-g*u}else if(e.order==="XZY"){let f=a*l,d=a*c,m=o*l,g=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+g,t[5]=a*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=o*h,t[10]=g*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pg,e,mg)}lookAt(e,t,n){let s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),ji.crossVectors(n,In),ji.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),ji.crossVectors(n,In)),ji.normalize(),Co.crossVectors(In,ji),s[0]=ji.x,s[4]=Co.x,s[8]=In.x,s[1]=ji.y,s[5]=Co.y,s[9]=In.y,s[2]=ji.z,s[6]=Co.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],g=n[6],p=n[10],x=n[14],v=n[3],b=n[7],_=n[11],E=n[15],T=s[0],y=s[4],S=s[8],R=s[12],C=s[1],L=s[5],P=s[9],H=s[13],D=s[2],B=s[6],q=s[10],Y=s[14],ue=s[3],I=s[7],N=s[11],z=s[15];return r[0]=a*T+o*C+l*D+c*ue,r[4]=a*y+o*L+l*B+c*I,r[8]=a*S+o*P+l*q+c*N,r[12]=a*R+o*H+l*Y+c*z,r[1]=h*T+u*C+f*D+d*ue,r[5]=h*y+u*L+f*B+d*I,r[9]=h*S+u*P+f*q+d*N,r[13]=h*R+u*H+f*Y+d*z,r[2]=m*T+g*C+p*D+x*ue,r[6]=m*y+g*L+p*B+x*I,r[10]=m*S+g*P+p*q+x*N,r[14]=m*R+g*H+p*Y+x*z,r[3]=v*T+b*C+_*D+E*ue,r[7]=v*y+b*L+_*B+E*I,r[11]=v*S+b*P+_*q+E*N,r[15]=v*R+b*H+_*Y+E*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],g=e[7],p=e[11],x=e[15],v=l*d-c*f,b=o*d-c*u,_=o*f-l*u,E=a*d-c*h,T=a*f-l*h,y=a*u-o*h;return t*(g*v-p*b+x*_)-n*(m*v-p*E+x*T)+s*(m*b-g*E+x*y)-r*(m*_-g*T+p*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],g=e[13],p=e[14],x=e[15],v=t*o-n*a,b=t*l-s*a,_=t*c-r*a,E=n*l-s*o,T=n*c-r*o,y=s*c-r*l,S=h*g-u*m,R=h*p-f*m,C=h*x-d*m,L=u*p-f*g,P=u*x-d*g,H=f*x-d*p,D=v*H-b*P+_*L+E*C-T*R+y*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/D;return e[0]=(o*H-l*P+c*L)*B,e[1]=(s*P-n*H-r*L)*B,e[2]=(g*y-p*T+x*E)*B,e[3]=(f*T-u*y-d*E)*B,e[4]=(l*C-a*H-c*R)*B,e[5]=(t*H-s*C+r*R)*B,e[6]=(p*_-m*y-x*b)*B,e[7]=(h*y-f*_+d*b)*B,e[8]=(a*P-o*C+c*S)*B,e[9]=(n*C-t*P-r*S)*B,e[10]=(m*T-g*_+x*v)*B,e[11]=(u*_-h*T-d*v)*B,e[12]=(o*R-a*L-l*S)*B,e[13]=(t*L-n*R+s*S)*B,e[14]=(g*b-m*E-p*v)*B,e[15]=(h*E-u*b+f*v)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,m=r*u,g=a*h,p=a*u,x=o*u,v=l*c,b=l*h,_=l*u,E=n.x,T=n.y,y=n.z;return s[0]=(1-(g+x))*E,s[1]=(d+_)*E,s[2]=(m-b)*E,s[3]=0,s[4]=(d-_)*T,s[5]=(1-(f+x))*T,s[6]=(p+v)*T,s[7]=0,s[8]=(m+b)*y,s[9]=(p-v)*y,s[10]=(1-(f+g))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ks.set(s[0],s[1],s[2]).length(),o=Ks.set(s[4],s[5],s[6]).length(),l=Ks.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Kn.copy(this);let c=1/a,h=1/o,u=1/l;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,t.setFromRotationMatrix(Kn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=qn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,g;if(l)m=r/(a-r),g=a*r/(a-r);else if(o===qn)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===fr)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=qn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),m,g;if(l)m=1/(a-r),g=a/(a-r);else if(o===qn)m=-2/(a-r),g=-(a+r)/(a-r);else if(o===fr)m=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ks=new k,Kn=new Oe,pg=new k(0,0,0),mg=new k(1,1,1),ji=new k,Co=new k,In=new k,Qf=new Oe,ed=new rn,gn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ed.setFromEuler(this),this.setFromQuaternion(ed,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var pa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gg=0,td=new k,Js=new rn,Si=new Oe,Po=new k,jr=new k,xg=new k,vg=new rn,nd=new k(1,0,0),id=new k(0,1,0),sd=new k(0,0,1),rd={type:"added"},_g={type:"removed"},js={type:"childadded",child:null},bh={type:"childremoved",child:null},ut=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new gn,n=new rn,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new Ve}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.multiply(Js),this}rotateOnWorldAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.premultiply(Js),this}rotateX(e){return this.rotateOnAxis(nd,e)}rotateY(e){return this.rotateOnAxis(id,e)}rotateZ(e){return this.rotateOnAxis(sd,e)}translateOnAxis(e,t){return td.copy(e).applyQuaternion(this.quaternion),this.position.add(td.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nd,e)}translateY(e){return this.translateOnAxis(id,e)}translateZ(e){return this.translateOnAxis(sd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Po.copy(e):Po.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(jr,Po,this.up):Si.lookAt(Po,jr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Js.setFromRotationMatrix(Si),this.quaternion.premultiply(Js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rd),js.child=e,this.dispatchEvent(js),js.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_g),bh.child=e,this.dispatchEvent(bh),bh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rd),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,e,xg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,vg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ut.DEFAULT_UP=new k(0,1,0);ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var nn=class extends ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},yg={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let p=t.getJointPose(g,n),x=this._getHandJoint(c,g);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new nn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Io={h:0,s:0,l:0};function Mh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=hg(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Mh(a,r,e+1/3),this.g=Mh(a,r,e),this.b=Mh(a,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=Ln){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ln){let n=xp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ln){return at.workingToColorSpace(mn.copy(this),e),Math.round(ot(mn.r*255,0,255))*65536+Math.round(ot(mn.g*255,0,255))*256+Math.round(ot(mn.b*255,0,255))}getHexString(e=Ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(mn.copy(this),t);let n=mn.r,s=mn.g,r=mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Ln){at.workingToColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,s=mn.b;return e!==Ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(Io);let n=gh(Qi.h,Io.h,t),s=gh(Qi.s,Io.s,t),r=gh(Qi.l,Io.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new ve;ve.NAMES=xp;var ma=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ve(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ui=class extends ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jn=new k,wi=new k,Sh=new k,Ei=new k,Qs=new k,er=new k,ad=new k,wh=new k,Eh=new k,Th=new k,Ah=new lt,Rh=new lt,Ch=new lt,is=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Jn.subVectors(e,t),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Jn.subVectors(s,t),wi.subVectors(n,t),Sh.subVectors(e,t);let a=Jn.dot(Jn),o=Jn.dot(wi),l=Jn.dot(Sh),c=wi.dot(wi),h=wi.dot(Sh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ah.setScalar(0),Rh.setScalar(0),Ch.setScalar(0),Ah.fromBufferAttribute(e,t),Rh.fromBufferAttribute(e,n),Ch.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ah,r.x),a.addScaledVector(Rh,r.y),a.addScaledVector(Ch,r.z),a}static isFrontFacing(e,t,n,s){return Jn.subVectors(n,t),wi.subVectors(e,t),Jn.cross(wi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Jn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Qs.subVectors(s,n),er.subVectors(r,n),wh.subVectors(e,n);let l=Qs.dot(wh),c=er.dot(wh);if(l<=0&&c<=0)return t.copy(n);Eh.subVectors(e,s);let h=Qs.dot(Eh),u=er.dot(Eh);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Qs,a);Th.subVectors(e,r);let d=Qs.dot(Th),m=er.dot(Th);if(m>=0&&d<=m)return t.copy(r);let g=d*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(er,o);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return ad.subVectors(r,s),o=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(ad,o);let x=1/(p+g+f);return a=g*x,o=f*x,t.copy(n).addScaledVector(Qs,a).addScaledVector(er,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,jn):jn.fromBufferAttribute(r,a),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Do.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Do.copy(n.boundingBox)),Do.applyMatrix4(e.matrixWorld),this.union(Do)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qr),Lo.subVectors(this.max,Qr),tr.subVectors(e.a,Qr),nr.subVectors(e.b,Qr),ir.subVectors(e.c,Qr),es.subVectors(nr,tr),ts.subVectors(ir,nr),Ts.subVectors(tr,ir);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-Ts.z,Ts.y,es.z,0,-es.x,ts.z,0,-ts.x,Ts.z,0,-Ts.x,-es.y,es.x,0,-ts.y,ts.x,0,-Ts.y,Ts.x,0];return!Ph(t,tr,nr,ir,Lo)||(t=[1,0,0,0,1,0,0,0,1],!Ph(t,tr,nr,ir,Lo))?!1:(No.crossVectors(es,ts),t=[No.x,No.y,No.z],Ph(t,tr,nr,ir,Lo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new k,new k,new k,new k,new k,new k,new k,new k],jn=new k,Do=new Nn,tr=new k,nr=new k,ir=new k,es=new k,ts=new k,Ts=new k,Qr=new k,Lo=new k,No=new k,As=new k;function Ph(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){As.fromArray(i,r);let o=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),l=e.dot(As),c=t.dot(As),h=n.dot(As);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ri=bg();function bg(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Mg(i){Math.abs(i)>65504&&ke("DataUtils.toHalfFloat(): Value out of range."),i=ot(i,-65504,65504),Ri.floatView[0]=i;let e=Ri.uint32View[0],t=e>>23&511;return Ri.baseTable[t]+((e&8388607)>>Ri.shiftTable[t])}function Sg(i){let e=i>>10;return Ri.uint32View[0]=Ri.mantissaTable[Ri.offsetTable[e]+(i&1023)]+Ri.exponentTable[e],Ri.floatView[0]}var gr=class{static toHalfFloat(e){return Mg(e)}static fromHalfFloat(e){return Sg(e)}},Gt=new k,Uo=new Ue,wg=0,vt=class extends hi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xu,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=e!==void 0?Mc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Uo.fromBufferAttribute(this,t),Uo.applyMatrix3(e),this.setXY(t,Uo.x,Uo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gp(e,this.array)}};var xr=class extends vt{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var ga=class extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xa=class extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Eg=new Nn,ea=new k,Ih=new k,cn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Eg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ea.subVectors(e,this.center);let t=ea.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ea,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ih.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ea.copy(e.center).add(Ih)),this.expandByPoint(ea.copy(e.center).sub(Ih))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tg=0,Wn=new Oe,Dh=new ut,sr=new k,Dn=new Nn,ta=new Nn,en=new k,yt=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lg(e)?xa:ga)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return Dh.lookAt(e),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ta.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Dn.min,ta.min),Dn.expandByPoint(en),en.addVectors(Dn.max,ta.max),Dn.expandByPoint(en)):(Dn.expandByPoint(ta.min),Dn.expandByPoint(ta.max))}Dn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)en.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(en));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)en.fromBufferAttribute(o,c),l&&(sr.fromBufferAttribute(e,c),en.add(sr)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new k,l[R]=new k;let h=new k,u=new k,f=new k,d=new Ue,m=new Ue,g=new Ue,p=new k,x=new k;function v(R,C,L){c[R]=c[C]=c[L]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,L),d.fromBufferAttribute(r,R),m.fromBufferAttribute(r,C),g.fromBufferAttribute(r,L),u.sub(h),f.sub(h),m.sub(d),g.sub(d);let P=1/(m.x*g.y-g.x*m.y);isFinite(P)&&(p.copy(u).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(P),x.copy(f).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(P),o[R].add(p),o[C].add(p),o[L].add(p),l[R].add(x),l[C].add(x),l[L].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,C=b.length;R<C;++R){let L=b[R],P=L.start,H=L.count;for(let D=P,B=P+H;D<B;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new k,E=new k,T=new k,y=new k;function S(R){T.fromBufferAttribute(s,R),y.copy(T);let C=o[R];_.copy(C),_.sub(T.multiplyScalar(T.dot(C))).normalize(),E.crossVectors(y,C);let P=E.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,P)}for(let R=0,C=n.count;R<C;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),g=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let g=0,p=l.length;g<p;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*h;for(let x=0;x<h;x++)f[m++]=c[d++]}return new vt(f,h,u)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ml=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xu,this.updateRanges=[],this.version=0,this.uuid=fs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=od(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=od(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function od(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=fs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var yn=new k,ei=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Mc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){fa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){fa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gp(e,this.data.array)}},Lh=new k,Ag=new k,Rg=new Ve,Qn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Lh.subVectors(n,t).cross(Ag.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Lh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rg.getNormalMatrix(e),s=this.coplanarPoint(Lh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Cg=0,fi=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=us,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eu,this.blendDst=Oi,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nl,this.stencilZFail=nl,this.stencilZPass=nl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Qn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ai=new k,Nh=new k,Fo=new k,Oo=new k,vr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Nh.copy(e).add(t).multiplyScalar(.5),Fo.copy(t).sub(e).normalize(),Oo.copy(this.origin).sub(Nh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Fo),o=Oo.dot(this.direction),l=-Oo.dot(Fo),c=Oo.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let g=1/h;u*=g,f*=g,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Nh).addScaledVector(Fo,f),d}intersectSphere(e,t){if(e.radius<0)return null;Ai.subVectors(e.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,m=t.x-a.x,g=t.y-a.y,p=t.z-a.z,x=n.x-a.x,v=n.y-a.y,b=n.z-a.z,_=Math.abs(l),E=Math.abs(c),T=Math.abs(h),y,S,R,C,L,P,H,D,B,q,Y,ue;if(_>=E&&_>=T?(R=l,P=u,B=m,ue=x,l>=0?(y=c,S=h,C=f,L=d,H=g,D=p,q=v,Y=b):(y=h,S=c,C=d,L=f,H=p,D=g,q=b,Y=v)):E>=T?(R=c,P=f,B=g,ue=v,c>=0?(y=h,S=l,C=d,L=u,H=p,D=m,q=b,Y=x):(y=l,S=h,C=u,L=d,H=m,D=p,q=x,Y=b)):(R=h,P=d,B=p,ue=b,h>=0?(y=l,S=c,C=u,L=f,H=m,D=g,q=x,Y=v):(y=c,S=l,C=f,L=u,H=g,D=m,q=v,Y=x)),R===0)return null;let I=y/R,N=S/R,z=1/R,ne=C-I*P,fe=L-N*P,$=H-I*B,me=D-N*B,G=q-I*ue,re=Y-N*ue,se=G*me-re*$,_e=ne*re-fe*G,Ce=$*fe-me*ne;if(s){if(se<0||_e<0||Ce<0)return null}else if((se<0||_e<0||Ce<0)&&(se>0||_e>0||Ce>0))return null;let Se=se+_e+Ce;if(Se===0)return null;let Ye=z*(se*P+_e*B+Ce*ue);return(Se>0?Ye<0:Ye>0)?null:this.at(Ye/Se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class extends fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ld=new Oe,Rs=new vr,Bo=new cn,cd=new k,ko=new k,zo=new k,Ho=new k,Uh=new k,Go=new k,hd=new k,Vo=new k,it=class extends ut{constructor(e=new yt,t=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Go.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Uh.fromBufferAttribute(u,e),a?Go.addScaledVector(Uh,h):Go.addScaledVector(Uh.sub(t),h))}t.add(Go)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(r),Rs.copy(e.ray).recast(e.near),!(Bo.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(Bo,cd)===null||Rs.origin.distanceToSquared(cd)>(e.far-e.near)**2))&&(ld.copy(r).invert(),Rs.copy(e.ray).applyMatrix4(ld),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Rs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=f.length;m<g;m++){let p=f[m],x=a[p.materialIndex],v=Math.max(p.start,d.start),b=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let _=v,E=b;_<E;_+=3){let T=o.getX(_),y=o.getX(_+1),S=o.getX(_+2);s=Wo(this,x,e,n,c,h,u,T,y,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let p=m,x=g;p<x;p+=3){let v=o.getX(p),b=o.getX(p+1),_=o.getX(p+2);s=Wo(this,a,e,n,c,h,u,v,b,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,g=f.length;m<g;m++){let p=f[m],x=a[p.materialIndex],v=Math.max(p.start,d.start),b=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let _=v,E=b;_<E;_+=3){let T=_,y=_+1,S=_+2;s=Wo(this,x,e,n,c,h,u,T,y,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let p=m,x=g;p<x;p+=3){let v=p,b=p+1,_=p+2;s=Wo(this,a,e,n,c,h,u,v,b,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Pg(i,e,t,n,s,r,a,o){let l;if(e.side===Sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===hs,o),l===null)return null;Vo.copy(o),Vo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Vo);return c<t.near||c>t.far?null:{distance:c,point:Vo.clone(),object:i}}function Wo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ko),i.getVertexPosition(l,zo),i.getVertexPosition(c,Ho);let h=Pg(i,e,t,n,ko,zo,Ho,hd);if(h){let u=new k;is.getBarycoord(hd,ko,zo,Ho,u),s&&(h.uv=is.getInterpolatedAttribute(s,o,l,c,u,new Ue)),r&&(h.uv1=is.getInterpolatedAttribute(r,o,l,c,u,new Ue)),a&&(h.normal=is.getInterpolatedAttribute(a,o,l,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new k,materialIndex:0};is.getNormal(ko,zo,Ho,f.normal),h.face=f,h.barycoord=u}return h}var na=new lt,ud=new lt,fd=new lt,Ig=new lt,dd=new Oe,qo=new k,Fh=new cn,pd=new Oe,Oh=new vr,va=class extends it{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zh,this.bindMatrix=new Oe,this.bindMatrixInverse=new Oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qo),this.boundingBox.expandByPoint(qo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qo),this.boundingSphere.expandByPoint(qo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fh.copy(this.boundingSphere),Fh.applyMatrix4(s),e.ray.intersectsSphere(Fh)!==!1&&(pd.copy(s).invert(),Oh.copy(e.ray).applyMatrix4(pd),!(this.boundingBox!==null&&Oh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Oh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===zh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ep?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;ud.fromBufferAttribute(s.attributes.skinIndex,e),fd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(na.copy(t),t.set(0,0,0,0)):(na.set(t.x,t.y,t.z,1),t.set(0,0,0)),na.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=fd.getComponent(r);if(a!==0){let o=ud.getComponent(r);dd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Ig.copy(na).applyMatrix4(dd),a)}}return t.isVector4&&(t.w=na.w),t.applyMatrix4(this.bindMatrixInverse)}},_r=class extends ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},qt=class extends bn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=sn,h=sn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},md=new Oe,Dg=new Oe,yr=class i{constructor(e=[],t=[]){this.uuid=fs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Oe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Oe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Dg;md.multiplyMatrices(o,t[r]),md.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new qt(t,e,e,wn,kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(ke("Skeleton: No bone found with UUID:",r),a=new _r),this.bones.push(a),this.boneInverses.push(new Oe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Un=class extends vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rr=new Oe,gd=new Oe,Xo=[],xd=new Nn,Lg=new Oe,ia=new it,sa=new cn,Ii=class extends it{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Un(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),xd.copy(e.boundingBox).applyMatrix4(rr),this.boundingBox.union(xd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),sa.copy(e.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ia.geometry=this.geometry,ia.material=this.material,ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sa.copy(this.boundingSphere),sa.applyMatrix4(n),e.ray.intersectsSphere(sa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rr),gd.multiplyMatrices(n,rr),ia.matrixWorld=gd,ia.raycast(e,Xo);for(let a=0,o=Xo.length;a<o;a++){let l=Xo[a];l.instanceId=r,l.object=this,t.push(l)}Xo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Un(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qt(new Float32Array(s*this.count),s,this.count,ki,kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cs=new cn,Ng=new Ue(.5,.5),Yo=new k,di=class{constructor(e=new Qn,t=new Qn,n=new Qn,s=new Qn,r=new Qn,a=new Qn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],g=r[9],p=r[10],x=r[11],v=r[12],b=r[13],_=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,x-m,E-v).normalize(),s[1].setComponents(c+a,d+h,x+m,E+v).normalize(),s[2].setComponents(c+o,d+u,x+g,E+b).normalize(),s[3].setComponents(c-o,d-u,x-g,E-b).normalize(),n)s[4].setComponents(l,f,p,_).normalize(),s[5].setComponents(c-l,d-f,x-p,E-_).normalize();else if(s[4].setComponents(c-l,d-f,x-p,E-_).normalize(),t===qn)s[5].setComponents(c+l,d+f,x+p,E+_).normalize();else if(t===fr)s[5].setComponents(l,f,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){Cs.center.set(0,0,0);let t=Ng.distanceTo(e.center);return Cs.radius=.7071067811865476+t,Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Yo.x=s.normal.x>0?e.max.x:e.min.x,Yo.y=s.normal.y>0?e.max.y:e.min.y,Yo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vd=new Oe,gl=class i{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];vd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new di),n[s].setFromProjectionMatrix(vd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new di),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var _a=class extends fi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xl=new k,vl=new k,_d=new Oe,ra=new vr,Zo=new cn,Bh=new k,yd=new k,_l=class extends ut{constructor(e=new yt,t=new _a){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)xl.fromBufferAttribute(t,s-1),vl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=xl.distanceTo(vl);e.setAttribute("lineDistance",new Je(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),Zo.radius+=r,e.ray.intersectsSphere(Zo)===!1)return;_d.copy(s).invert(),ra.copy(e.ray).applyMatrix4(_d);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let g=d,p=m-1;g<p;g+=c){let x=h.getX(g),v=h.getX(g+1),b=$o(this,e,ra,l,x,v,g);b&&t.push(b)}if(this.isLineLoop){let g=h.getX(m-1),p=h.getX(d),x=$o(this,e,ra,l,g,p,m-1);x&&t.push(x)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let g=d,p=m-1;g<p;g+=c){let x=$o(this,e,ra,l,g,g+1,g);x&&t.push(x)}if(this.isLineLoop){let g=$o(this,e,ra,l,m-1,d,m-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function $o(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(xl.fromBufferAttribute(o,s),vl.fromBufferAttribute(o,r),t.distanceSqToSegment(xl,vl,Bh,yd)>n)return;Bh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Bh);if(!(c<e.near||c>e.far))return{distance:c,point:yd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var bd=new k,Md=new k,br=class extends _l{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)bd.fromBufferAttribute(t,s),Md.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bd.distanceTo(Md);e.setAttribute("lineDistance",new Je(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ya=class extends bn{constructor(e=[],t=Ds,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Di=class extends bn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ti=class extends bn{constructor(e,t,n=Bn,s,r,a,o=sn,l=sn,c,h=Pi,u=1){if(h!==Pi&&h!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ba=class extends ti{constructor(e,t=Bn,n=Ds,s,r,a=sn,o=sn,l,c=Pi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ma=class extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Li=class i extends yt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2));function m(g,p,x,v,b,_,E,T,y,S,R){let C=_/y,L=E/S,P=_/2,H=E/2,D=T/2,B=y+1,q=S+1,Y=0,ue=0,I=new k;for(let N=0;N<q;N++){let z=N*L-H;for(let ne=0;ne<B;ne++){let fe=ne*C-P;I[g]=fe*v,I[p]=z*b,I[x]=D,c.push(I.x,I.y,I.z),I[g]=0,I[p]=0,I[x]=T>0?1:-1,h.push(I.x,I.y,I.z),u.push(ne/y),u.push(1-N/S),Y+=1}}for(let N=0;N<S;N++)for(let z=0;z<y;z++){let ne=f+z+B*N,fe=f+z+B*(N+1),$=f+(z+1)+B*(N+1),me=f+(z+1)+B*N;l.push(ne,fe,me),l.push(fe,$,me),ue+=6}o.addGroup(d,ue,R),d+=ue,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Tn=class i extends yt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,g=[],p=n/2,x=0;v(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(d,2));function v(){let _=new k,E=new k,T=0,y=(t-e)/n;for(let S=0;S<=r;S++){let R=[],C=S/r,L=C*(t-e)+e;for(let P=0;P<=s;P++){let H=P/s,D=H*l+o,B=Math.sin(D),q=Math.cos(D);E.x=L*B,E.y=-C*n+p,E.z=L*q,u.push(E.x,E.y,E.z),_.set(B,y,q).normalize(),f.push(_.x,_.y,_.z),d.push(H,1-C),R.push(m++)}g.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let C=g[R][S],L=g[R+1][S],P=g[R+1][S+1],H=g[R][S+1];(e>0||R!==0)&&(h.push(C,L,H),T+=3),(t>0||R!==r-1)&&(h.push(L,P,H),T+=3)}c.addGroup(x,T,0),x+=T}function b(_){let E=m,T=new Ue,y=new k,S=0,R=_===!0?e:t,C=_===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,p*C,0),f.push(0,C,0),d.push(.5,.5),m++;let L=m;for(let P=0;P<=s;P++){let D=P/s*l+o,B=Math.cos(D),q=Math.sin(D);y.x=R*q,y.y=p*C,y.z=R*B,u.push(y.x,y.y,y.z),f.push(0,C,0),T.x=B*.5+.5,T.y=q*.5*C+.5,d.push(T.x,T.y),m++}for(let P=0;P<s;P++){let H=E+P,D=L+P;_===!0?h.push(D,D+1,H):h.push(D+1,D,H),S+=3}c.addGroup(x,S,_===!0?1:2),x+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sa=class i extends Tn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},yl=class i extends yt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Je(r,3)),this.setAttribute("normal",new Je(r.slice(),3)),this.setAttribute("uv",new Je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let b=new k,_=new k,E=new k;for(let T=0;T<t.length;T+=3)d(t[T+0],b),d(t[T+1],_),d(t[T+2],E),l(b,_,E,v)}function l(v,b,_,E){let T=E+1,y=[];for(let S=0;S<=T;S++){y[S]=[];let R=v.clone().lerp(_,S/T),C=b.clone().lerp(_,S/T),L=T-S;for(let P=0;P<=L;P++)P===0&&S===T?y[S][P]=R:y[S][P]=R.clone().lerp(C,P/L)}for(let S=0;S<T;S++)for(let R=0;R<2*(T-S)-1;R++){let C=Math.floor(R/2);R%2===0?(f(y[S][C+1]),f(y[S+1][C]),f(y[S][C])):(f(y[S][C+1]),f(y[S+1][C+1]),f(y[S+1][C]))}}function c(v){let b=new k;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(v),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){let v=new k;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let _=p(v)/2/Math.PI+.5,E=x(v)/Math.PI+.5;a.push(_,1-E)}m(),u()}function u(){for(let v=0;v<a.length;v+=6){let b=a[v+0],_=a[v+2],E=a[v+4],T=Math.max(b,_,E),y=Math.min(b,_,E);T>.9&&y<.1&&(b<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,b){let _=v*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function m(){let v=new k,b=new k,_=new k,E=new k,T=new Ue,y=new Ue,S=new Ue;for(let R=0,C=0;R<r.length;R+=9,C+=6){v.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),T.set(a[C+0],a[C+1]),y.set(a[C+2],a[C+3]),S.set(a[C+4],a[C+5]),E.copy(v).add(b).add(_).divideScalar(3);let L=p(E);g(T,C+0,v,L),g(y,C+2,b,L),g(S,C+4,_,L)}}function g(v,b,_,E){E<0&&v.x===1&&(a[b]=v.x-1),_.x===0&&_.z===0&&(a[b]=E/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};function Ug(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=vp(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=zg(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let f=t;f<s;f+=t){let d=i[f],m=i[f+1];d<o&&(o=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return wa(r,a,t,o,l,c,0),a}function vp(i,e,t,n,s){let r;if(s===Jg(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Sd(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Sd(a/n|0,i[a],i[a+1],r);return r&&Mr(r,r.next)&&(Ta(r),r=r.next),r}function Ps(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Mr(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Ta(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function wa(i,e,t,n,s,r,a){if(!i)return;!a&&r&&qg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Og(i,n,s,r):Fg(i)){e.push(l.i,i.i,c.i),Ta(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Bg(Ps(i),e),wa(i,e,t,n,s,r,2)):a===2&&kg(i,e,t,n,s,r):wa(Ps(i),e,t,n,s,r,1);break}}}function Fg(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&aa(s,o,r,l,a,c,m.x,m.y)&&Nt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Og(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Nt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),m=Math.min(h,u,f),g=Math.max(o,l,c),p=Math.max(h,u,f),x=qh(d,m,e,t,n),v=qh(g,p,e,t,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=x&&_&&_.z<=v;){if(b.x>=d&&b.x<=g&&b.y>=m&&b.y<=p&&b!==s&&b!==a&&aa(o,h,l,u,c,f,b.x,b.y)&&Nt(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=d&&_.x<=g&&_.y>=m&&_.y<=p&&_!==s&&_!==a&&aa(o,h,l,u,c,f,_.x,_.y)&&Nt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=x;){if(b.x>=d&&b.x<=g&&b.y>=m&&b.y<=p&&b!==s&&b!==a&&aa(o,h,l,u,c,f,b.x,b.y)&&Nt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=g&&_.y>=m&&_.y<=p&&_!==s&&_!==a&&aa(o,h,l,u,c,f,_.x,_.y)&&Nt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Bg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Mr(n,s)&&yp(n,t,t.next,s)&&Ea(n,s)&&Ea(s,n)&&(e.push(n.i,t.i,s.i),Ta(t),Ta(t.next),t=i=s),t=t.next}while(t!==i);return Ps(t)}function kg(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Zg(a,o)){let l=bp(a,o);a=Ps(a,a.next),l=Ps(l,l.next),wa(a,e,t,n,s,r,0),wa(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function zg(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=vp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Yg(c))}s.sort(Hg);for(let r=0;r<s.length;r++)t=Gg(s[r],t);return t}function Hg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Gg(i,e){let t=Vg(i,e);if(!t)return e;let n=bp(t,i);return Ps(n,n.next),Ps(t,t.next)}function Vg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Mr(i,t))return t;do{if(Mr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&_p(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Ea(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Wg(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Wg(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function qg(i,e,t,n){let s=i;do s.z===0&&(s.z=qh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Xg(s)}function Xg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function qh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Yg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function _p(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function aa(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&_p(i,e,t,n,s,r,a,o)}function Zg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!$g(i,e)&&(Ea(i,e)&&Ea(e,i)&&Kg(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||Mr(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Mr(i,e){return i.x===e.x&&i.y===e.y}function yp(i,e,t,n){let s=Jo(Nt(i,e,t)),r=Jo(Nt(i,e,n)),a=Jo(Nt(t,n,i)),o=Jo(Nt(t,n,e));return!!(s!==r&&a!==o||s===0&&Ko(i,t,e)||r===0&&Ko(i,n,e)||a===0&&Ko(t,i,n)||o===0&&Ko(t,e,n))}function Ko(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Jo(i){return i>0?1:i<0?-1:0}function $g(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&yp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ea(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function Kg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function bp(i,e){let t=Xh(i.i,i.x,i.y),n=Xh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Sd(i,e,t,n){let s=Xh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jg(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Yh=class{static triangulate(e,t,n=2){return Ug(e,t,n)}},Aa=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];wd(e),Ed(n,e);let a=e.length;t.forEach(wd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Ed(n,t[l]);let o=Yh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function wd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ed(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ni=class i extends yl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ra=class i extends yt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],m=[],g=[],p=[];for(let x=0;x<h;x++){let v=x*f-a;for(let b=0;b<c;b++){let _=b*u-r;m.push(_,-v,0),g.push(0,0,1),p.push(b/o),p.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let b=v+c*x,_=v+c*(x+1),E=v+1+c*(x+1),T=v+1+c*x;d.push(b,_,T),d.push(_,E,T)}this.setIndex(d),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(g,3)),this.setAttribute("uv",new Je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Sr=class i extends yt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new k,d=new k,m=new k;for(let g=0;g<=n;g++){let p=a+g/n*o;for(let x=0;x<=s;x++){let v=x/s*r;d.x=(e+t*Math.cos(p))*Math.cos(v),d.y=(e+t*Math.cos(p))*Math.sin(v),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(x/s),u.push(g/n)}}for(let g=1;g<=n;g++)for(let p=1;p<=s;p++){let x=(s+1)*g+p-1,v=(s+1)*(g-1)+p-1,b=(s+1)*(g-1)+p,_=(s+1)*g+p;l.push(x,v,_),l.push(v,b,_)}this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ns(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Td(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Td(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function xn(i){let e={};for(let t=0;t<i.length;t++){let n=Ns(i[t]);for(let s in n)e[s]=n[s]}return e}function Td(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Us={clone:Ns,merge:xn},Qg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ex=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,et=class extends fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qg,this.fragmentShader=ex,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=jg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new lt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bl=class extends et{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ui=class extends fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var rs=class extends fi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Fl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ml=class extends fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sl=class extends fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ar(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function jo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var as=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wl=class extends as{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gh,endingEnd:Gh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vh:r=e,o=2*t-n;break;case Wh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vh:a=e,l=2*n-t;break;case Wh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),g=m*m,p=g*m,x=-f*p+2*f*g-f*m,v=(1+f)*p+(-1.5-2*f)*g+(-.5+f)*m+1,b=(-1-d)*p+(1.5+d)*g+.5*m,_=d*p-d*g;for(let E=0;E!==o;++E)r[E]=x*a[h+E]+v*a[c+E]+b*a[l+E]+_*a[u+E];return r}},El=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Tl=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Al=class extends as{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(s-t),g=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*g+a[l+p]*m;return r}let f=o*2,d=e-1;for(let m=0;m!==o;++m){let g=a[c+m],p=a[l+m],x=d*f+m*2,v=u[x],b=u[x+1],_=e*f+m*2,E=h[_],T=h[_+1],y=nx(n,t,v,E,s);r[m]=Mp(y,g,b,T,p)}return r}};function Mp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function tx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function nx(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Mp(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=tx(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Fn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ar(t,this.TimeBufferType),this.values=ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ar(e.times,Array),values:ar(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),jo(e.settings)&&(n.settings={inTangents:ar(e.settings.inTangents,Array),outTangents:ar(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Al(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case la:t=this.InterpolantFactoryMethodDiscrete;break;case ul:t=this.InterpolantFactoryMethodLinear;break;case tl:t=this.InterpolantFactoryMethodSmooth;break;case Hh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return la;case this.InterpolantFactoryMethodLinear:return ul;case this.InterpolantFactoryMethodSmooth:return tl;case this.InterpolantFactoryMethodBezier:return Hh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;jo(this.settings)&&(Ad(this.settings.inTangents,e),Ad(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;jo(this.settings)&&(Rd(this.settings.inTangents,e),Rd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&cg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===tl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let g=t[u+m];if(g!==t[f+m]||g!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,jo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ad(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Rd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=ul;var os=class extends Fn{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=la;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};Rl.prototype.ValueTypeName="color";var Cl=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};Cl.prototype.ValueTypeName="number";var Pl=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)rn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ca=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Pl(this.times,this.values,this.getValueSize(),e)}};Ca.prototype.ValueTypeName="quaternion";Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Fn{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=la;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};Il.prototype.ValueTypeName="vector";var Dl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sp=new Dl,Ll=class{constructor(e){this.manager=e!==void 0?e:Sp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pa=class extends ut{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ia=class extends Pa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},kh=new Oe,Cd=new k,Pd=new k,Nl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new di,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Cd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cd),Pd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){kh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(kh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===fr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(kh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Qo=new k,el=new rn,li=new k,Da=class extends ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Qo,el,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qo,el,li.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Qo,el,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qo,el,li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ns=new k,Id=new Ue,Dd=new Ue,tn=class extends Da{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fl*2*Math.atan(Math.tan(mh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,Id,Dd),t.subVectors(Dd,Id)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ni=class extends Da{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zh=class extends Nl{constructor(){super(new ni(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wr=class extends Pa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.shadow=new Zh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Mn=class extends yt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var or=-90,lr=1,Er=class extends ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(or,lr,e,t);s.layers=this.layers,this.add(s);let r=new tn(or,lr,e,t);r.layers=this.layers,this.add(r);let a=new tn(or,lr,e,t);a.layers=this.layers,this.add(a);let o=new tn(or,lr,e,t);o.layers=this.layers,this.add(o);let l=new tn(or,lr,e,t);l.layers=this.layers,this.add(l);let c=new tn(or,lr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ul=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},La=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=ix.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function ix(){this._document.hidden===!1&&this.reset()}var _u="\\[\\]\\.:\\/",sx=new RegExp("["+_u+"]","g"),yu="[^"+_u+"]",rx="[^"+_u.replace("\\.","")+"]",ax=/((?:WC+[\/:])*)/.source.replace("WC",yu),ox=/(WCOD+)?/.source.replace("WCOD",rx),lx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yu),cx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yu),hx=new RegExp("^"+ax+ox+lx+cx+"$"),ux=["material","materials","bones","map"],$h=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sx,"")}static parseTrackName(e){let t=hx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ux.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=$h;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WM=new Float32Array(1);var ii=class extends ml{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Kh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function bu(i,e,t,n){let s=fx(n);switch(t){case du:return i*e;case ki:return i*e/s.components*s.byteLength;case Vl:return i*e/s.components*s.byteLength;case gi:return i*e*2/s.components*s.byteLength;case Wl:return i*e*2/s.components*s.byteLength;case pu:return i*e*3/s.components*s.byteLength;case wn:return i*e*4/s.components*s.byteLength;case ql:return i*e*4/s.components*s.byteLength;case Ua:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yl:case $l:return Math.max(i,16)*Math.max(e,8)/4;case Xl:case Zl:return Math.max(i,8)*Math.max(e,8)/2;case Kl:case Jl:case Ql:case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jl:case ka:case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case gc:case xc:case vc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _c:case yc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case za:case bc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fx(i){switch(i){case hn:case cu:return{byteLength:1,components:1};case Rr:case hu:case Ct:return{byteLength:2,components:1};case Hl:case Gl:return{byteLength:2,components:4};case Bn:case zl:case kn:return{byteLength:4,components:1};case uu:case fu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function qp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function gx(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],g=u[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let g=u[d];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var xx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vx=`#ifdef USE_ALPHAHASH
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
#endif`,_x=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sx=`#ifdef USE_AOMAP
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
#endif`,wx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ex=`#ifdef USE_BATCHING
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
#endif`,Tx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ax=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Px=`#ifdef USE_IRIDESCENCE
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
#endif`,Ix=`#ifdef USE_BUMPMAP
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
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zx=`#define PI 3.141592653589793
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
} // validated`,Hx=`vec3 transformedNormal = objectNormal;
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
#endif`,Gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zx=`#ifdef USE_ENVMAP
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
#endif`,$x=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i1=`#ifdef USE_GRADIENTMAP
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
}`,s1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,l1=`#ifdef USE_ENVMAP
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
#endif`,c1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d1=`PhysicalMaterial material;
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
#endif`,p1=`uniform sampler2D dfgLUT;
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
}`,m1=`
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
#endif`,g1=`#if defined( RE_IndirectDiffuse )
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
#endif`,x1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T1=`#if defined( USE_POINTS_UV )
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
#endif`,A1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P1=`#if defined( USE_MORPHCOLORS )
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
#endif`,I1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D1=`#ifdef USE_MORPHTARGETS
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
#endif`,L1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,k1=`#ifdef USE_NORMALMAP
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
#endif`,z1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ev=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tv=`float getShadowMask() {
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
}`,nv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iv=`#ifdef USE_SKINNING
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
#endif`,sv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rv=`#ifdef USE_SKINNING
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
#endif`,av=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ov=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hv=`#ifdef USE_TRANSMISSION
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
#endif`,uv=`#ifdef USE_TRANSMISSION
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
#endif`,fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xv=`uniform sampler2D t2D;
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
}`,vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_v=`uniform float backgroundBlurriness;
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`#include <common>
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
}`,Sv=`#if DEPTH_PACKING == 3200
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
}`,wv=`#define DISTANCE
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
}`,Ev=`#define DISTANCE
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
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Av=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rv=`uniform float scale;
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
}`,Cv=`uniform vec3 diffuse;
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
}`,Pv=`#include <common>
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Dv=`#define LAMBERT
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
}`,Lv=`#define LAMBERT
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
}`,Nv=`#define MATCAP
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
}`,Uv=`#define MATCAP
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
}`,Fv=`#define NORMAL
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
}`,Ov=`#define NORMAL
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
}`,Bv=`#define PHONG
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
}`,kv=`#define PHONG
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
}`,zv=`#define STANDARD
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
}`,Hv=`#define STANDARD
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
}`,Gv=`#define TOON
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
}`,Vv=`#define TOON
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
}`,Wv=`uniform float size;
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
}`,qv=`uniform vec3 diffuse;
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
}`,Xv=`#include <common>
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
}`,Yv=`uniform vec3 color;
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
}`,Zv=`uniform float rotation;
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
}`,$v=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:xx,alphahash_pars_fragment:vx,alphamap_fragment:_x,alphamap_pars_fragment:yx,alphatest_fragment:bx,alphatest_pars_fragment:Mx,aomap_fragment:Sx,aomap_pars_fragment:wx,batching_pars_vertex:Ex,batching_vertex:Tx,begin_vertex:Ax,beginnormal_vertex:Rx,bsdfs:Cx,iridescence_fragment:Px,bumpmap_pars_fragment:Ix,clipping_planes_fragment:Dx,clipping_planes_pars_fragment:Lx,clipping_planes_pars_vertex:Nx,clipping_planes_vertex:Ux,color_fragment:Fx,color_pars_fragment:Ox,color_pars_vertex:Bx,color_vertex:kx,common:zx,defaultnormal_vertex:Hx,displacementmap_pars_vertex:Gx,displacementmap_vertex:Vx,emissivemap_fragment:Wx,emissivemap_pars_fragment:qx,colorspace_fragment:Xx,colorspace_pars_fragment:Yx,envmap_fragment:Zx,envmap_common_pars_fragment:$x,envmap_pars_fragment:Kx,envmap_pars_vertex:Jx,envmap_physical_pars_fragment:l1,envmap_vertex:jx,fog_vertex:Qx,fog_pars_vertex:e1,fog_fragment:t1,fog_pars_fragment:n1,gradientmap_pars_fragment:i1,lightmap_pars_fragment:s1,lights_lambert_fragment:r1,lights_lambert_pars_fragment:a1,lights_pars_begin:o1,lights_toon_fragment:c1,lights_toon_pars_fragment:h1,lights_phong_fragment:u1,lights_phong_pars_fragment:f1,lights_physical_fragment:d1,lights_physical_pars_fragment:p1,lights_fragment_begin:m1,lights_fragment_maps:g1,lights_fragment_end:x1,lightprobes_pars_fragment:v1,logdepthbuf_fragment:_1,logdepthbuf_pars_fragment:y1,logdepthbuf_pars_vertex:b1,logdepthbuf_vertex:M1,map_fragment:S1,map_pars_fragment:w1,map_particle_fragment:E1,map_particle_pars_fragment:T1,metalnessmap_fragment:A1,metalnessmap_pars_fragment:R1,morphinstance_vertex:C1,morphcolor_vertex:P1,morphnormal_vertex:I1,morphtarget_pars_vertex:D1,morphtarget_vertex:L1,normal_fragment_begin:N1,normal_fragment_maps:U1,normal_pars_fragment:F1,normal_pars_vertex:O1,normal_vertex:B1,normalmap_pars_fragment:k1,clearcoat_normal_fragment_begin:z1,clearcoat_normal_fragment_maps:H1,clearcoat_pars_fragment:G1,iridescence_pars_fragment:V1,opaque_fragment:W1,packing:q1,premultiplied_alpha_fragment:X1,project_vertex:Y1,dithering_fragment:Z1,dithering_pars_fragment:$1,roughnessmap_fragment:K1,roughnessmap_pars_fragment:J1,shadowmap_pars_fragment:j1,shadowmap_pars_vertex:Q1,shadowmap_vertex:ev,shadowmask_pars_fragment:tv,skinbase_vertex:nv,skinning_pars_vertex:iv,skinning_vertex:sv,skinnormal_vertex:rv,specularmap_fragment:av,specularmap_pars_fragment:ov,tonemapping_fragment:lv,tonemapping_pars_fragment:cv,transmission_fragment:hv,transmission_pars_fragment:uv,uv_pars_fragment:fv,uv_pars_vertex:dv,uv_vertex:pv,worldpos_vertex:mv,background_vert:gv,background_frag:xv,backgroundCube_vert:vv,backgroundCube_frag:_v,cube_vert:yv,cube_frag:bv,depth_vert:Mv,depth_frag:Sv,distance_vert:wv,distance_frag:Ev,equirect_vert:Tv,equirect_frag:Av,linedashed_vert:Rv,linedashed_frag:Cv,meshbasic_vert:Pv,meshbasic_frag:Iv,meshlambert_vert:Dv,meshlambert_frag:Lv,meshmatcap_vert:Nv,meshmatcap_frag:Uv,meshnormal_vert:Fv,meshnormal_frag:Ov,meshphong_vert:Bv,meshphong_frag:kv,meshphysical_vert:zv,meshphysical_frag:Hv,meshtoon_vert:Gv,meshtoon_frag:Vv,points_vert:Wv,points_frag:qv,shadow_vert:Xv,shadow_frag:Yv,sprite_vert:Zv,sprite_frag:$v},Ae={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},vi={basic:{uniforms:xn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:xn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ve(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:xn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:xn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:xn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new ve(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:xn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:xn([Ae.points,Ae.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:xn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:xn([Ae.common,Ae.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:xn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:xn([Ae.sprite,Ae.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:xn([Ae.common,Ae.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:xn([Ae.lights,Ae.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};vi.physical={uniforms:xn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Sc={r:0,b:0,g:0},Kv=new Oe,Xp=new Ve;Xp.set(-1,0,0,0,1,0,0,0,1);function Jv(i,e,t,n,s,r){let a=new ve(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function d(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let _=v.backgroundBlurriness>0;b=e.get(b,_)}return b}function m(v){let b=!1,_=d(v);_===null?p(a,o):_&&_.isColor&&(p(_,1),b=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,b){let _=d(b);_&&_.isCubeTexture?(c===void 0&&(c=new it(new Li(1,1,1),new et({name:"BackgroundCubeMaterial",uniforms:Ns(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kv.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xp),c.material.toneMapped=at.getTransfer(_.colorSpace)!==pt,(h!==_||u!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new it(new Ra(2,2),new et({name:"BackgroundMaterial",uniforms:Ns(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=at.getTransfer(_.colorSpace)!==pt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,b){v.getRGB(Sc,vu(i)),t.buffers.color.setClear(Sc.r,Sc.g,Sc.b,b,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),o=b,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:m,addToRenderList:g,dispose:x}}function jv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(L,P,H,D,B){let q=!1,Y=u(L,D,H,P);r!==Y&&(r=Y,c(r.object)),q=d(L,D,H,B),q&&m(L,D,H,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,_(L,P,H,D),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,P,H,D){let B=D.wireframe===!0,q=n[P.id];q===void 0&&(q={},n[P.id]=q);let Y=L.isInstancedMesh===!0?L.id:0,ue=q[Y];ue===void 0&&(ue={},q[Y]=ue);let I=ue[H.id];I===void 0&&(I={},ue[H.id]=I);let N=I[B];return N===void 0&&(N=f(l()),I[B]=N),N}function f(L){let P=[],H=[],D=[];for(let B=0;B<t;B++)P[B]=0,H[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:H,attributeDivisors:D,object:L,attributes:{},index:null}}function d(L,P,H,D){let B=r.attributes,q=P.attributes,Y=0,ue=H.getAttributes();for(let I in ue)if(ue[I].location>=0){let z=B[I],ne=q[I];if(ne===void 0&&(I==="instanceMatrix"&&L.instanceMatrix&&(ne=L.instanceMatrix),I==="instanceColor"&&L.instanceColor&&(ne=L.instanceColor)),z===void 0||z.attribute!==ne||ne&&z.data!==ne.data)return!0;Y++}return r.attributesNum!==Y||r.index!==D}function m(L,P,H,D){let B={},q=P.attributes,Y=0,ue=H.getAttributes();for(let I in ue)if(ue[I].location>=0){let z=q[I];z===void 0&&(I==="instanceMatrix"&&L.instanceMatrix&&(z=L.instanceMatrix),I==="instanceColor"&&L.instanceColor&&(z=L.instanceColor));let ne={};ne.attribute=z,z&&z.data&&(ne.data=z.data),B[I]=ne,Y++}r.attributes=B,r.attributesNum=Y,r.index=D}function g(){let L=r.newAttributes;for(let P=0,H=L.length;P<H;P++)L[P]=0}function p(L){x(L,0)}function x(L,P){let H=r.newAttributes,D=r.enabledAttributes,B=r.attributeDivisors;H[L]=1,D[L]===0&&(i.enableVertexAttribArray(L),D[L]=1),B[L]!==P&&(i.vertexAttribDivisor(L,P),B[L]=P)}function v(){let L=r.newAttributes,P=r.enabledAttributes;for(let H=0,D=P.length;H<D;H++)P[H]!==L[H]&&(i.disableVertexAttribArray(H),P[H]=0)}function b(L,P,H,D,B,q,Y){Y===!0?i.vertexAttribIPointer(L,P,H,B,q):i.vertexAttribPointer(L,P,H,D,B,q)}function _(L,P,H,D){g();let B=D.attributes,q=H.getAttributes(),Y=P.defaultAttributeValues;for(let ue in q){let I=q[ue];if(I.location>=0){let N=B[ue];if(N===void 0&&(ue==="instanceMatrix"&&L.instanceMatrix&&(N=L.instanceMatrix),ue==="instanceColor"&&L.instanceColor&&(N=L.instanceColor)),N!==void 0){let z=N.normalized,ne=N.itemSize,fe=e.get(N);if(fe===void 0)continue;let $=fe.buffer,me=fe.type,G=fe.bytesPerElement,re=me===i.INT||me===i.UNSIGNED_INT||N.gpuType===zl;if(N.isInterleavedBufferAttribute){let se=N.data,_e=se.isInterleavedBuffer===!0?se.stride:se.itemSize,Ce=N.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let Se=0;Se<I.locationSize;Se++)x(I.location+Se,se.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Se=0;Se<I.locationSize;Se++)p(I.location+Se);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Se=0;Se<I.locationSize;Se++)b(I.location+Se,ne/I.locationSize,me,z,_e*G,(Ce+ne/I.locationSize*Se)*G,re)}else{if(N.isInstancedBufferAttribute){for(let se=0;se<I.locationSize;se++)x(I.location+se,N.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let se=0;se<I.locationSize;se++)p(I.location+se);i.bindBuffer(i.ARRAY_BUFFER,$);for(let se=0;se<I.locationSize;se++)b(I.location+se,ne/I.locationSize,me,z,ne*G,ne/I.locationSize*se*G,re)}}else if(Y!==void 0){let z=Y[ue];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(I.location,z);break;case 3:i.vertexAttrib3fv(I.location,z);break;case 4:i.vertexAttrib4fv(I.location,z);break;default:i.vertexAttrib1fv(I.location,z)}}}}v()}function E(){R();for(let L in n){let P=n[L];for(let H in P){let D=P[H];for(let B in D){let q=D[B];for(let Y in q)h(q[Y].object),delete q[Y];delete D[B]}}delete n[L]}}function T(L){if(n[L.id]===void 0)return;let P=n[L.id];for(let H in P){let D=P[H];for(let B in D){let q=D[B];for(let Y in q)h(q[Y].object),delete q[Y];delete D[B]}}delete n[L.id]}function y(L){for(let P in n){let H=n[P];for(let D in H){let B=H[D];if(B[L.id]===void 0)continue;let q=B[L.id];for(let Y in q)h(q[Y].object),delete q[Y];delete B[L.id]}}}function S(L){for(let P in n){let H=n[P],D=L.isInstancedMesh===!0?L.id:0,B=H[D];if(B!==void 0){for(let q in B){let Y=B[q];for(let ue in Y)h(Y[ue].object),delete Y[ue];delete B[q]}delete H[D],Object.keys(H).length===0&&delete n[P]}}}function R(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:g,enableAttribute:p,disableUnusedAttributes:v}}function Qv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function e_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==wn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let S=y===Ct&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==hn&&y!==kn&&!S&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:_,maxSamples:E,samples:T}}function t_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Qn,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,x=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,b=v*4,_=x.clippingState||null;l.value=_,_=h(m,f,b,d);for(let E=0;E!==b;++E)_[E]=t[E];x.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=l.value,m!==!0||p===null){let x=d+g*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<x)&&(p=new Float32Array(x));for(let b=0,_=d;b!==g;++b,_+=4)a.copy(u[b]).applyMatrix4(v,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}var Xa=class extends Tt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ya(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Li(5,5,5),r=new et({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:Fi});r.uniforms.tEquirect.value=t;let a=new it(s,r),o=t.minFilter;return t.minFilter===On&&(t.minFilter=_t),new Er(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},wp=256,n_=3,i_=20,Yp=256,Zp=16,s_=3,r_=new k,a_=new ve,Ec=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Er(1,10,null),this._boxMesh=new it(new Li(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=r_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(a_));let p=new Er(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,e.background=g,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ap(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wp,pp(e))}_fromTexture(e,t){e.mapping===Ds||e.mapping===Ar?this._setSize(e.image.length===0?wp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ep(e,!1,!1),n=Math.log2(e)-n_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ep(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ds||e.mapping===Ar?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ap()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=o_(),this._integrationMaterial=l_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Zp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-s_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Yp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=c_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Ep(i,e,t){return new Xa(i,{minFilter:On,generateMipmaps:e,type:Ct,colorSpace:ca,depthBuffer:t})}function Za(i,e,t){return new et({name:i,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:Sn,blending:Fi,depthTest:!1,depthWrite:!1})}function o_(){return Za("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yp}u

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
	`)}function l_(){return Za("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zp}},`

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
	`)}function c_(){return Za("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${i_}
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
	`)}function Tp(){return Za("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ap(){return Za("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function h_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ol||d===Bl)if(e.has(f)){let m=e.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let g=new Xa(m.height);return g.fromEquirectangularTexture(i,f),e.set(f,g),f.addEventListener("dispose",c),o(g.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Ol||d===Bl,g=d===Ds||d===Ar;if(m||g){let p=t.get(f),x=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new Ec(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return m&&v&&v.height>0||g&&v&&l(v)?(n===null&&(n=new Ec(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===Ol?f.mapping=Ds:d===Bl&&(f.mapping=Ar),f}function l(f){let d=0,m=6;for(let g=0;g<m;g++)f[g]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function u_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&oa("WebGLRenderer: "+n+" extension not supported."),s}}}function f_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let g=r.get(m);g&&(e.remove(g),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,g){return s[g.id]!==void 0||(g.addEventListener("dispose",o),s[g.id]=new WeakRef(g),a.register(g,g.id,g),t.memory.geometries++),g}function h(m){let g=m.attributes;for(let p in g)e.update(g[p],i.ARRAY_BUFFER)}function u(m){let g=m.index,p=m.attributes.position,x=0;if(p===void 0)return;let v=g!==null?g.array.length:p.array.length/3-1,b=p.count>=65535?xa:ga,_=new b(Math.ceil(v/3)*6,1),E=_.array;if(g!==null){let y=g.array;x=g.version;for(let S=0,R=0;S<v;S+=3){let C=y[S+0],L=y[S+1],P=y[S+2];E[R++]=C,E[R++]=L,E[R++]=L,E[R++]=P,E[R++]=P,E[R++]=C}}else{x=p.version;for(let y=0,S=0;y<v;y+=3){let R=y+0,C=y+1,L=y+2;E[S++]=R,E[S++]=C,E[S++]=C,E[S++]=L,E[S++]=L,E[S++]=R}}_.version=x;let T=r.get(m);T&&e.remove(T),r.set(m,_)}function f(m){let g=r.get(m);if(g){let p=m.index;p!==null&&g.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let g=s[m].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function d_(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let g=0;for(let p=0;p<d;p++)g+=f[p];t.update(g,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function p_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function m_(i,e,t){let n=new WeakMap,s=new lt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let R=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),g===!0&&(b=3);let _=o.attributes.position.count*b,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*E*4*u),y=new da(T,_,E,u);y.type=kn,y.needsUpdate=!0;let S=b*4;for(let C=0;C<u;C++){let L=p[C],P=x[C],H=v[C],D=_*E*4*C;for(let B=0;B<L.count;B++){let q=B*S;d===!0&&(s.fromBufferAttribute(L,B),T[D+q+0]=s.x,T[D+q+1]=s.y,T[D+q+2]=s.z,T[D+q+3]=0),m===!0&&(s.fromBufferAttribute(P,B),T[D+q+4]=s.x,T[D+q+5]=s.y,T[D+q+6]=s.z,T[D+q+7]=0),g===!0&&(s.fromBufferAttribute(H,B),T[D+q+8]=s.x,T[D+q+9]=s.y,T[D+q+10]=s.z,T[D+q+11]=H.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new Ue(_,E)},n.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function g_(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var x_={[tu]:"LINEAR_TONE_MAPPING",[nu]:"REINHARD_TONE_MAPPING",[iu]:"CINEON_TONE_MAPPING",[su]:"ACES_FILMIC_TONE_MAPPING",[au]:"AGX_TONE_MAPPING",[ou]:"NEUTRAL_TONE_MAPPING",[ru]:"CUSTOM_TONE_MAPPING"};function v_(i,e,t,n,s,r){let a=new Tt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new yt;h.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Je([0,2,0,0,2,0],2));let u=new bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new it(h,u),d=new ni(-1,1,1,-1,0,1),m=null,g=null,p=!1,x,v=null,b=[],_=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),l!==null&&l.setSize(E,T);for(let y=0;y<b.length;y++){let S=b[y];S.setSize&&S.setSize(E,T)}},this.setEffects=function(E){b=E,_=b.length>0&&b[0].isRenderPass===!0;let T=a.width,y=a.height;b.length>0&&o===null&&(o=new Tt(T,y,{type:Ct,depthBuffer:!1,stencilBuffer:!1}),l=new Tt(T,y,{type:Ct,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&b.some(R=>R.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new ti(T,y),r===!0&&(c.format=Bi,c.type=Ls)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let R=0;R<b.length;R++){let C=b[R];C.setSize&&C.setSize(T,y),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,T){if(p||E.toneMapping===mi&&b.length===0)return!1;if(v=T,T!==null){let y=T.width,S=T.height;(a.width!==y||a.height!==S)&&this.setSize(y,S)}return _===!1&&E.setRenderTarget(a),x=E.toneMapping,E.toneMapping=mi,!0},this.hasRenderPass=function(){return _},this.end=function(E,T){E.toneMapping=x,p=!0;let y=a,S=o;for(let R=0;R<b.length;R++){let C=b[R];C.enabled!==!1&&(C.render(E,S,y,T),C.needsSwap!==!1&&(y=S,S=S===o?l:o))}if(m!==E.outputColorSpace||g!==E.toneMapping){m=E.outputColorSpace,g=E.toneMapping,u.defines={},at.getTransfer(m)===pt&&(u.defines.SRGB_TRANSFER="");let R=x_[g];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,E.setRenderTarget(v),E.render(f,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var $p=new bn,Kp=new ti(1,1),Jp=new ba(1),jp=new da,Qp=new ss,em=new ya,Rp=[],Cp=[],Pp=new Float32Array(16),Ip=new Float32Array(9),Dp=new Float32Array(4);function Pr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Rp[s];if(r===void 0&&(r=new Float32Array(s),Rp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Tc(i,e){let t=Cp[e];t===void 0&&(t=new Int32Array(e),Cp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function __(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function b_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function M_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function S_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Dp.set(n),i.uniformMatrix2fv(this.addr,!1,Dp),Yt(t,n)}}function w_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Ip.set(n),i.uniformMatrix3fv(this.addr,!1,Ip),Yt(t,n)}}function E_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Pp.set(n),i.uniformMatrix4fv(this.addr,!1,Pp),Yt(t,n)}}function T_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function A_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function R_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function C_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function P_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function I_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function D_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function L_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function Ac(i){return i.version===0&&(i.compareFunction=gu,i.needsUpdate=!0),i}function N_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ac(Kp):r=$p,t.setTexture2D(e||r,s)}function U_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Qp,s)}function F_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ac(Jp):r=em,t.setTextureCube(e||r,s)}function O_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||jp,s)}function B_(i){switch(i){case 5126:return __;case 35664:return y_;case 35665:return b_;case 35666:return M_;case 35674:return S_;case 35675:return w_;case 35676:return E_;case 5124:case 35670:return T_;case 35667:case 35671:return A_;case 35668:case 35672:return R_;case 35669:case 35673:return C_;case 5125:return P_;case 36294:return I_;case 36295:return D_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return O_}}function k_(i,e){i.uniform1fv(this.addr,e)}function z_(i,e){let t=Pr(e,this.size,2);i.uniform2fv(this.addr,t)}function H_(i,e){let t=Pr(e,this.size,3);i.uniform3fv(this.addr,t)}function G_(i,e){let t=Pr(e,this.size,4);i.uniform4fv(this.addr,t)}function V_(i,e){let t=Pr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function W_(i,e){let t=Pr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function q_(i,e){let t=Pr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function X_(i,e){i.uniform1iv(this.addr,e)}function Y_(i,e){i.uniform2iv(this.addr,e)}function Z_(i,e){i.uniform3iv(this.addr,e)}function $_(i,e){i.uniform4iv(this.addr,e)}function K_(i,e){i.uniform1uiv(this.addr,e)}function J_(i,e){i.uniform2uiv(this.addr,e)}function j_(i,e){i.uniform3uiv(this.addr,e)}function Q_(i,e){i.uniform4uiv(this.addr,e)}function ey(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ac(Kp):a=$p;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function ty(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Qp,r[a])}function ny(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ac(Jp):a=em;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function iy(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||jp,r[a])}function sy(i){switch(i){case 5126:return k_;case 35664:return z_;case 35665:return H_;case 35666:return G_;case 35674:return V_;case 35675:return W_;case 35676:return q_;case 5124:case 35670:return X_;case 35667:case 35671:return Y_;case 35668:case 35672:return Z_;case 35669:case 35673:return $_;case 5125:return K_;case 36294:return J_;case 36295:return j_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return ey;case 35679:case 36299:case 36307:return ty;case 35680:case 36300:case 36308:case 36293:return ny;case 36289:case 36303:case 36311:case 36292:return iy}}var wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=B_(t.type)}},Eu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sy(t.type)}},Tu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Mu=/(\w+)(\])?(\[|\.)?/g;function Lp(i,e){i.seq.push(e),i.map[e.id]=e}function ry(i,e,t){let n=i.name,s=n.length;for(Mu.lastIndex=0;;){let r=Mu.exec(n),a=Mu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Lp(t,c===void 0?new wu(o,i,e):new Eu(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Tu(o),Lp(t,u)),t=u}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ry(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Np(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ay=37297,oy=0;function ly(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Up=new Ve;function cy(i){at._getMatrix(Up,at.workingColorSpace,i);let e=`mat3( ${Up.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case ha:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Fp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ly(i.getShaderSource(e),o)}else return r}function hy(i,e){let t=cy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var uy={[tu]:"Linear",[nu]:"Reinhard",[iu]:"Cineon",[su]:"ACESFilmic",[au]:"AgX",[ou]:"Neutral",[ru]:"Custom"};function fy(i,e){let t=uy[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wc=new k;function dy(){at.getLuminanceCoefficients(wc);let i=wc.x.toFixed(4),e=wc.y.toFixed(4),t=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function py(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qa).join(`
`)}function my(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function qa(i){return i!==""}function Op(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Bp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(i){return i.replace(xy,vy)}function vy(i,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Au(t)}var _y=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kp(i){return i.replace(_y,yy)}function yy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var by={[cs]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function My(i){return by[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Sy={[Ar]:"ENVMAP_MODE_REFRACTION"};function wy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Sy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ey={[Fl]:"ENVMAP_BLENDING_MULTIPLY",[jd]:"ENVMAP_BLENDING_MIX",[Qd]:"ENVMAP_BLENDING_ADD"};function Ty(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ey[i.combine]||"ENVMAP_BLENDING_NONE"}function Ay(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=My(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wy(t),u=Ty(t),f=py(t),d=my(r),m=s.createProgram(),g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(qa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(qa).join(`
`),p.length>0&&(p+=`
`)):(g=[zp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qa).join(`
`),p=[zp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?nt.tonemapping_pars_fragment:"",t.toneMapping!==mi?fy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,hy("linearToOutputTexel",t.outputColorSpace),dy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qa).join(`
`)),a=Au(a),a=Op(a,t),a=Bp(a,t),o=Au(o),o=Op(o,t),o=Bp(o,t),a=kp(a),o=kp(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Va?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Va?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=x+g+a,b=x+p+o,_=Np(s,s.VERTEX_SHADER,v),E=Np(s,s.FRAGMENT_SHADER,b);s.attachShader(m,_),s.attachShader(m,E),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",P=s.getShaderInfoLog(_)||"",H=s.getShaderInfoLog(E)||"",D=L.trim(),B=P.trim(),q=H.trim(),Y=!0,ue=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,_,E);else{let I=Fp(s,_,"vertex"),N=Fp(s,E,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+I+`
`+N)}else D!==""?ke("WebGLProgram: Program Info Log:",D):(B===""||q==="")&&(ue=!1);ue&&(C.diagnostics={runnable:Y,programLog:D,vertexShader:{log:B,prefix:g},fragmentShader:{log:q,prefix:p}})}s.deleteShader(_),s.deleteShader(E),y=new Cr(s,m),S=gy(s,m)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,ay)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=oy++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=E,this}var Ry=0,Ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cu(e),t.set(e,n)),n}},Cu=class{constructor(e){this.id=Ry++,this.code=e,this.usedTimes=0}};function Cy(i){return i===gi||i===ka||i===za}function Py(i,e,t,n,s,r){let a=new pa,o=new Ru,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,S,R,C,L,P){let H=C.fog,D=L.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,q=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,Y=e.get(y.envMap||B,q),ue=f[y.type],I=n.precision;y.precision!==null&&(I=n.getMaxPrecision(y.precision),I!==y.precision&&ke("WebGLProgram.getParameters:",y.precision,"not supported, using",I,"instead."));let N=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,z=N!==void 0?N.length:0,ne=0;D.morphAttributes.position!==void 0&&(ne=1),D.morphAttributes.normal!==void 0&&(ne=2),D.morphAttributes.color!==void 0&&(ne=3);let fe,$,me,G;if(ue){let Te=vi[ue];fe=Te.vertexShader,$=Te.fragmentShader}else{fe=y.vertexShader,$=y.fragmentShader;let Te=o.getVertexShaderStage(y),gt=o.getFragmentShaderStage(y);o.update(y,Te,gt),me=Te.id,G=gt.id}let re=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),_e=L.isInstancedMesh===!0,Ce=L.isBatchedMesh===!0,Se=!!y.map,Ye=!!y.matcap,We=!!Y,Ge=We&&Y.isPMREMTexture===!0,je=!!y.aoMap,ct=!!y.lightMap,mt=!!y.bumpMap&&y.wireframe===!1,Be=!!y.normalMap,wt=!!y.displacementMap,At=!!y.emissiveMap,$t=!!y.metalnessMap,Kt=!!y.roughnessMap,zt=y.anisotropy>0,X=y.clearcoat>0,Jt=y.diffuseRoughness>0,xt=y.dispersion>0,V=y.retroreflectivity>0,O=y.iridescence>0,ie=y.sheen>0,Q=y.transmission>0,j=zt&&!!y.anisotropyMap,w=X&&!!y.clearcoatMap,M=X&&!!y.clearcoatNormalMap,F=X&&!!y.clearcoatRoughnessMap,K=Jt&&!!y.diffuseRoughnessMap,Z=O&&!!y.iridescenceMap,de=O&&!!y.iridescenceThicknessMap,ge=ie&&!!y.sheenColorMap,ae=ie&&!!y.sheenRoughnessMap,he=!!y.specularMap,xe=!!y.specularColorMap,U=!!y.specularIntensityMap,oe=Q&&!!y.transmissionMap,J=Q&&!!y.thicknessMap,pe=!!y.gradientMap,be=!!y.alphaMap,Me=y.alphaTest>0,Fe=!!y.alphaHash,tt=!!y.extensions,ye=mi;y.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(ye=i.toneMapping);let ze=Ge?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Qe={shaderID:ue,shaderType:y.type,shaderName:y.name,vertexShader:fe,fragmentShader:$,defines:y.defines,customVertexShaderID:me,customFragmentShaderID:G,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:I,batching:Ce,batchingColor:Ce&&L._colorsTexture!==null,instancing:_e,instancingColor:_e&&L.instanceColor!==null,instancingMorph:_e&&L.morphTexture!==null,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Se,matcap:Ye,envMap:We,envMapMode:We&&Y.mapping,envMapPMREM:Ge,envMapMaxLod:Ge?ze.length-1:null,envMapSize:Ge?ze[0].width:null,aoMap:je,lightMap:ct,bumpMap:mt,normalMap:Be,displacementMap:wt,emissiveMap:At,normalMapObjectSpace:Be&&y.normalMapType===ip,normalMapTangentSpace:Be&&y.normalMapType===Ha,packedNormalMap:Be&&y.normalMapType===Ha&&Cy(y.normalMap.format),metalnessMap:$t,roughnessMap:Kt,anisotropy:zt,anisotropyMap:j,clearcoat:X,clearcoatMap:w,clearcoatNormalMap:M,clearcoatRoughnessMap:F,diffuseRoughness:Jt,diffuseRoughnessMap:K,dispersion:xt,retroreflection:V,iridescence:O,iridescenceMap:Z,iridescenceThicknessMap:de,sheen:ie,sheenColorMap:ge,sheenRoughnessMap:ae,specularMap:he,specularColorMap:xe,specularIntensityMap:U,transmission:Q,transmissionMap:oe,thicknessMap:J,gradientMap:pe,opaque:y.transparent===!1&&y.blending===us&&y.alphaToCoverage===!1,alphaMap:be,alphaTest:Me,alphaHash:Fe,combine:y.combine,mapUv:Se&&d(y.map.channel),aoMapUv:je&&d(y.aoMap.channel),lightMapUv:ct&&d(y.lightMap.channel),bumpMapUv:mt&&d(y.bumpMap.channel),normalMapUv:Be&&d(y.normalMap.channel),displacementMapUv:wt&&d(y.displacementMap.channel),emissiveMapUv:At&&d(y.emissiveMap.channel),metalnessMapUv:$t&&d(y.metalnessMap.channel),roughnessMapUv:Kt&&d(y.roughnessMap.channel),anisotropyMapUv:j&&d(y.anisotropyMap.channel),clearcoatMapUv:w&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:K&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:de&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:ae&&d(y.sheenRoughnessMap.channel),specularMapUv:he&&d(y.specularMap.channel),specularColorMapUv:xe&&d(y.specularColorMap.channel),specularIntensityMapUv:U&&d(y.specularIntensityMap.channel),transmissionMapUv:oe&&d(y.transmissionMap.channel),thicknessMapUv:J&&d(y.thicknessMap.channel),alphaMapUv:be&&d(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Be||zt),vertexNormals:!!D.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(Se||be),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||D.attributes.normal===void 0&&Be===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:se,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:ne,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:P.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:Se&&y.map.isVideoTexture===!0&&at.getTransfer(y.map.colorSpace)===pt,decodeVideoTextureEmissive:At&&y.emissiveMap.isVideoTexture===!0&&at.getTransfer(y.emissiveMap.colorSpace)===pt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===bt,flipSided:y.side===Sn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:tt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&y.extensions.multiDraw===!0||Ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Qe.vertexUv1s=l.has(1),Qe.vertexUv2s=l.has(2),Qe.vertexUv3s=l.has(3),l.clear(),Qe}function g(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)S.push(R),S.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(p(S,y),x(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function p(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function x(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let S=f[y.type],R;if(S){let C=vi[S];R=Us.clone(C.uniforms)}else R=y.uniforms;return R}function b(y,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new Ay(i,S,y,s),c.push(R),h.set(S,R)),R}function _(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){o.remove(y)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:v,acquireProgram:b,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:T}}function Iy(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Dy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Hp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,g,p,x){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:g,renderOrder:f.renderOrder,z:p,group:x},i[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=m,v.materialVariant=a(f),v.groupOrder=g,v.renderOrder=f.renderOrder,v.z=p,v.group=x),e++,v}function l(f,d,m,g,p,x,v){v.reversedDepth===!0&&(p=-p);let b=o(f,d,m,g,p,x);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):t.push(b)}function c(f,d,m,g,p,x){let v=o(f,d,m,g,p,x);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,d){t.length>1&&t.sort(f||Dy),n.length>1&&n.sort(d||Hp),s.length>1&&s.sort(d||Hp)}function u(){for(let f=e,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Ly(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Gp,i.set(n,[a])):s>=r.length?(a=new Gp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ny(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new ve};break;case"SpotLight":t={position:new k,direction:new k,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":t={color:new ve,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Uy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Fy=0;function Oy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function By(i){let e=new Ny,t=Uy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new Oe,a=new Oe;function o(c){let h=0,u=0,f=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let d=0,m=0,g=0,p=0,x=0,v=0,b=0,_=0,E=0,T=0,y=0,S=0,R=0,C=0;c.sort(Oy);for(let P=0,H=c.length;P<H;P++){let D=c[P],B=D.color,q=D.intensity,Y=D.distance,ue=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===gi?ue=D.shadow.map.texture:ue=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=B.r*q,u+=B.g*q,f+=B.b*q;else if(D.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(D.sh.coefficients[I],q);C++}else if(D.isSunLight){let I=e.get(D);if(I.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let N=D.shadow,z=t.get(D);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[m]=z,n.sunShadowMap[m]=ue;let ne=N.getViewportCount();for(let fe=0;fe<ne;fe++)n.sunShadowMatrix[g+fe]=N.getMatrix(fe),n.sunShadowCascade[g+fe]=N._cascadeData[fe];g+=ne,m++}n.sun[d]=I,d++}else if(D.isDirectionalLight){let I=e.get(D);if(I.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let N=D.shadow,z=t.get(D);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=ue,n.directionalShadowMatrix[p]=D.shadow.matrix,E++}n.directional[p]=I,p++}else if(D.isSpotLight){let I=e.get(D);I.position.setFromMatrixPosition(D.matrixWorld),I.color.copy(B).multiplyScalar(q),I.distance=Y,I.coneCos=Math.cos(D.angle),I.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),I.decay=D.decay,n.spot[v]=I;let N=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,N.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[v]=N.matrix,D.castShadow){let z=t.get(D);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=ue,y++}v++}else if(D.isRectAreaLight){let I=e.get(D);I.color.copy(B).multiplyScalar(q),I.halfWidth.set(D.width*.5,0,0),I.halfHeight.set(0,D.height*.5,0),n.rectArea[b]=I,b++}else if(D.isPointLight){let I=e.get(D);if(I.color.copy(D.color).multiplyScalar(D.intensity),I.distance=D.distance,I.decay=D.decay,D.castShadow){let N=D.shadow,z=t.get(D);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,z.shadowCameraNear=N.camera.near,z.shadowCameraFar=N.camera.far,n.pointShadow[x]=z,n.pointShadowMap[x]=ue,n.pointShadowMatrix[x]=D.shadow.matrix,T++}n.point[x]=I,x++}else if(D.isHemisphereLight){let I=e.get(D);I.skyColor.copy(D.color).multiplyScalar(q),I.groundColor.copy(D.groundColor).multiplyScalar(q),n.hemi[_]=I,_++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.sunLength!==d||L.directionalLength!==p||L.pointLength!==x||L.spotLength!==v||L.rectAreaLength!==b||L.hemiLength!==_||L.numSunShadows!==m||L.numDirectionalShadows!==E||L.numPointShadows!==T||L.numSpotShadows!==y||L.numSpotMaps!==S||L.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=p,n.spot.length=v,n.rectArea.length=b,n.point.length=x,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,L.sunLength=d,L.directionalLength=p,L.pointLength=x,L.spotLength=v,L.rectAreaLength=b,L.hemiLength=_,L.numSunShadows=m,L.numDirectionalShadows=E,L.numPointShadows=T,L.numSpotShadows=y,L.numSpotMaps=S,L.numLightProbes=C,n.version=Fy++)}function l(c,h){let u=0,f=0,d=0,m=0,g=0,p=0,x=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let _=c[v];if(_.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(x),u++}else if(_.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),f++}else if(_.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),m++}else if(_.isRectAreaLight){let E=n.rectArea[g];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(x),a.identity(),r.copy(_.matrixWorld),r.premultiply(x),a.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(x),d++}else if(_.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(x),p++}}}return{setup:o,setupView:l,state:n}}function Vp(i){let e=new By(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ky(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Vp(i),e.set(s,[o])):r>=a.length?(o=new Vp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var zy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hy=`uniform sampler2D shadow_pass;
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
}`,Gy=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Vy=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Wp=new Oe,Wa=new k,Su=new k;function Wy(i,e,t){let n=new di,s=new Ue,r=new Ue,a=new lt,o=new Ml,l=new Sl,c={},h=t.maxTextureSize,u={[hs]:Sn,[Sn]:hs,[bt]:bt},f=new et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:zy,fragmentShader:Hy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new yt;m.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new it(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cs;let x=this.type;this.render=function(T,y,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Ud&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cs);let R=i.getRenderTarget(),C=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Fi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let H=x!==this.type;H&&y.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(B=>B.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,B=T.length;D<B;D++){let q=T[D],Y=q.shadow;if(Y===void 0){ke("WebGLShadowMap:",q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let ue=Y.getFrameExtents();s.multiply(ue),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ue.x),s.x=r.x*ue.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ue.y),s.y=r.y*ue.y,Y.mapSize.y=r.y));let I=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=I,Y.map===null||H===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Tr){if(q.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Tt(s.x,s.y,{format:gi,type:Ct,minFilter:_t,magFilter:_t,generateMipmaps:!1}),Y.map.texture.name=q.name+".shadowMap",Y.map.depthTexture=new ti(s.x,s.y,kn),Y.map.depthTexture.name=q.name+".shadowMapDepth",Y.map.depthTexture.format=Pi,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=sn,Y.map.depthTexture.magFilter=sn}else q.isPointLight?(Y.map=new Xa(s.x),Y.map.depthTexture=new ba(s.x,Bn)):(Y.map=new Tt(s.x,s.y),Y.map.depthTexture=new ti(s.x,s.y,Bn)),Y.map.depthTexture.name=q.name+".shadowMap",Y.map.depthTexture.format=Pi,this.type===cs?(Y.map.depthTexture.compareFunction=I?mu:Ga,Y.map.depthTexture.minFilter=_t,Y.map.depthTexture.magFilter=_t):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=sn,Y.map.depthTexture.magFilter=sn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let N=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();q.isPointLight!==!0&&Y.updateMatrices(q,S);let z=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:S.layers;for(let ne=0;ne<N;ne++){let fe=Y.getCamera(ne);if(q.isPointLight){let $=Y.camera,me=Y.matrix,G=q.distance||$.far;G!==$.far&&($.far=G,$.updateProjectionMatrix()),Wa.setFromMatrixPosition(q.matrixWorld),$.position.copy(Wa),Su.copy($.position),Su.add(Gy[ne]),$.up.copy(Vy[ne]),$.lookAt(Su),$.updateMatrixWorld(),me.makeTranslation(-Wa.x,-Wa.y,-Wa.z),Wp.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Wp,$.coordinateSystem,$.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,ne),i.clear();else{ne===0&&(i.setRenderTarget(Y.map),i.clear());let $=Y.getViewport(ne);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),P.viewport(a)}n=Y.getFrustum(ne),_(y,S,fe,q,z,this.type)}Y.isPointLightShadow!==!0&&this.type===Tr&&v(Y,S),Y.needsUpdate=!1}x=this.type,p.needsUpdate=!1,i.setRenderTarget(R,C,L)};function v(T,y){let S=e.update(g);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new Tt(s.x,s.y,{format:gi,type:Ct}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(y,null,S,f,g,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(y,null,S,d,g,null)}function b(T,y,S,R){let C=null,L=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)C=L;else if(C=S.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let P=C.uuid,H=y.uuid,D=c[P];D===void 0&&(D={},c[P]=D);let B=D[H];B===void 0&&(B=C.clone(),D[H]=B,y.addEventListener("dispose",E)),C=B}if(C.visible=y.visible,C.wireframe=y.wireframe,R===Tr?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:u[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let P=i.properties.get(C);P.light=S}return C}function _(T,y,S,R,C,L){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===Tr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let D=e.update(T),B=T.material;if(Array.isArray(B)){let q=D.groups;for(let Y=0,ue=q.length;Y<ue;Y++){let I=q[Y],N=B[I.materialIndex];if(N&&N.visible){let z=b(T,N,R,L);T.onBeforeShadow(i,T,y,S,D,z,I),i.renderBufferDirect(S,null,D,z,T,I),T.onAfterShadow(i,T,y,S,D,z,I)}}}else if(B.visible){let q=b(T,B,R,L);T.onBeforeShadow(i,T,y,S,D,q,null),i.renderBufferDirect(S,null,D,q,T,null),T.onAfterShadow(i,T,y,S,D,q,null)}}let H=T.children;for(let D=0,B=H.length;D<B;D++)_(H[D],y,S,R,C,L)}function E(T){T.target.removeEventListener("dispose",E);for(let S in c){let R=c[S],C=T.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function qy(i,e){function t(){let U=!1,oe=new lt,J=null,pe=new lt(0,0,0,0);return{setMask:function(be){J!==be&&!U&&(i.colorMask(be,be,be,be),J=be)},setLocked:function(be){U=be},setClear:function(be,Me,Fe,tt,ye){ye===!0&&(be*=tt,Me*=tt,Fe*=tt),oe.set(be,Me,Fe,tt),pe.equals(oe)===!1&&(i.clearColor(be,Me,Fe,tt),pe.copy(oe))},reset:function(){U=!1,J=null,pe.set(-1,0,0,0)}}}function n(){let U=!1,oe=!1,J=null,pe=null,be=null;return{setReversed:function(Me){if(oe!==Me){let Fe=e.get("EXT_clip_control");Me?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),oe=Me;let tt=be;be=null,this.setClear(tt)}},getReversed:function(){return oe},setTest:function(Me){Me?se(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(Me){J!==Me&&!U&&(i.depthMask(Me),J=Me)},setFunc:function(Me){if(oe&&(Me=dp[Me]),pe!==Me){switch(Me){case il:i.depthFunc(i.NEVER);break;case sl:i.depthFunc(i.ALWAYS);break;case rl:i.depthFunc(i.LESS);break;case hr:i.depthFunc(i.LEQUAL);break;case al:i.depthFunc(i.EQUAL);break;case ol:i.depthFunc(i.GEQUAL);break;case ll:i.depthFunc(i.GREATER);break;case cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=Me}},setLocked:function(Me){U=Me},setClear:function(Me){be!==Me&&(be=Me,oe&&(Me=1-Me),i.clearDepth(Me))},reset:function(){U=!1,J=null,pe=null,be=null,oe=!1}}}function s(){let U=!1,oe=null,J=null,pe=null,be=null,Me=null,Fe=null,tt=null,ye=null;return{setTest:function(ze){U||(ze?se(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(ze){oe!==ze&&!U&&(i.stencilMask(ze),oe=ze)},setFunc:function(ze,Qe,Te){(J!==ze||pe!==Qe||be!==Te)&&(i.stencilFunc(ze,Qe,Te),J=ze,pe=Qe,be=Te)},setOp:function(ze,Qe,Te){(Me!==ze||Fe!==Qe||tt!==Te)&&(i.stencilOp(ze,Qe,Te),Me=ze,Fe=Qe,tt=Te)},setLocked:function(ze){U=ze},setClear:function(ze){ye!==ze&&(i.clearStencil(ze),ye=ze)},reset:function(){U=!1,oe=null,J=null,pe=null,be=null,Me=null,Fe=null,tt=null,ye=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],g=null,p=!1,x=null,v=null,b=null,_=null,E=null,T=null,y=null,S=new ve(0,0,0),R=0,C=!1,L=null,P=null,H=null,D=null,B=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ue=0,I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(I)[1]),Y=ue>=1):I.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),Y=ue>=2);let N=null,z={},ne=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),$=new lt().fromArray(ne),me=new lt().fromArray(fe);function G(U,oe,J,pe){let be=new Uint8Array(4),Me=i.createTexture();i.bindTexture(U,Me),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<J;Fe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(oe+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return Me}let re={};re[i.TEXTURE_2D]=G(i.TEXTURE_2D,i.TEXTURE_2D,1),re[i.TEXTURE_CUBE_MAP]=G(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[i.TEXTURE_2D_ARRAY]=G(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),re[i.TEXTURE_3D]=G(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(i.DEPTH_TEST),a.setFunc(hr),mt(!1),Be(Jh),se(i.CULL_FACE),je(Fi);function se(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function _e(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ce(U,oe){return f[U]!==oe?(i.bindFramebuffer(U,oe),f[U]=oe,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=oe),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function Se(U,oe){let J=m,pe=!1;if(U){J=d.get(oe),J===void 0&&(J=[],d.set(oe,J));let be=U.textures;if(J.length!==be.length||J[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,Fe=be.length;Me<Fe;Me++)J[Me]=i.COLOR_ATTACHMENT0+Me;J.length=be.length,pe=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,pe=!0);pe&&i.drawBuffers(J)}function Ye(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let We={[Is]:i.FUNC_ADD,[Fd]:i.FUNC_SUBTRACT,[Od]:i.FUNC_REVERSE_SUBTRACT};We[Bd]=i.MIN,We[kd]=i.MAX;let Ge={[zd]:i.ZERO,[si]:i.ONE,[Hd]:i.SRC_COLOR,[eu]:i.SRC_ALPHA,[Yd]:i.SRC_ALPHA_SATURATE,[qd]:i.DST_COLOR,[Vd]:i.DST_ALPHA,[Gd]:i.ONE_MINUS_SRC_COLOR,[Oi]:i.ONE_MINUS_SRC_ALPHA,[Xd]:i.ONE_MINUS_DST_COLOR,[Wd]:i.ONE_MINUS_DST_ALPHA,[Zd]:i.CONSTANT_COLOR,[$d]:i.ONE_MINUS_CONSTANT_COLOR,[Kd]:i.CONSTANT_ALPHA,[Jd]:i.ONE_MINUS_CONSTANT_ALPHA};function je(U,oe,J,pe,be,Me,Fe,tt,ye,ze){if(U===Fi){p===!0&&(_e(i.BLEND),p=!1);return}if(p===!1&&(se(i.BLEND),p=!0),U!==pi){if(U!==x||ze!==C){if((v!==Is||E!==Is)&&(i.blendEquation(i.FUNC_ADD),v=Is,E=Is),ze)switch(U){case us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case An:i.blendFunc(i.ONE,i.ONE);break;case jh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",U);break}else switch(U){case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case An:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jh:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qh:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",U);break}b=null,_=null,T=null,y=null,S.set(0,0,0),R=0,x=U,C=ze}return}be=be||oe,Me=Me||J,Fe=Fe||pe,(oe!==v||be!==E)&&(i.blendEquationSeparate(We[oe],We[be]),v=oe,E=be),(J!==b||pe!==_||Me!==T||Fe!==y)&&(i.blendFuncSeparate(Ge[J],Ge[pe],Ge[Me],Ge[Fe]),b=J,_=pe,T=Me,y=Fe),(tt.equals(S)===!1||ye!==R)&&(i.blendColor(tt.r,tt.g,tt.b,ye),S.copy(tt),R=ye),x=U,C=!1}function ct(U,oe){U.side===bt?_e(i.CULL_FACE):se(i.CULL_FACE);let J=U.side===Sn;oe&&(J=!J),mt(J),U.blending===us&&U.transparent===!1?je(Fi):je(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let pe=U.stencilWrite;o.setTest(pe),pe&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),At(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(U){L!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),L=U)}function Be(U){U!==Ld?(se(i.CULL_FACE),U!==P&&(U===Jh?i.cullFace(i.BACK):U===Nd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),P=U}function wt(U){U!==H&&(Y&&i.lineWidth(U),H=U)}function At(U,oe,J){U?(se(i.POLYGON_OFFSET_FILL),(D!==oe||B!==J)&&(D=oe,B=J,a.getReversed()&&(oe=-oe,J=-J),i.polygonOffset(oe,J))):_e(i.POLYGON_OFFSET_FILL)}function $t(U){U?se(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function Kt(U){U===void 0&&(U=i.TEXTURE0+q-1),N!==U&&(i.activeTexture(U),N=U)}function zt(U,oe,J){J===void 0&&(N===null?J=i.TEXTURE0+q-1:J=N);let pe=z[J];pe===void 0&&(pe={type:void 0,texture:void 0},z[J]=pe),(pe.type!==U||pe.texture!==oe)&&(N!==J&&(i.activeTexture(J),N=J),i.bindTexture(U,oe||re[U]),pe.type=U,pe.texture=oe)}function X(){let U=z[N];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Jt(){try{i.compressedTexImage2D(...arguments)}catch(U){Ze("WebGLState:",U)}}function xt(){try{i.compressedTexImage3D(...arguments)}catch(U){Ze("WebGLState:",U)}}function V(){try{i.texSubImage2D(...arguments)}catch(U){Ze("WebGLState:",U)}}function O(){try{i.texSubImage3D(...arguments)}catch(U){Ze("WebGLState:",U)}}function ie(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Ze("WebGLState:",U)}}function Q(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Ze("WebGLState:",U)}}function j(){try{i.texStorage2D(...arguments)}catch(U){Ze("WebGLState:",U)}}function w(){try{i.texStorage3D(...arguments)}catch(U){Ze("WebGLState:",U)}}function M(){try{i.texImage2D(...arguments)}catch(U){Ze("WebGLState:",U)}}function F(){try{i.texImage3D(...arguments)}catch(U){Ze("WebGLState:",U)}}function K(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function Z(U,oe){u[U]!==oe&&(i.pixelStorei(U,oe),u[U]=oe)}function de(U){$.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),$.copy(U))}function ge(U){me.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),me.copy(U))}function ae(U,oe){let J=c.get(oe);J===void 0&&(J=new WeakMap,c.set(oe,J));let pe=J.get(U);pe===void 0&&(pe=i.getUniformBlockIndex(oe,U.name),i.uniformBlockBinding(oe,pe,pe),J.set(U,pe))}function he(U,oe,J){let be=c.get(oe).get(U);l[be]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,be,J),l[be]=J)}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},N=null,z={},f={},l={},d=new WeakMap,m=[],g=null,p=!1,x=null,v=null,b=null,_=null,E=null,T=null,y=null,S=new ve(0,0,0),R=0,C=!1,L=null,P=null,H=null,D=null,B=null,$.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:_e,bindFramebuffer:Ce,drawBuffers:Se,useProgram:Ye,setBlending:je,setMaterial:ct,setFlipSided:mt,setCullFace:Be,setLineWidth:wt,setPolygonOffset:At,setScissorTest:$t,activeTexture:Kt,bindTexture:zt,unbindTexture:X,compressedTexImage2D:Jt,compressedTexImage3D:xt,texImage2D:M,texImage3D:F,pixelStorei:Z,getParameter:K,updateUBOMapping:ae,uniformBlockBinding:he,texStorage2D:j,texStorage3D:w,texSubImage2D:V,texSubImage3D:O,compressedTexSubImage2D:ie,compressedTexSubImage3D:Q,scissor:de,viewport:ge,reset:xe}}function Xy(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ue,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,g=new FinalizationRegistry(w=>m.delete(w)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(w,M){return p?new OffscreenCanvas(w,M):ua("canvas")}function v(w,M,F){let K=1,Z=j(w);if((Z.width>F||Z.height>F)&&(K=F/Math.max(Z.width,Z.height)),K<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let de=Math.floor(K*Z.width),ge=Math.floor(K*Z.height);f===void 0&&(f=x(de,ge));let ae=M?x(de,ge):f;return ae.width=de,ae.height=ge,ae.getContext("2d").drawImage(w,0,0,de,ge),ke("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+de+"x"+ge+")."),ae}else return"data"in w&&ke("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),w;return w}function b(w){return w.generateMipmaps}function _(w){i.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(w,M,F,K,Z,de=!1){if(w!==null){if(i[w]!==void 0)return i[w];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ge;K&&(ge=e.get("EXT_texture_norm16"),ge||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=M;if(M===i.RED&&(F===i.FLOAT&&(ae=i.R32F),F===i.HALF_FLOAT&&(ae=i.R16F),F===i.UNSIGNED_BYTE&&(ae=i.R8),F===i.UNSIGNED_SHORT&&ge&&(ae=ge.R16_EXT),F===i.SHORT&&ge&&(ae=ge.R16_SNORM_EXT)),M===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(ae=i.R8UI),F===i.UNSIGNED_SHORT&&(ae=i.R16UI),F===i.UNSIGNED_INT&&(ae=i.R32UI),F===i.BYTE&&(ae=i.R8I),F===i.SHORT&&(ae=i.R16I),F===i.INT&&(ae=i.R32I)),M===i.RG&&(F===i.FLOAT&&(ae=i.RG32F),F===i.HALF_FLOAT&&(ae=i.RG16F),F===i.UNSIGNED_BYTE&&(ae=i.RG8),F===i.UNSIGNED_SHORT&&ge&&(ae=ge.RG16_EXT),F===i.SHORT&&ge&&(ae=ge.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(ae=i.RG8UI),F===i.UNSIGNED_SHORT&&(ae=i.RG16UI),F===i.UNSIGNED_INT&&(ae=i.RG32UI),F===i.BYTE&&(ae=i.RG8I),F===i.SHORT&&(ae=i.RG16I),F===i.INT&&(ae=i.RG32I)),M===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),F===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),F===i.UNSIGNED_INT&&(ae=i.RGB32UI),F===i.BYTE&&(ae=i.RGB8I),F===i.SHORT&&(ae=i.RGB16I),F===i.INT&&(ae=i.RGB32I)),M===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),F===i.UNSIGNED_INT&&(ae=i.RGBA32UI),F===i.BYTE&&(ae=i.RGBA8I),F===i.SHORT&&(ae=i.RGBA16I),F===i.INT&&(ae=i.RGBA32I)),M===i.RGB&&(F===i.UNSIGNED_SHORT&&ge&&(ae=ge.RGB16_EXT),F===i.SHORT&&ge&&(ae=ge.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(ae=i.R11F_G11F_B10F)),M===i.RGBA){let he=de?ha:at.getTransfer(Z);F===i.FLOAT&&(ae=i.RGBA32F),F===i.HALF_FLOAT&&(ae=i.RGBA16F),F===i.UNSIGNED_BYTE&&(ae=he===pt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&ge&&(ae=ge.RGBA16_EXT),F===i.SHORT&&ge&&(ae=ge.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function y(w,M){let F;return w?M===null||M===Bn||M===Ls?F=i.DEPTH24_STENCIL8:M===kn?F=i.DEPTH32F_STENCIL8:M===Rr&&(F=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Bn||M===Ls?F=i.DEPTH_COMPONENT24:M===kn?F=i.DEPTH_COMPONENT32F:M===Rr&&(F=i.DEPTH_COMPONENT16),F}function S(w,M){return b(w)===!0||w.isFramebufferTexture&&w.minFilter!==sn&&w.minFilter!==_t?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function R(w){let M=new WeakRef(w);n.get(w).__ref=M,m.add(M),g.register(w,M,M)}function C(w){let M=n.get(w).__ref;M!==void 0&&(m.delete(M),g.unregister(M))}function L(w){H(w.target)}function P(w){D(w.target)}function H(w){w.removeEventListener("dispose",L),C(w),q(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&u.delete(w)}function D(w){w.removeEventListener("dispose",P),C(w),ue(w)}function B(){for(let w of m){let M=w.deref();M!==void 0&&(M.isRenderTarget===!0?D(M):H(M))}m.clear(),u.clear()}function q(w){let M=n.get(w);if(M.__webglInit===void 0)return;let F=w.source,K=d.get(F);if(K){let Z=K[M.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&Y(w),Object.keys(K).length===0&&d.delete(F)}n.remove(w)}function Y(w){let M=n.get(w);i.deleteTexture(M.__webglTexture);let F=w.source,K=d.get(F);delete K[M.__cacheKey],a.memory.textures--}function ue(w){let M=n.get(w);M.__depthDisposeCallback&&M.__depthDisposeCallback();let F=w.depthTexture;if(F&&F.renderTarget===w&&H(F),w.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let de=0;de<M.__webglFramebuffer[Z].length;de++)i.deleteFramebuffer(M.__webglFramebuffer[Z][de]);else i.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)i.deleteFramebuffer(M.__webglFramebuffer[Z]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let K=w.textures;for(let Z=0,de=K.length;Z<de;Z++){let ge=n.get(K[Z]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),a.memory.textures--),n.remove(K[Z])}n.remove(w)}let I=0;function N(){I=0}function z(){return I}function ne(w){I=w}function fe(){let w=I;return w>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,w}function $(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.mipmapsAutoUpdate),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function me(w,M){let F=n.get(w);if(w.isVideoTexture&&ie(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&F.__version!==w.version){let K=w.image;if(K===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(F,w,M);return}}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+M)}function G(w,M){let F=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){ct(F,w,M);return}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+M)}function re(w,M){let F=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){ct(F,w,M);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+M)}function se(w,M){let F=n.get(w);if(w.version>0&&F.__version!==w.version){mt(F,w,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+M)}let _e={[ur]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[hl]:i.MIRRORED_REPEAT},Ce={[sn]:i.NEAREST,[tp]:i.NEAREST_MIPMAP_NEAREST,[Na]:i.NEAREST_MIPMAP_LINEAR,[_t]:i.LINEAR,[kl]:i.LINEAR_MIPMAP_NEAREST,[On]:i.LINEAR_MIPMAP_LINEAR},Se={[rp]:i.NEVER,[gu]:i.ALWAYS,[ap]:i.LESS,[Ga]:i.LEQUAL,[op]:i.EQUAL,[mu]:i.GEQUAL,[lp]:i.GREATER,[cp]:i.NOTEQUAL};function Ye(w,M){if(M.type===kn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===_t||M.magFilter===kl||M.magFilter===Na||M.magFilter===On||M.minFilter===_t||M.minFilter===kl||M.minFilter===Na||M.minFilter===On)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,_e[M.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,_e[M.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,_e[M.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Ce[M.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Ce[M.minFilter]),M.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Se[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===sn||M.minFilter!==Na&&M.minFilter!==On||M.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function We(w,M){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",L),R(M));let K=M.source,Z=d.get(K);Z===void 0&&(Z={},d.set(K,Z));let de=$(M);if(de!==w.__cacheKey){Z[de]===void 0&&(Z[de]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),Z[de].usedTimes++;let ge=Z[w.__cacheKey];ge!==void 0&&(Z[w.__cacheKey].usedTimes--,ge.usedTimes===0&&Y(M)),w.__cacheKey=de,w.__webglTexture=Z[de].texture}return F}function Ge(w,M,F){return Math.floor(Math.floor(w/F)/M)}function je(w,M,F,K){let de=w.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,F,K,M.data);else{de.sort((U,oe)=>U.start-oe.start);let ge=0;for(let U=1;U<de.length;U++){let oe=de[ge],J=de[U],pe=oe.start+oe.count,be=Ge(J.start,M.width,4),Me=Ge(oe.start,M.width,4);J.start<=pe+1&&be===Me&&Ge(J.start+J.count-1,M.width,4)===be?oe.count=Math.max(oe.count,J.start+J.count-oe.start):(++ge,de[ge]=J)}de.length=ge+1;let ae=t.getParameter(i.UNPACK_ROW_LENGTH),he=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let U=0,oe=de.length;U<oe;U++){let J=de[U],pe=Math.floor(J.start/4),be=Math.ceil(J.count/4),Me=pe%M.width,Fe=Math.floor(pe/M.width),tt=be,ye=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(i.TEXTURE_2D,0,Me,Fe,tt,ye,F,K,M.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ae),t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function ct(w,M,F){let K=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(K=i.TEXTURE_3D);let Z=We(w,M),de=M.source;t.bindTexture(K,w.__webglTexture,i.TEXTURE0+F);let ge=n.get(de);if(de.version!==ge.__version||Z===!0){if(t.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ye=at.getPrimaries(at.workingColorSpace),ze=M.colorSpace===zi?null:at.getPrimaries(M.colorSpace),Qe=M.colorSpace===zi||ye===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let he=v(M.image,!1,s.maxTextureSize);he=Q(M,he);let xe=r.convert(M.format,M.colorSpace),U=r.convert(M.type),oe=T(M.internalFormat,xe,U,M.normalized,M.colorSpace,M.isVideoTexture);Ye(K,M);let J,pe=M.mipmaps,be=M.isVideoTexture!==!0,Me=ge.__version===void 0||Z===!0,Fe=de.dataReady,tt=S(M,he);if(M.isDepthTexture)oe=y(M.format===Bi,M.type),Me&&(be?t.texStorage2D(i.TEXTURE_2D,1,oe,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,oe,he.width,he.height,0,xe,U,null));else if(M.isDataTexture)if(pe.length>0){be&&Me&&t.texStorage2D(i.TEXTURE_2D,tt,oe,pe[0].width,pe[0].height);for(let ye=0,ze=pe.length;ye<ze;ye++)J=pe[ye],be?Fe&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,J.width,J.height,xe,U,J.data):t.texImage2D(i.TEXTURE_2D,ye,oe,J.width,J.height,0,xe,U,J.data);M.generateMipmaps=!1}else be?(Me&&t.texStorage2D(i.TEXTURE_2D,tt,oe,he.width,he.height),Fe&&je(M,he,xe,U)):t.texImage2D(i.TEXTURE_2D,0,oe,he.width,he.height,0,xe,U,he.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){be&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,oe,pe[0].width,pe[0].height,he.depth);for(let ye=0,ze=pe.length;ye<ze;ye++)if(J=pe[ye],M.format!==wn)if(xe!==null)if(be){if(Fe)if(M.layerUpdates.size>0){let Qe=bu(J.width,J.height,M.format,M.type);for(let Te of M.layerUpdates){let gt=J.data.subarray(Te*Qe/J.data.BYTES_PER_ELEMENT,(Te+1)*Qe/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,Te,J.width,J.height,1,xe,gt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,J.width,J.height,he.depth,xe,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,oe,J.width,J.height,he.depth,0,J.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,J.width,J.height,he.depth,xe,U,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,oe,J.width,J.height,he.depth,0,xe,U,J.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{be&&Me&&t.texStorage2D(i.TEXTURE_2D,tt,oe,pe[0].width,pe[0].height);for(let ye=0,ze=pe.length;ye<ze;ye++)J=pe[ye],M.format!==wn?xe!==null?be?Fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,J.width,J.height,xe,J.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,oe,J.width,J.height,0,J.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Fe&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,J.width,J.height,xe,U,J.data):t.texImage2D(i.TEXTURE_2D,ye,oe,J.width,J.height,0,xe,U,J.data)}else if(M.isDataArrayTexture)if(be){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,oe,he.width,he.height,he.depth),Fe)if(M.layerUpdates.size>0){let ye=bu(he.width,he.height,M.format,M.type);for(let ze of M.layerUpdates){let Qe=he.data.subarray(ze*ye/he.data.BYTES_PER_ELEMENT,(ze+1)*ye/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ze,he.width,he.height,1,xe,U,Qe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,xe,U,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,oe,he.width,he.height,he.depth,0,xe,U,he.data);else if(M.isData3DTexture)be?(Me&&t.texStorage3D(i.TEXTURE_3D,tt,oe,he.width,he.height,he.depth),Fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,xe,U,he.data)):t.texImage3D(i.TEXTURE_3D,0,oe,he.width,he.height,he.depth,0,xe,U,he.data);else if(M.isFramebufferTexture){if(Me)if(be)t.texStorage2D(i.TEXTURE_2D,tt,oe,he.width,he.height);else{let ye=he.width,ze=he.height;for(let Qe=0;Qe<tt;Qe++)t.texImage2D(i.TEXTURE_2D,Qe,oe,ye,ze,0,xe,U,null),ye>>=1,ze>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let ye=i.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),he.parentNode!==ye){ye.appendChild(he),u.add(M),ye.onpaint=ze=>{let Qe=ze.changedElements;for(let Te of u)Qe.includes(Te.image)&&(Te.needsUpdate=!0)},ye.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,he);else{let Qe=i.RGBA,Te=i.RGBA,gt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Qe,Te,gt,he)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pe.length>0){if(be&&Me){let ye=j(pe[0]);t.texStorage2D(i.TEXTURE_2D,tt,oe,ye.width,ye.height)}for(let ye=0,ze=pe.length;ye<ze;ye++)J=pe[ye],be?Fe&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,xe,U,J):t.texImage2D(i.TEXTURE_2D,ye,oe,xe,U,J);M.generateMipmaps=!1}else if(be){if(Me){let ye=j(he);t.texStorage2D(i.TEXTURE_2D,tt,oe,ye.width,ye.height)}Fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,U,he)}else t.texImage2D(i.TEXTURE_2D,0,oe,xe,U,he);b(M)&&M.mipmapsAutoUpdate===!0&&_(K),ge.__version=de.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function mt(w,M,F){if(M.image.length!==6)return;let K=We(w,M),Z=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+F);let de=n.get(Z);if(Z.version!==de.__version||K===!0){t.activeTexture(i.TEXTURE0+F);let ge=at.getPrimaries(at.workingColorSpace),ae=M.colorSpace===zi?null:at.getPrimaries(M.colorSpace),he=M.colorSpace===zi||ge===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let xe=M.isCompressedTexture||M.image[0].isCompressedTexture,U=M.image[0]&&M.image[0].isDataTexture,oe=[];for(let Te=0;Te<6;Te++)!xe&&!U?oe[Te]=v(M.image[Te],!0,s.maxCubemapSize):oe[Te]=U?M.image[Te].image:M.image[Te],oe[Te]=Q(M,oe[Te]);let J=oe[0],pe=r.convert(M.format,M.colorSpace),be=r.convert(M.type),Me=T(M.internalFormat,pe,be,M.normalized,M.colorSpace),Fe=M.isVideoTexture!==!0,tt=de.__version===void 0||K===!0,ye=Z.dataReady,ze=S(M,J);Ye(i.TEXTURE_CUBE_MAP,M);let Qe;if(M.isDepthTexture){if(Me=y(M.format===Bi,M.type),tt)if(Fe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,J.width,J.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Me,J.width,J.height,0,pe,be,null)}else if(xe){Fe&&tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,Me,J.width,J.height);for(let Te=0;Te<6;Te++){Qe=oe[Te].mipmaps;for(let gt=0;gt<Qe.length;gt++){let jt=Qe[gt];M.format!==wn?pe!==null?Fe?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,gt,0,0,jt.width,jt.height,pe,jt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,gt,Me,jt.width,jt.height,0,jt.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,gt,0,0,jt.width,jt.height,pe,be,jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,gt,Me,jt.width,jt.height,0,pe,be,jt.data)}}}else{if(Qe=M.mipmaps,Fe&&tt){Qe.length>0&&ze++;let Te=j(oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,Me,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(U){Fe?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,oe[Te].width,oe[Te].height,pe,be,oe[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Me,oe[Te].width,oe[Te].height,0,pe,be,oe[Te].data);for(let gt=0;gt<Qe.length;gt++){let Ki=Qe[gt].image[Te].image;Fe?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,gt+1,0,0,Ki.width,Ki.height,pe,be,Ki.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,gt+1,Me,Ki.width,Ki.height,0,pe,be,Ki.data)}}else{Fe?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,pe,be,oe[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Me,pe,be,oe[Te]);for(let gt=0;gt<Qe.length;gt++){let jt=Qe[gt];Fe?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,gt+1,0,0,pe,be,jt.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,gt+1,Me,pe,be,jt.image[Te])}}}b(M)&&M.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),de.__version=Z.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function Be(w,M,F,K,Z,de){let ge=r.convert(F.format,F.colorSpace),ae=r.convert(F.type),he=T(F.internalFormat,ge,ae,F.normalized,F.colorSpace),xe=n.get(M),U=n.get(F);if(U.__renderTarget=M,!xe.__hasExternalTextures){let oe=Math.max(1,M.width>>de),J=Math.max(1,M.height>>de);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,de,he,oe,J,M.depth,0,ge,ae,null):t.texImage2D(Z,de,he,oe,J,0,ge,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),O(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,Z,U.__webglTexture,0,V(M)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,Z,U.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(w,M,F){if(i.bindRenderbuffer(i.RENDERBUFFER,w),M.depthBuffer){let K=M.depthTexture,Z=K&&K.isDepthTexture?K.type:null,de=y(M.stencilBuffer,Z),ge=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;O(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,V(M),de,M.width,M.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,V(M),de,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,de,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,w)}else{let K=M.textures;for(let Z=0;Z<K.length;Z++){let de=K[Z],ge=r.convert(de.format,de.colorSpace),ae=r.convert(de.type),he=T(de.internalFormat,ge,ae,de.normalized,de.colorSpace);O(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,V(M),he,M.width,M.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,V(M),he,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,he,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(w,M,F){let K=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(M.depthTexture);Z.__renderTarget=M;let de=K?M.depthTexture.image[0]:M.depthTexture.image;(!Z.__webglTexture||de.width!==M.width||de.height!==M.height)&&(de.width=M.width,de.height=M.height,M.depthTexture.needsUpdate=!0),K?se(M.depthTexture,0):me(M.depthTexture,0);let ge=Z.__webglTexture,ae=V(M),he=K?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,xe=M.depthTexture.format===Bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Pi)O(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,he,ge,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,xe,he,ge,0);else if(M.depthTexture.format===Bi)O(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,he,ge,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,xe,he,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(w){let M=n.get(w),F=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){let K=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),K){let Z=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,K.removeEventListener("dispose",Z)};K.addEventListener("dispose",Z),M.__depthDisposeCallback=Z}M.__boundDepthTexture=K}if(w.depthTexture&&!M.__autoAllocateDepthBuffer)if(F)for(let K=0;K<6;K++)At(M.__webglFramebuffer[K],w,K);else w.texture.mipmaps.length>0?At(M.__webglFramebuffer[0],w,0):At(M.__webglFramebuffer,w,0);else if(F){M.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[K]),M.__webglDepthbuffer[K]===void 0)M.__webglDepthbuffer[K]=i.createRenderbuffer(),wt(M.__webglDepthbuffer[K],w,!1);else{let Z=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=M.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,de)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),wt(M.__webglDepthbuffer,w,!1);else{let Z=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(w,M,F){let K=n.get(w);M!==void 0&&Be(K.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&$t(w)}function zt(w){let M=w.texture,F=n.get(w),K=n.get(M);w.addEventListener("dispose",P),R(w);let Z=w.textures,de=w.isWebGLCubeRenderTarget===!0,ge=Z.length>1;if(ge||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=M.version,a.memory.textures++),de){F.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(M.mipmaps.length>0){F.__webglFramebuffer[ae]=[];for(let he=0;he<M.mipmaps.length;he++)F.__webglFramebuffer[ae][he]=i.createFramebuffer()}else F.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(M.mipmaps.length>0){F.__webglFramebuffer=[];for(let ae=0;ae<M.mipmaps.length;ae++)F.__webglFramebuffer[ae]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(ge)for(let ae=0,he=Z.length;ae<he;ae++){let xe=n.get(Z[ae]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&O(w)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ae=0;ae<Z.length;ae++){let he=Z[ae];F.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[ae]);let xe=r.convert(he.format,he.colorSpace),U=r.convert(he.type),oe=T(he.internalFormat,xe,U,he.normalized,he.colorSpace,w.isXRRenderTarget===!0),J=V(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,oe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,F.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),wt(F.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,M);for(let ae=0;ae<6;ae++)if(M.mipmaps.length>0)for(let he=0;he<M.mipmaps.length;he++)Be(F.__webglFramebuffer[ae][he],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,he);else Be(F.__webglFramebuffer[ae],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);b(M)?_(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let ae=0,he=Z.length;ae<he;ae++){let xe=Z[ae],U=n.get(xe),oe=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(oe=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,U.__webglTexture),Ye(oe,xe),Be(F.__webglFramebuffer,w,xe,i.COLOR_ATTACHMENT0+ae,oe,0),b(xe)&&_(oe)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ae=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,K.__webglTexture),Ye(ae,M),M.mipmaps.length>0)for(let he=0;he<M.mipmaps.length;he++)Be(F.__webglFramebuffer[he],w,M,i.COLOR_ATTACHMENT0,ae,he);else Be(F.__webglFramebuffer,w,M,i.COLOR_ATTACHMENT0,ae,0);b(M)?_(ae):M.mipmaps.length>0&&i.texParameteri(ae,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&$t(w)}function X(w){let M=w.textures;for(let F=0,K=M.length;F<K;F++){let Z=M[F];if(b(Z)&&Z.mipmapsAutoUpdate===!0){let de=E(w),ge=n.get(Z).__webglTexture;t.bindTexture(de,ge),_(de),t.unbindTexture()}}}let Jt=[];function xt(w){if(w.samples>0){if(O(w)===!1){let M=w.textures,F=w.width,K=w.height,Z=i.COLOR_BUFFER_BIT,de=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(w),ae=M.length>1;if(ae)for(let xe=0;xe<M.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let xe=0;xe<M.length;xe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[xe]);let U=n.get(M[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,F,K,0,0,F,K,Z,i.NEAREST),l===!0&&(Jt.length=0,Jt.push(i.COLOR_ATTACHMENT0+xe),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Jt.push(de),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Jt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let xe=0;xe<M.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,ge.__webglColorRenderbuffer[xe]);let U=n.get(M[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,U,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let M=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function V(w){return Math.min(s.maxSamples,w.samples)}function O(w){let M=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ie(w){let M=a.render.frame;h.get(w)!==M&&(h.set(w,M),w.update())}function Q(w,M){let F=w.colorSpace,K=w.format,Z=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==ca&&F!==zi&&(at.getTransfer(F)===pt?(K!==wn||Z!==hn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",F)),M}function j(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=fe,this.resetTextureUnits=N,this.getTextureUnits=z,this.setTextureUnits=ne,this.setTexture2D=me,this.setTexture2DArray=G,this.setTexture3D=re,this.setTextureCube=se,this.rebindTextures=Kt,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=O,this.dispose=B}function Yy(i,e){function t(n,s=zi){let r,a=at.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===Hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cu)return i.BYTE;if(n===hu)return i.SHORT;if(n===Rr)return i.UNSIGNED_SHORT;if(n===zl)return i.INT;if(n===Bn)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===Ct)return i.HALF_FLOAT;if(n===du)return i.ALPHA;if(n===pu)return i.RGB;if(n===wn)return i.RGBA;if(n===Pi)return i.DEPTH_COMPONENT;if(n===Bi)return i.DEPTH_STENCIL;if(n===ki)return i.RED;if(n===Vl)return i.RED_INTEGER;if(n===gi)return i.RG;if(n===Wl)return i.RG_INTEGER;if(n===ql)return i.RGBA_INTEGER;if(n===Ua||n===Fa||n===Oa||n===Ba)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xl||n===Yl||n===Zl||n===$l)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kl||n===Jl||n===jl||n===Ql||n===ec||n===ka||n===tc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kl||n===Jl)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ql)return r.COMPRESSED_R11_EAC;if(n===ec)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ka)return r.COMPRESSED_RG11_EAC;if(n===tc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ic)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ac)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gc||n===xc||n===vc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===gc)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_c||n===yc||n===za||n===bc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_c)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Zy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$y=`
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

}`,Pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ma(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new et({vertexShader:Zy,fragmentShader:$y,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new Ra(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Iu=class extends hi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,g=typeof XRWebGLBinding<"u",p=new Pu,x={},v=t.getContextAttributes(),b=null,_=null,E=[],T=[],y=new Ue,S=null,R=null,C=new tn;C.viewport=new lt;let L=new tn;L.viewport=new lt;let P=[C,L],H=new Ul,D=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let me=E[$];return me===void 0&&(me=new mr,E[$]=me),me.getTargetRaySpace()},this.getControllerGrip=function($){let me=E[$];return me===void 0&&(me=new mr,E[$]=me),me.getGripSpace()},this.getHand=function($){let me=E[$];return me===void 0&&(me=new mr,E[$]=me),me.getHandSpace()};function q($){let me=T.indexOf($.inputSource);if(me===-1)return;let G=E[me];G!==void 0&&(G.update($.inputSource,$.frame,c||a),G.dispatchEvent({type:$.type,data:$.inputSource}))}function Y(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",ue);for(let $=0;$<E.length;$++){let me=T[$];me!==null&&(T[$]=null,E[$].disconnect(me))}D=null,B=null,p.reset();for(let $ in x)delete x[$];if(e.setRenderTarget(b),d=null,f=null,u=null,s=null,_=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),R!==null){let $=R.camera;$.fov=R.fov,$.zoom=R.zoom,$.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",ue),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let G=null,re=null,se=null;v.depth&&(se=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,G=v.stencil?Bi:Pi,re=v.stencil?Ls:Bn);let _e={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(_e),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Tt(f.textureWidth,f.textureHeight,{format:wn,type:hn,depthTexture:new ti(f.textureWidth,f.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let G={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,G),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Tt(d.framebufferWidth,d.framebufferHeight,{format:wn,type:hn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),fe.setContext(s),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ue($){for(let me=0;me<$.removed.length;me++){let G=$.removed[me],re=T.indexOf(G);re>=0&&(T[re]=null,E[re].disconnect(G))}for(let me=0;me<$.added.length;me++){let G=$.added[me],re=T.indexOf(G);if(re===-1){for(let _e=0;_e<E.length;_e++)if(_e>=T.length){T.push(G),re=_e;break}else if(T[_e]===null){T[_e]=G,re=_e;break}if(re===-1)break}let se=E[re];se&&se.connect(G)}}function I($,me){me===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(me.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let me=$.near,G=$.far;p.texture!==null&&(p.depthNear>0&&(me=p.depthNear),p.depthFar>0&&(G=p.depthFar)),H.near=L.near=C.near=me,H.far=L.far=C.far=G,(D!==H.near||B!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),D=H.near,B=H.far),H.layers.mask=$.layers.mask|6,C.layers.mask=H.layers.mask&-5,L.layers.mask=H.layers.mask&-3;let re=$.parent,se=H.cameras;I(H,re);for(let _e=0;_e<se.length;_e++)I(se[_e],re);H.projectionMatrix.copy(C.projectionMatrix),H.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&$.isPerspectiveCamera&&(R={camera:$,fov:$.fov,zoom:$.zoom}),N($,H,re)};function N($,me,G){G===null?$.matrix.copy(me.matrixWorld):($.matrix.copy(G.matrixWorld),$.matrix.invert(),$.matrix.multiply(me.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(me.projectionMatrix),$.projectionMatrixInverse.copy(me.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=fl*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(H)},this.getCameraTexture=function($){return x[$]};let z=null;function ne($,me){if(h=me.getViewerPose(c||a),m=me,h!==null){let G=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let re=!1;G.length!==H.cameras.length&&(H.cameras.length=0,re=!0);for(let Se=0;Se<G.length;Se++){let Ye=G[Se],We=null;if(d!==null)We=d.getViewport(Ye);else{let je=u.getViewSubImage(f,Ye);We=je.viewport,Se===0&&(e.setRenderTargetTextures(_,je.colorTexture,je.depthStencilTexture),e.setRenderTarget(_))}let Ge=P[Se];Ge===void 0&&(Ge=new tn,Ge.layers.enable(Se),Ge.viewport=new lt,P[Se]=Ge),Ge.matrix.fromArray(Ye.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(Ye.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(We.x,We.y,We.width,We.height),Se===0&&(H.matrix.copy(Ge.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),re===!0&&H.cameras.push(Ge)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let Se=u.getDepthInformation(G[0]);Se&&Se.isValid&&Se.texture&&p.init(Se,s.renderState)}if(se&&se.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let Se=0;Se<G.length;Se++){let Ye=G[Se].camera;if(Ye){let We=x[Ye];We||(We=new Ma,x[Ye]=We);let Ge=u.getCameraImage(Ye);We.sourceTexture=Ge}}}}for(let G=0;G<E.length;G++){let re=T[G],se=E[G];re!==null&&se!==void 0&&se.update(re,me,c||a)}z&&z($,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),m=null}let fe=new qp;fe.setAnimationLoop(ne),this.setAnimationLoop=function($){z=$},this.dispose=function(){}}},Ky=new Oe,tm=new Ve;tm.set(-1,0,0,0,1,0,0,0,1);function Jy(i,e){function t(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function n(p,x){x.color.getRGB(p.fogColor.value,vu(i)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function s(p,x,v,b,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(p,x):x.isMeshLambertMaterial?(r(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(p,x),u(p,x)):x.isMeshPhongMaterial?(r(p,x),h(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(p,x),f(p,x),x.isMeshPhysicalMaterial&&d(p,x,_)):x.isMeshMatcapMaterial?(r(p,x),m(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),g(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(a(p,x),x.isLineDashedMaterial&&o(p,x)):x.isPointsMaterial?l(p,x,v,b):x.isSpriteMaterial?c(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,t(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===Sn&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,t(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===Sn&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,t(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,t(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let v=e.get(x),b=v.envMap,_=v.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(Ky.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(tm),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,p.aoMapTransform))}function a(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform))}function o(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function l(p,x,v,b){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*v,p.scale.value=b*.5,x.map&&(p.map.value=x.map,t(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function c(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function h(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function u(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function f(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function d(p,x,v){p.ior.value=x.ior,x.diffuseRoughness>0&&(p.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Sn&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.retroreflectivity>0&&(p.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,x){x.matcap&&(p.matcap.value=x.matcap)}function g(p,x){let v=e.get(x).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jy(i,e,t,n){let s={},r={};function a(v,b){let _=b.program;n.uniformBlockBinding(v,_,s[v.id])}function o(v,b){let _=s[v.id];_===void 0&&(m(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",p));let E=b.program;n.updateUBOMapping(v,E);let T=e.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let b=i.createBuffer(),_=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,_,E),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],_=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,y=_.length;T<y;T++){let S=_[T];if(Array.isArray(S))for(let R=0,C=S.length;R<C;R++)h(S[R],T,R,E);else h(S,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,b,_,E){if(f(v,b,_,E)===!0){let T=v.__offset,y=v.value;if(Array.isArray(y)){let S=0;for(let R=0;R<y.length;R++){let C=y[R],L=g(C,!0);u(C,v.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function u(v,b,_){typeof v=="number"||typeof v=="boolean"?b[_]=v:v.isMatrix3?(b[_]=v.elements[0],b[_+1]=v.elements[1],b[_+2]=v.elements[2],b[_+3]=0,b[_+4]=v.elements[3],b[_+5]=v.elements[4],b[_+6]=v.elements[5],b[_+7]=0,b[_+8]=v.elements[6],b[_+9]=v.elements[7],b[_+10]=v.elements[8],b[_+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-_),_):v.toArray(b,_)}function f(v,b,_,E){let T=v.value,y=b+"_"+_;if(Array.isArray(T)){E[y]===void 0&&(E[y]=[]);let S=E[y],R=!1;for(let C=0;C<T.length;C++)d(T[C],S,C)===!0&&(R=!0);return R}return d(T,E,y)}function d(v,b,_){if(b[_]===void 0)return typeof v=="number"||typeof v=="boolean"?b[_]=v:ArrayBuffer.isView(v)?b[_]=v.slice():b[_]=v.clone(),!0;{let E=b[_];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return b[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function m(v){let b=v.uniforms,_=0,E=16;for(let y=0,S=b.length;y<S;y++){let R=Array.isArray(b[y])?b[y]:[b[y]];for(let C=0,L=R.length;C<L;C++){let P=R[C],H=Array.isArray(P.value)?P.value:[P.value],D=Array.isArray(b[y])||Array.isArray(P.value),B=_;for(let Y=0,ue=H.length;Y<ue;Y++){let I=H[Y],N=g(I,D),z=_%E,ne=z%N.boundary,fe=z+ne;_+=ne,fe!==0&&E-fe<N.storage&&(_+=E-fe),Y===0&&(B=_),_+=N.storage}let q=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new q((_-B)/Float32Array.BYTES_PER_ELEMENT),P.__offset=B}}let T=_%E;return T>0&&(_+=E-T),v.__size=_,v.__cache={},this}function g(v,b){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(v){let b=v.target;b.removeEventListener("dispose",p),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function x(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:x}}var Qy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function eb(){return xi===null&&(xi=new qt(Qy,16,16,gi,Ct),xi.name="DFG_LUT",xi.minFilter=_t,xi.magFilter=_t,xi.wrapS=ci,xi.wrapT=ci,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var Ya=class{constructor(e={}){let{canvas:t=hp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=hn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=d,p=new Set([ql,Wl,Vl]),x=new Set([hn,Bn,Rr,Ls,Hl,Gl]),v=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},E=null,T=null,y=[],S=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,P=null,H=null,D=null,B=null;this._outputColorSpace=Ln;let q=0,Y=0,ue=null,I=-1,N=null,z=new lt,ne=new lt,fe=null,$=new ve(0),me=0,G=t.width,re=t.height,se=1,_e=null,Ce=null,Se=new lt(0,0,G,re),Ye=new lt(0,0,G,re),We=!1,Ge=new di,je=new gl,ct=!1,mt=!1,Be=new Oe,wt=new k,At=new lt,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kt=!1;function zt(){return ue===null?se:1}let X=n;function Jt(A,W){return t.getContext(A,W)}let xt,V,O,ie,Q,j,w,M,F,K,Z,de,ge,ae,he,xe,U,oe,J,pe,be,Me,Fe;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Te,!1),X===null){let W="webgl2";if(X=Jt(W,A),X===null)throw Jt(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(A){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Ze("WebGLRenderer: "+A.message),A}function tt(){xt=new u_(X),xt.init(),be=new Yy(X,xt),V=new e_(X,xt,e,be),O=new qy(X,xt),V.reversedDepthBuffer&&f&&O.buffers.depth.setReversed(!0),H=X.createFramebuffer(),D=X.createFramebuffer(),B=X.createFramebuffer(),ie=new p_(X),Q=new Iy,j=new Xy(X,xt,O,Q,V,be,ie),w=new h_(C),M=new gx(X),Me=new jv(X,M),F=new f_(X,M,ie,Me),K=new g_(X,F,M,Me,ie),oe=new m_(X,V,j),he=new t_(Q),Z=new Py(C,w,xt,V,Me,he),de=new Jy(C,Q),ge=new Ly,ae=new ky(xt),U=new Jv(C,w,O,K,m,l),xe=new Wy(C,K,V),Fe=new jy(X,ie,V,O),J=new Qv(X,xt,ie),pe=new d_(X,xt,ie),ie.programs=Z.programs,C.capabilities=V,C.extensions=xt,C.properties=Q,C.renderLists=ge,C.shadowMap=xe,C.state=O,C.info=ie}g!==hn&&(R=new v_(g,t.width,t.height,o,s,r));let ye=new Iu(C,X);this.xr=ye,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let A=xt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=xt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(A){A!==void 0&&(se=A,this.setSize(G,re,!1))},this.getSize=function(A){return A.set(G,re)},this.setSize=function(A,W,le=!0){if(ye.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}G=A,re=W,t.width=Math.floor(A*se),t.height=Math.floor(W*se),le===!0&&(t.style.width=A+"px",t.style.height=W+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(G*se,re*se).floor()},this.setDrawingBufferSize=function(A,W,le){G=A,re=W,se=le,t.width=Math.floor(A*le),t.height=Math.floor(W*le),this.setViewport(0,0,A,W)},this.setEffects=function(A){if(g===hn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let W=0;W<A.length;W++)if(A[W].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(z)},this.getViewport=function(A){return A.copy(Se)},this.setViewport=function(A,W,le,ee){A.isVector4?Se.set(A.x,A.y,A.z,A.w):Se.set(A,W,le,ee),O.viewport(z.copy(Se).multiplyScalar(zt()).round())},this.getScissor=function(A){return A.copy(Ye)},this.setScissor=function(A,W,le,ee){A.isVector4?Ye.set(A.x,A.y,A.z,A.w):Ye.set(A,W,le,ee),O.scissor(ne.copy(Ye).multiplyScalar(zt()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(A){O.setScissorTest(We=A)},this.setOpaqueSort=function(A){_e=A},this.setTransparentSort=function(A){Ce=A},this.getClearColor=function(A){return A.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,le=!0){let ee=0;if(A){let te=!1;if(ue!==null){let Ee=ue.texture.format;te=p.has(Ee)}if(te){let Ee=ue.texture.type,Pe=x.has(Ee),we=U.getClearColor(),Re=U.getClearAlpha(),Ne=we.r,Ke=we.g,st=we.b;Pe?(v[0]=Ne,v[1]=Ke,v[2]=st,v[3]=Re,X.clearBufferuiv(X.COLOR,0,v)):(b[0]=Ne,b[1]=Ke,b[2]=st,b[3]=Re,X.clearBufferiv(X.COLOR,0,b))}else ee|=X.COLOR_BUFFER_BIT}W&&(ee|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(ee|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&X.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),P=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),U.dispose(),ge.dispose(),ae.dispose(),j.dispose(),Q.dispose(),w.dispose(),K.dispose(),F.dispose(),Me.dispose(),Fe.dispose(),Z.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",kf),ye.removeEventListener("sessionend",zf),Ss.stop()};function ze(A){A.preventDefault(),fa("WebGLRenderer: Context Lost."),L=!0}function Qe(){fa("WebGLRenderer: Context Restored."),L=!1;let A=ie.autoReset,W=xe.enabled,le=xe.autoUpdate,ee=xe.needsUpdate,te=xe.type;tt(),ie.autoReset=A,xe.enabled=W,xe.autoUpdate=le,xe.needsUpdate=ee,xe.type=te}function Te(A){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function gt(A){let W=A.target;W.removeEventListener("dispose",gt),jt(W)}function jt(A){Ki(A),Q.remove(A)}function Ki(A){let W=Q.get(A).programs;W!==void 0&&(W.forEach(function(le){Z.releaseProgram(le)}),A.isShaderMaterial&&Z.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,le,ee,te,Ee){W===null&&(W=$t);let Pe=te.isMesh&&te.matrixWorld.determinantAffine()<0,we=ig(A,W,le,ee,te);O.setMaterial(ee,Pe);let Re=le.index,Ne=1;if(ee.wireframe===!0){if(Re=F.getWireframeAttribute(le),Re===void 0)return;Ne=2}let Ke=le.drawRange,st=le.attributes.position,Ie=Ke.start*Ne,rt=(Ke.start+Ke.count)*Ne;Ee!==null&&(Ie=Math.max(Ie,Ee.start*Ne),rt=Math.min(rt,(Ee.start+Ee.count)*Ne)),Re!==null?(Ie=Math.max(Ie,0),rt=Math.min(rt,Re.count)):st!=null&&(Ie=Math.max(Ie,0),rt=Math.min(rt,st.count));let Ht=rt-Ie;if(Ht<0||Ht===1/0)return;Me.setup(te,ee,we,le,Re);let Et,St=J;if(Re!==null&&(Et=M.get(Re),St=pe,St.setIndex(Et)),te.isMesh)ee.wireframe===!0?(O.setLineWidth(ee.wireframeLinewidth*zt()),St.setMode(X.LINES)):St.setMode(X.TRIANGLES);else if(te.isLine){let fn=ee.linewidth;fn===void 0&&(fn=1),O.setLineWidth(fn*zt()),te.isLineSegments?St.setMode(X.LINES):te.isLineLoop?St.setMode(X.LINE_LOOP):St.setMode(X.LINE_STRIP)}else te.isPoints?St.setMode(X.POINTS):te.isSprite&&St.setMode(X.TRIANGLES);if(te.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))St.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let fn=te._multiDrawStarts,De=te._multiDrawCounts,_n=te._multiDrawCount,dt=Re?M.get(Re).bytesPerElement:1,ws=Q.get(ee).currentProgram.getUniforms();for(let dn=0;dn<_n;dn++)ws.setValue(X,"_gl_DrawID",dn),St.render(fn[dn]/dt,De[dn])}else if(te.isInstancedMesh)St.renderInstances(Ie,Ht,te.count);else if(le.isInstancedBufferGeometry){let fn=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,De=Math.min(le.instanceCount,fn);St.renderInstances(Ie,Ht,De)}else St.render(Ie,Ht)};function Bf(A,W,le,ee){P!==null&&A.isNodeMaterial&&P.setObject(ee,A),ct===!0&&he.setState(A,le,!1),A.transparent===!0&&A.side===bt&&A.forceSinglePass===!1?(A.side=Sn,A.needsUpdate=!0,Jr(A,W,ee),A.side=hs,A.needsUpdate=!0,Jr(A,W,ee),A.side=bt):Jr(A,W,ee)}this.compile=function(A,W,le=null){le===null&&(le=A),P!==null&&P.renderStart(A,W,le),T=ae.get(le),T.init(W),S.push(T),le.traverseVisible(function(te){te.isLight&&te.layers.test(W.layers)&&(T.pushLight(te),te.castShadow&&T.pushShadow(te))}),A!==le&&A.traverseVisible(function(te){te.isLight&&te.layers.test(W.layers)&&(T.pushLight(te),te.castShadow&&T.pushShadow(te))}),T.setupLights(),P!==null&&P.updateLights(T.state.lightsArray),mt=this.localClippingEnabled,ct=he.init(this.clippingPlanes,mt),ct===!0&&he.setGlobalState(this.clippingPlanes,W),P!==null&&xe.render(T.state.shadowsArray,le,W);let ee=new Set;return A.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Ee=te.material;if(Ee)if(Array.isArray(Ee))for(let Pe=0;Pe<Ee.length;Pe++){let we=Ee[Pe];Bf(we,le,W,te),ee.add(we)}else Bf(Ee,le,W,te),ee.add(Ee)}),T=S.pop(),P!==null&&P.renderEnd(),ee},this.compileAsync=function(A,W,le=null){let ee=this.compile(A,W,le);return new Promise(te=>{function Ee(){if(ee.forEach(function(Pe){let Re=Q.get(Pe).currentProgram;(Re===void 0||Re.isReady())&&ee.delete(Pe)}),ee.size===0){te(A);return}setTimeout(Ee,10)}xt.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let dh=null;function tg(A){dh&&dh(A)}function kf(){Ss.stop()}function zf(){Ss.start()}let Ss=new qp;Ss.setAnimationLoop(tg),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(A){dh=A,ye.setAnimationLoop(A),A===null?Ss.stop():Ss.start()},ye.addEventListener("sessionstart",kf),ye.addEventListener("sessionend",zf),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;P!==null&&P.renderStart(A,W);let le=ye.enabled===!0&&ye.isPresenting===!0,ee=R!==null&&(ue===null||le)&&R.begin(C,ue);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(W),W=ye.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,W,ue),T=ae.get(A,S.length),T.init(W),T.state.textureUnits=j.getTextureUnits(),S.push(T),Be.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?je.setFromArrayCamera(W):Ge.setFromProjectionMatrix(Be,qn,W.reversedDepth),mt=this.localClippingEnabled,ct=he.init(this.clippingPlanes,mt),E=ge.get(A,y.length),E.init(),y.push(E),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){let Pe=C.xr.getDepthSensingMesh();Pe!==null&&ph(Pe,W,-1/0,C.sortObjects)}ph(A,W,0,C.sortObjects),E.finish(),P!==null&&P.updateLights(T.state.lightsArray),C.sortObjects===!0&&E.sort(_e,Ce),Kt=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Kt&&U.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),ct===!0&&he.beginShadows();let te=T.state.shadowsArray;if(xe.render(te,A,W),ct===!0&&he.endShadows(),(ee&&R.hasRenderPass())===!1){let Pe=E.opaque,we=E.transmissive;if(T.setupLights(),W.isArrayCamera){let Re=W.cameras;if(we.length>0)for(let Ne=0,Ke=Re.length;Ne<Ke;Ne++){let st=Re[Ne];Gf(Pe,we,A,st)}Kt&&U.render(A);for(let Ne=0,Ke=Re.length;Ne<Ke;Ne++){let st=Re[Ne];Hf(E,A,st,st.viewport)}}else we.length>0&&Gf(Pe,we,A,W),Kt&&U.render(A),Hf(E,A,W)}ue!==null&&Y===0&&(j.updateMultisampleRenderTarget(ue),j.updateRenderTargetMipmap(ue)),ee&&R.end(C),A.isScene===!0&&A.onAfterRender(C,A,W),Me.resetDefaultState(),I=-1,N=null,S.pop(),S.length>0?(T=S[S.length-1],j.setTextureUnits(T.state.textureUnits),ct===!0&&he.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,P!==null&&P.renderEnd()};function ph(A,W,le,ee){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)le=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){let Pe=W.isArrayCamera?je:Ge;if(!A.frustumCulled||A.intersectsFrustum(Pe)){ee&&At.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Be);let we=K.update(A),Re=A.material;Re.visible&&E.push(A,we,Re,le,At.z,null,W)}}else if(A.isMesh||A.isLine||A.isPoints){let Pe=W.isArrayCamera?je:Ge;if(!A.frustumCulled||A.intersectsFrustum(Pe)){let we=K.update(A),Re=A.material;if(ee&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),At.copy(A.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),At.copy(we.boundingSphere.center)),At.applyMatrix4(A.matrixWorld).applyMatrix4(Be)),Array.isArray(Re)){let Ne=we.groups;for(let Ke=0,st=Ne.length;Ke<st;Ke++){let Ie=Ne[Ke],rt=Re[Ie.materialIndex];rt&&rt.visible&&E.push(A,we,rt,le,At.z,Ie,W)}}else Re.visible&&E.push(A,we,Re,le,At.z,null,W)}}}let Ee=A.children;for(let Pe=0,we=Ee.length;Pe<we;Pe++)ph(Ee[Pe],W,le,ee)}function Hf(A,W,le,ee){let{opaque:te,transmissive:Ee,transparent:Pe}=A;T.setupLightsView(le),ct===!0&&he.setGlobalState(C.clippingPlanes,le),ee&&O.viewport(z.copy(ee)),te.length>0&&Ao(te,W,le),Ee.length>0&&Ao(Ee,W,le),Pe.length>0&&Ao(Pe,W,le),O.buffers.depth.setTest(!0),O.buffers.depth.setMask(!0),O.buffers.color.setMask(!0),O.setPolygonOffset(!1)}function Gf(A,W,le,ee){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ee.id]===void 0){let Ie=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ee.id]=new Tt(1,1,{generateMipmaps:!0,type:Ie?Ct:hn,minFilter:On,samples:Math.max(4,V.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let Ee=T.state.transmissionRenderTarget[ee.id],Pe=ee.viewport||z;Ee.setSize(Pe.z*C.transmissionResolutionScale,Pe.w*C.transmissionResolutionScale);let we=C.getRenderTarget(),Re=C.getActiveCubeFace(),Ne=C.getActiveMipmapLevel();C.setRenderTarget(Ee),C.getClearColor($),me=C.getClearAlpha(),me<1&&C.setClearColor(16777215,.5),C.clear(),Kt&&U.render(le);let Ke=C.toneMapping;C.toneMapping=mi;let st=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),T.setupLightsView(ee),ct===!0&&he.setGlobalState(C.clippingPlanes,ee),Ao(A,le,ee),j.updateMultisampleRenderTarget(Ee),j.updateRenderTargetMipmap(Ee),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let rt=0,Ht=W.length;rt<Ht;rt++){let Et=W[rt],{object:St,geometry:fn,material:De,group:_n}=Et;if(De.side===bt&&St.layers.test(ee.layers)){let dt=De.side;De.side=Sn,De.needsUpdate=!0,Vf(St,le,ee,fn,De,_n),De.side=dt,De.needsUpdate=!0,Ie=!0}}Ie===!0&&(j.updateMultisampleRenderTarget(Ee),j.updateRenderTargetMipmap(Ee))}C.setRenderTarget(we,Re,Ne),C.setClearColor($,me),st!==void 0&&(ee.viewport=st),C.toneMapping=Ke}function Ao(A,W,le){let ee=W.isScene===!0?W.overrideMaterial:null;for(let te=0,Ee=A.length;te<Ee;te++){let Pe=A[te],{object:we,geometry:Re,group:Ne}=Pe,Ke=Pe.material;Ke.allowOverride===!0&&ee!==null&&(Ke=ee),we.layers.test(le.layers)&&Vf(we,W,le,Re,Ke,Ne)}}function Vf(A,W,le,ee,te,Ee){P!==null&&te.isNodeMaterial&&P.setObject(A,te),A.onBeforeRender(C,W,le,ee,te,Ee),A.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),te.onBeforeRender(C,W,le,ee,A,Ee),te.transparent===!0&&te.side===bt&&te.forceSinglePass===!1?(te.side=Sn,te.needsUpdate=!0,C.renderBufferDirect(le,W,ee,te,A,Ee),te.side=hs,te.needsUpdate=!0,C.renderBufferDirect(le,W,ee,te,A,Ee),te.side=bt):C.renderBufferDirect(le,W,ee,te,A,Ee),A.onAfterRender(C,W,le,ee,te,Ee)}function Wf(A){let W=0;for(let le of A)le.texture!==null&&W++;return W}function Jr(A,W,le){W.isScene!==!0&&(W=$t);let ee=Q.get(A),te=T.state.lights,Ee=T.state.shadowsArray,Pe=te.state.version,we=Z.getParameters(A,te.state,Ee,W,le,T.state.lightProbeGridArray),Re=Z.getProgramCacheKey(we),Ne=ee.programs;ee.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?W.environment:null,ee.fog=W.fog;let Ke=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ee.envMap=w.get(A.envMap||ee.environment,Ke),ee.envMapRotation=ee.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,Ne===void 0&&(A.addEventListener("dispose",gt),Ne=new Map,ee.programs=Ne,ee.programVariants=new Map);let st=Ne.get(Re);if(st!==void 0){if(ee.currentProgram===st&&ee.lightsStateVersion===Pe)return Xf(A,we),st}else we.uniforms=Z.getUniforms(A),P!==null&&A.isNodeMaterial&&P.build(A,le,we),A.onBeforeCompile(we,C),st=Z.acquireProgram(we,Re),Ne.set(Re,st),ee.uniforms=we.uniforms;let Ie=ee.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ie.clippingPlanes=he.uniform),Xf(A,we),ee.needsLights=rg(A),ee.lightsStateVersion=Pe,ee.needsLights&&(Ie.ambientLightColor.value=te.state.ambient,Ie.lightProbe.value=te.state.probe,Ie.sunLights.value=te.state.sun,Ie.sunLightShadows.value=te.state.sunShadow,Ie.directionalLights.value=te.state.directional,Ie.directionalLightShadows.value=te.state.directionalShadow,Ie.spotLights.value=te.state.spot,Ie.spotLightShadows.value=te.state.spotShadow,Ie.rectAreaLights.value=te.state.rectArea,Ie.ltc_1.value=te.state.rectAreaLTC1,Ie.ltc_2.value=te.state.rectAreaLTC2,Ie.pointLights.value=te.state.point,Ie.pointLightShadows.value=te.state.pointShadow,Ie.hemisphereLights.value=te.state.hemi,Ie.sunShadowMatrix.value=te.state.sunShadowMatrix,Ie.sunShadowCascade.value=te.state.sunShadowCascade,Ie.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Ie.spotLightMatrix.value=te.state.spotLightMatrix,Ie.spotLightMap.value=te.state.spotLightMap,Ie.pointShadowMatrix.value=te.state.pointShadowMatrix),ee.numLightProbeGrids=Wf(T.state.lightProbeGridArray),ee.currentProgram=st,ee.uniformsList=null,st}function ng(A,W,le,ee,te){let Ee=Q.get(A),Pe=Ee.currentProgram.id+","+ee+","+te,we=Ee.programVariants.get(Pe);return we===void 0?(we=Jr(A,W,le),Ee.programVariants.set(Pe,we)):(Ee.currentProgram=we,Ee.uniformsList=null,Ee.outputColorSpace=ee,Ee.toneMapping=te),we}function qf(A){if(A.uniformsList===null){let W=A.currentProgram.getUniforms();A.uniformsList=Cr.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function Xf(A,W){let le=Q.get(A);le.outputColorSpace=W.outputColorSpace,le.batching=W.batching,le.batchingColor=W.batchingColor,le.instancing=W.instancing,le.instancingColor=W.instancingColor,le.instancingMorph=W.instancingMorph,le.skinning=W.skinning,le.morphTargets=W.morphTargets,le.morphNormals=W.morphNormals,le.morphColors=W.morphColors,le.morphTargetsCount=W.morphTargetsCount,le.numClippingPlanes=W.numClippingPlanes,le.numIntersection=W.numClipIntersection,le.vertexAlphas=W.vertexAlphas,le.vertexTangents=W.vertexTangents,le.toneMapping=W.toneMapping}function ig(A,W,le,ee,te){W.isScene!==!0&&(W=$t),j.resetTextureUnits();let Ee=W.fog,Pe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?W.environment:null,we=ue===null?C.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:at.workingColorSpace,Re=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Ne=w.get(ee.envMap||Pe,Re),Ke=ee.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,st=!!le.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ie=!!le.morphAttributes.position,rt=!!le.morphAttributes.normal,Ht=!!le.morphAttributes.color,Et=mi;ee.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Et=C.toneMapping);let St=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,fn=St!==void 0?St.length:0,De=Q.get(ee),_n=T.state.lights;if(ct===!0&&(mt===!0||A!==N)){let Lt=A===N&&ee.id===I;he.setState(ee,A,Lt)}let dt=!1,ws=!1;ee.version===De.__version?De.needsLights&&De.lightsStateVersion!==_n.state.version||te.isBatchedMesh&&De.batching===!1||!te.isBatchedMesh&&De.batching===!0||te.isBatchedMesh&&De.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&De.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&De.instancing===!1||!te.isInstancedMesh&&De.instancing===!0||te.isSkinnedMesh&&De.skinning===!1||!te.isSkinnedMesh&&De.skinning===!0||te.isInstancedMesh&&De.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&De.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&De.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&De.instancingMorph===!1&&te.morphTexture!==null||De.envMap!==Ne||ee.fog===!0&&De.fog!==Ee||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==he.numPlanes||De.numIntersection!==he.numIntersection)||De.vertexAlphas!==Ke||De.vertexTangents!==st||De.morphTargets!==Ie||De.morphNormals!==rt||De.morphColors!==Ht||De.morphTargetsCount!==fn||De.numLightProbeGrids!==Wf(T.state.lightProbeGridArray)?dt=!0:(De.outputColorSpace!==we||De.toneMapping!==Et)&&(ws=!0):(dt=!0,De.__version=ee.version);let dn=De.currentProgram;(dt===!0||ws===!0)&&(dn=ws===!0?ng(ee,W,te,we,Et):Jr(ee,W,te),P&&ee.isNodeMaterial&&P.onUpdateProgram(ee,dn,De));let Ro=!1,Ji=!1,Es=!1,ht=dn.getUniforms(),ln=De.uniforms;if(O.useProgram(dn.program)&&(Ro=!0,Ji=!0,Es=!0),ee.id!==I&&(I=ee.id,Ji=!0),Ro||N!==A){O.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ht.setValue(X,"projectionMatrix",A.projectionMatrix),ht.setValue(X,"viewMatrix",A.matrixWorldInverse);let Qt=ht.map.cameraPosition;Qt!==void 0&&Qt.setValue(X,wt.setFromMatrixPosition(A.matrixWorld)),V.logarithmicDepthBuffer&&ht.setValue(X,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&ht.setValue(X,"isOrthographic",A.isOrthographicCamera===!0),N!==A&&(N=A,Ji=!0,Es=!0)}if(De.needsLights&&(_n.state.sunShadowMap.length>0&&ht.setValue(X,"sunShadowMap",_n.state.sunShadowMap,j),_n.state.directionalShadowMap.length>0&&ht.setValue(X,"directionalShadowMap",_n.state.directionalShadowMap,j),_n.state.spotShadowMap.length>0&&ht.setValue(X,"spotShadowMap",_n.state.spotShadowMap,j),_n.state.pointShadowMap.length>0&&ht.setValue(X,"pointShadowMap",_n.state.pointShadowMap,j)),te.isSkinnedMesh){ht.setOptional(X,te,"bindMatrix"),ht.setOptional(X,te,"bindMatrixInverse");let Lt=te.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),ht.setValue(X,"boneTexture",Lt.boneTexture,j))}te.isBatchedMesh&&(ht.setOptional(X,te,"batchingTexture"),ht.setValue(X,"batchingTexture",te._matricesTexture,j),ht.setOptional(X,te,"batchingIdTexture"),ht.setValue(X,"batchingIdTexture",te._indirectTexture,j),ht.setOptional(X,te,"batchingColorTexture"),te._colorsTexture!==null&&ht.setValue(X,"batchingColorTexture",te._colorsTexture,j));let $n=le.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&oe.update(te,le,dn),(Ji||De.receiveShadow!==te.receiveShadow)&&(De.receiveShadow=te.receiveShadow,ht.setValue(X,"receiveShadow",te.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&W.environment!==null&&(ln.envMapIntensity.value=W.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=eb()),Ji){if(ht.setValue(X,"toneMappingExposure",C.toneMappingExposure),De.needsLights&&sg(ln,Es),Ee&&ee.fog===!0&&de.refreshFogUniforms(ln,Ee),de.refreshMaterialUniforms(ln,ee,se,re,T.state.transmissionRenderTarget[A.id]),De.needsLights&&De.numLightProbeGrids>0){let Lt=_,Qt=0;for(let Mi of T.state.lightProbeGridArray)Mi.texture!==null&&(Lt.textures[Qt]=Mi.texture,Lt.min[Qt]=Mi.boundingBox.min,Lt.max[Qt]=Mi.boundingBox.max,Lt.resolution[Qt]=Mi.resolution,Qt++);for(let Mi in Lt)Lt[Mi].length=Qt;ln.probesSH.value=Lt.textures,ln.probesMin.value=Lt.min,ln.probesMax.value=Lt.max,ln.probesResolution.value=Lt.resolution}Cr.upload(X,qf(De),ln,j)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Cr.upload(X,qf(De),ln,j),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&ht.setValue(X,"center",te.center),ht.setValue(X,"modelViewMatrix",te.modelViewMatrix),ht.setValue(X,"normalMatrix",te.normalMatrix),ht.setValue(X,"modelMatrix",te.matrixWorld),ee.uniformsGroups!==void 0){let Lt=ee.uniformsGroups;for(let Qt=0,Mi=Lt.length;Qt<Mi;Qt++){let Zf=Lt[Qt];Fe.update(Zf,dn),Fe.bind(Zf,dn)}}return dn}function sg(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.sunLights.needsUpdate=W,A.sunLightShadows.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function rg(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(A,W,le){let ee=Q.get(A);ee.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Q.get(A.texture).__webglTexture=W,Q.get(A.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:le,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){let le=Q.get(A);le.__webglFramebuffer=W,le.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,le=0){ue=A,q=W,Y=le;let ee=null,te=!1,Ee=!1;if(A){let we=Q.get(A);if(we.__useDefaultFramebuffer!==void 0){O.bindFramebuffer(X.FRAMEBUFFER,we.__webglFramebuffer),z.copy(A.viewport),ne.copy(A.scissor),fe=A.scissorTest,O.viewport(z),O.scissor(ne),O.setScissorTest(fe),I=-1;return}else if(we.__webglFramebuffer===void 0)j.setupRenderTarget(A);else if(we.__hasExternalTextures)j.rebindTextures(A,Q.get(A.texture).__webglTexture,Q.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ke=A.depthTexture;if(we.__boundDepthTexture!==Ke){if(Ke!==null&&Q.has(Ke)&&(A.width!==Ke.image.width||A.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(A)}}let Re=A.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(Ee=!0);let Ne=Q.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ne[W])?ee=Ne[W][le]:ee=Ne[W],te=!0):A.samples>0&&j.useMultisampledRTT(A)===!1?ee=Q.get(A).__webglMultisampledFramebuffer:Array.isArray(Ne)?ee=Ne[le]:ee=Ne,z.copy(A.viewport),ne.copy(A.scissor),fe=A.scissorTest}else z.copy(Se).multiplyScalar(se).floor(),ne.copy(Ye).multiplyScalar(se).floor(),fe=We;if(le!==0&&(ee=H),O.bindFramebuffer(X.FRAMEBUFFER,ee)&&O.drawBuffers(A,ee),O.viewport(z),O.scissor(ne),O.setScissorTest(fe),te){let we=Q.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+W,we.__webglTexture,le)}else if(Ee){let we=W;for(let Re=0;Re<A.textures.length;Re++){let Ne=Q.get(A.textures[Re]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Re,Ne.__webglTexture,le,we)}}else if(A!==null&&le!==0){let we=Q.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,we.__webglTexture,le)}I=-1};function Yf(A){let W=Q.get(A);return(W.__readFormat!==A.format||W.__readType!==A.type)&&(W.__readFormat=A.format,W.__readType=A.type,W.__formatReadable=V.textureFormatReadable(A.format),W.__typeReadable=V.textureTypeReadable(A.type)),W}this.readRenderTargetPixels=function(A,W,le,ee,te,Ee,Pe,we=0){if(!(A&&A.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Q.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(Re=Re[Pe],Array.isArray(Re)&&(Re=Re[0])),Re){O.bindFramebuffer(X.FRAMEBUFFER,Re);try{let Ne=A.textures[we],Ke=Ne.format,st=Ne.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+we);let Ie=Yf(Ne);if(Ie.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-ee&&le>=0&&le<=A.height-te&&X.readPixels(W,le,ee,te,be.convert(Ke),be.convert(st),Ee)}finally{let Ne=ue!==null?Q.get(ue).__webglFramebuffer:null;O.bindFramebuffer(X.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(A,W,le,ee,te,Ee,Pe,we=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Q.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(Re=Re[Pe],Array.isArray(Re)&&(Re=Re[0])),Re)if(W>=0&&W<=A.width-ee&&le>=0&&le<=A.height-te){O.bindFramebuffer(X.FRAMEBUFFER,Re);let Ne=A.textures[we],Ke=Ne.format,st=Ne.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+we);let Ie=Yf(Ne);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,rt),X.bufferData(X.PIXEL_PACK_BUFFER,Ee.byteLength,X.STREAM_READ),X.readPixels(W,le,ee,te,be.convert(Ke),be.convert(st),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let Ht=ue!==null?Q.get(ue).__webglFramebuffer:null;O.bindFramebuffer(X.FRAMEBUFFER,Ht);let Et=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await fp(X,Et,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,rt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ee),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(rt),X.deleteSync(Et),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,le=0){let ee=Math.pow(2,-le),te=Math.floor(A.image.width*ee),Ee=Math.floor(A.image.height*ee),Pe=W!==null?W.x:0,we=W!==null?W.y:0;j.setTexture2D(A,0),X.copyTexSubImage2D(X.TEXTURE_2D,le,0,0,Pe,we,te,Ee),O.unbindTexture()},this.copyTextureToTexture=function(A,W,le=null,ee=null,te=0,Ee=0){let Pe,we,Re,Ne,Ke,st,Ie,rt,Ht,Et=A.isCompressedTexture?A.mipmaps[Ee]:A.image;if(le!==null)Pe=le.max.x-le.min.x,we=le.max.y-le.min.y,Re=le.isBox3?le.max.z-le.min.z:1,Ne=le.min.x,Ke=le.min.y,st=le.isBox3?le.min.z:0;else{let ht=Math.pow(2,-te);Pe=Math.floor(Et.width*ht),we=Math.floor(Et.height*ht),A.isDataArrayTexture?Re=Et.depth:A.isData3DTexture?Re=Math.floor(Et.depth*ht):Re=1,Ne=0,Ke=0,st=0}ee!==null?(Ie=ee.x,rt=ee.y,Ht=ee.z):(Ie=0,rt=0,Ht=0);let St=be.convert(W.format),fn=be.convert(W.type),De;W.isData3DTexture?(j.setTexture3D(W,0),De=X.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(j.setTexture2DArray(W,0),De=X.TEXTURE_2D_ARRAY):(j.setTexture2D(W,0),De=X.TEXTURE_2D),O.activeTexture(X.TEXTURE0),O.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,W.flipY),O.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),O.pixelStorei(X.UNPACK_ALIGNMENT,W.unpackAlignment);let _n=O.getParameter(X.UNPACK_ROW_LENGTH),dt=O.getParameter(X.UNPACK_IMAGE_HEIGHT),ws=O.getParameter(X.UNPACK_SKIP_PIXELS),dn=O.getParameter(X.UNPACK_SKIP_ROWS),Ro=O.getParameter(X.UNPACK_SKIP_IMAGES);O.pixelStorei(X.UNPACK_ROW_LENGTH,Et.width),O.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Et.height),O.pixelStorei(X.UNPACK_SKIP_PIXELS,Ne),O.pixelStorei(X.UNPACK_SKIP_ROWS,Ke),O.pixelStorei(X.UNPACK_SKIP_IMAGES,st);let Ji=A.isDataArrayTexture||A.isData3DTexture,Es=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){let ht=Q.get(A),ln=Q.get(W),$n=Q.get(ht.__renderTarget),Lt=Q.get(ln.__renderTarget);O.bindFramebuffer(X.READ_FRAMEBUFFER,$n.__webglFramebuffer),O.bindFramebuffer(X.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Qt=0;Qt<Re;Qt++)Ji&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Q.get(A).__webglTexture,te,st+Qt),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Q.get(W).__webglTexture,Ee,Ht+Qt)),X.blitFramebuffer(Ne,Ke,Ne+Pe,Ke+we,Ie,rt,Ie+Pe,rt+we,X.DEPTH_BUFFER_BIT,X.NEAREST);O.bindFramebuffer(X.READ_FRAMEBUFFER,null),O.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(te!==0||A.isRenderTargetTexture||Q.has(A)){let ht=Q.get(A),ln=Q.get(W);O.bindFramebuffer(X.READ_FRAMEBUFFER,D),O.bindFramebuffer(X.DRAW_FRAMEBUFFER,B);for(let $n=0;$n<Re;$n++)Ji?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ht.__webglTexture,te,st+$n):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ht.__webglTexture,te),Es?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ln.__webglTexture,Ee,Ht+$n):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ln.__webglTexture,Ee),te!==0?X.blitFramebuffer(Ne,Ke,Ne+Pe,Ke+we,Ie,rt,Ie+Pe,rt+we,X.COLOR_BUFFER_BIT,X.NEAREST):Es?X.copyTexSubImage3D(De,Ee,Ie,rt,Ht+$n,Ne,Ke,Pe,we):X.copyTexSubImage2D(De,Ee,Ie,rt,Ne,Ke,Pe,we);O.bindFramebuffer(X.READ_FRAMEBUFFER,null),O.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Es?A.isDataTexture||A.isData3DTexture?X.texSubImage3D(De,Ee,Ie,rt,Ht,Pe,we,Re,St,fn,Et.data):W.isCompressedArrayTexture?X.compressedTexSubImage3D(De,Ee,Ie,rt,Ht,Pe,we,Re,St,Et.data):X.texSubImage3D(De,Ee,Ie,rt,Ht,Pe,we,Re,St,fn,Et):A.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ee,Ie,rt,Pe,we,St,fn,Et.data):A.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ee,Ie,rt,Et.width,Et.height,St,Et.data):X.texSubImage2D(X.TEXTURE_2D,Ee,Ie,rt,Pe,we,St,fn,Et);O.pixelStorei(X.UNPACK_ROW_LENGTH,_n),O.pixelStorei(X.UNPACK_IMAGE_HEIGHT,dt),O.pixelStorei(X.UNPACK_SKIP_PIXELS,ws),O.pixelStorei(X.UNPACK_SKIP_ROWS,dn),O.pixelStorei(X.UNPACK_SKIP_IMAGES,Ro),Ee===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&X.generateMipmap(De),O.unbindTexture()},this.initRenderTarget=function(A){Q.get(A).__webglFramebuffer===void 0&&j.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?j.setTextureCube(A,0):A.isData3DTexture?j.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?j.setTexture2DArray(A,0):j.setTexture2D(A,0),O.unbindTexture()},this.resetState=function(){q=0,Y=0,ue=null,O.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var Ir=[[-140,5],[-62,6],[0,9],[70,6],[142,5]],ja=[[-145,5],[-70,6],[0,9],[72,6]],Os=204,Xn=184,sm=[117,141],rm=[{x:-62,z0:117,z1:144,half:6},{x:70,z0:117,z1:144,half:6}],Rn={x:2,z:0,r:13},_i=(i,e,t,n,s,r)=>({x:i,z:e,d:[t,n],half:s,side:r}),Qa=[_i(-62,-184,0,-1,6,"N"),_i(0,-184,0,-1,9,"N"),_i(70,-184,0,-1,6,"N"),_i(184,-70,1,0,6,"E"),_i(184,0,1,0,9,"E"),_i(184,72,1,0,6,"E"),_i(70,144,0,1,6,"S"),_i(-62,144,0,1,6,"S"),_i(-184,72,-1,0,6,"W"),_i(-184,-70,-1,0,6,"W")].map((i,e)=>({id:e+1,...i})),tb=[[-62,-70],[0,-70],[70,-70],[70,0],[70,72],[0,72],[-62,72],[-62,0]],am=[[-140,-196,0],[142,-196,0],[-196,-145,1],[196,-145,1],[-196,0,1]],om=(i,e,t)=>{let n=[],s=e;for(let[r,a]of i)n.push([s,r-a]),s=r+a;return n.push([s,t]),n},$a=om(Ir,-Os,Os),Ka=[...om(ja,-Os,Os).slice(0,4),[78,116]],Du=[1,1],Lu=[4,3],Nu=(i,e)=>(i===2||i===3)&&(e===2||e===3),ds=[],Ja=[];for(let i=0;i<5;i++)for(let e=0;e<6;e++){if(Nu(e,i)){e===2&&i===2&&ds.push({id:ds.length,block:[2,2],ring:2,rect:[$a[2][0],Ka[2][0],$a[3][1],Ka[3][1]],relay:[20,14]}),Ja[i*6+e]=Nu(e,i)&&!(e===2&&i===2)?Ja[14]:ds.length-1;continue}let[t,n]=$a[e],[s,r]=Ka[i],a=e===0||e===5||i===0||i===4?0:1,o=[e<=2?n-1.7:t+1.7,i<=2?r-1.7:s+1.7];Ja[i*6+e]=ds.length,ds.push({id:ds.length,block:[e,i],ring:a,rect:[t,s,n,r],relay:o})}var nb=ds.findIndex(i=>i.ring===2),nm=(i,e)=>{let t=0;for(;t<e.length&&i>=e[t][0];)t++;return t};function eo(i,e){return Math.abs(i)>Os||e<-Os||e>144?255:Ja[nm(e,ja)*6+nm(i,Ir)]}function lm(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var im=i=>Math.ceil(i/3)*3,Rc=i=>Math.floor(i/3)*3,cm=3.2,to=[],hm=[],Cc=null,ps=null;{let i=lm(909),e=(t,n,s,r,a,o,l="house")=>to.push({id:to.length,x0:t,x1:n,z0:s,z1:r,floors:a,h:a*cm,zone:eo((t+n)/2,(s+r)/2),block:o,kind:l});$a.forEach(([t,n],s)=>Ka.forEach(([r,a],o)=>{let l=im(t+3.5),c=Rc(n-3.5),h=im(r+3.5),u=Rc(a-3.5),f=c-l,d=u-h,m=Nu(s,o),g=[s,o];if(s===Lu[0]&&o===Lu[1]){ps={x0:t,x1:n,z0:r,z1:a,zone:Ja[o*6+s]};return}if(s===Du[0]&&o===Du[1]){e(l,c,h,h+21,6,g,"hospital"),e(l,l+21,h+21,u,4,g,"hospital"),Cc={x:c-14,z:u-13,r:10};return}let p=f>36?2:1,x=d>36?2:1,v=Rc((f-(p-1)*6)/p),b=Rc((d-(x-1)*6)/x);for(let _=0;_<p;_++)for(let E=0;E<x;E++){let T=_?c-v:l,y=E?u-b:h,S=T+v/2,R=y+b/2,C=[i(),i(),i(),i(),i()];if(m&&Math.hypot(S-Rn.x,R-Rn.z)<47)continue;if(!m&&C[0]<.07){hm.push({x0:T,x1:T+v,z0:y,z1:y+b,zone:eo(S,R)});continue}let L=Math.hypot(S,R)<110;e(T,T+v-(C[1]<.4?3:0),y,y+b-(C[2]<.4?3:0),L?4+Math.floor(C[3]*5):C[4]<.1?9:3+Math.floor(C[3]*3),g)}}))}var Fs=(i,e,t,n={})=>({id:i,x:e,z:t,r:8,zone:eo(e,t),air:!1,always:!1,...n}),ib=[Fs(0,28,24,{always:!0}),Fs(1,-10.7,-92),Fs(2,92,10.7),Fs(3,10.7,91),Fs(4,-104,-10.7),Fs(5,-24,-26,{air:!0,always:!0,r:10}),Fs(6,Cc.x,Cc.z,{air:!0,r:10})],Uu=[];{let i=lm(417),e=(n,s,r)=>!s.some(([a,o])=>Math.abs(n-a)<o+r),t=(n,s,r,a,o)=>Uu.push({id:Uu.length,type:n,x:s,z:r,ry:a,s:o,r:n==="lamp"?.4:.6*o,solid:!1});for(let[n,s]of Ir)for(let r=-178,a=0;r<112;r+=27,a++)if(e(r,ja,3)){let o=a%2?1:-1;t("lamp",n+o*(s+.8),r,-o*Math.PI/2,1)}for(let[n,s]of ja)for(let r=-178,a=0;r<182;r+=27,a++)if(e(r,Ir,3)){let o=a%2?1:-1;t("lamp",r,n+o*(s+.8),o>0?Math.PI:0,1)}for(let n=-178;n<182;n+=22)e(n,Ir,2)&&t("lamp",n,115,Math.PI,1);for(let n=0;n<18;n++){let s=n/18*6.283;Math.abs(Math.cos(s))<=.94&&Math.abs(Math.sin(s))<=.94&&t("tree",Rn.x+Math.cos(s)*27,Rn.z+Math.sin(s)*27,0,1)}for(let n=0;n<30;n++)t("tree",ps.x0+5+i()*(ps.x1-ps.x0-10),ps.z0+5+i()*(ps.z1-ps.z0-10),0,1+i()*.6)}var um={n:160,cell:4,x0:-320,z0:-320},Ut=um.n,ms=(i,e)=>e*Ut+i,fm=(i,e)=>{let t=Math.floor((i+320)/4),n=Math.floor((e+320)/4);return t<0||n<0||t>=Ut||n>=Ut?-1:ms(t,n)},dm=i=>i%Ut*4-318,pm=i=>Math.floor(i/Ut)*4-318,mm=(i,e,t)=>{for(let n of to)if(i>n.x0-t&&i<n.x1+t&&e>n.z0-t&&e<n.z1+t)return!0;return!1},sb=4;function Ou(i,e){for(let t=0;t<Qa.length;t++){let n=Qa[t],s=(i-n.x)*n.d[0]+(e-n.z)*n.d[1],r=Math.abs((i-n.x)*n.d[1])+Math.abs((e-n.z)*n.d[0]);if(s>0&&r<=n.half+sb)return t}return-1}function gm(i,e,t){if(Math.abs(i)<=Xn-t&&e>=-Xn+t&&e<=sm[0]-t)return!0;for(let n of rm)if(Math.abs(i-n.x)<=n.half+.5-t&&e>=n.z0-2*t-1&&e<=n.z1-t)return!0;for(let[n,s,r]of am){let a=r?i:e,o=r?e-s:i-n,l=Math.sign(r?n:s),c=a*l;if(Math.abs(o)<=8-t&&c>=Xn-2*t-1&&c<=192-t)return!0}return!1}function xm(i,e){return Ou(i,e)<0&&!gm(i,e,0)?!1:Math.hypot(i-Rn.x,e-Rn.z)>=Rn.r&&!mm(i,e,0)}var Yn={...um,walk:new Uint8Array(Ut*Ut),zone:new Uint8Array(Ut*Ut).fill(255),solid:new Uint8Array(Ut*Ut),outside:new Uint8Array(Ut*Ut),gate:new Uint8Array(Ut*Ut).fill(255),nav:new Uint8Array(Ut*Ut)},vm=Array.from({length:Ut*Ut},()=>null);for(let i of to)for(let e=Math.floor((i.z0+316)/4);e<=Math.floor((i.z1+324)/4);e++)for(let t=Math.floor((i.x0+316)/4);t<=Math.floor((i.x1+324)/4);t++)(vm[ms(t,e)]??=[]).push(i);function _m(i,e,t){if(!gm(i,e,t)||Math.hypot(i-Rn.x,e-Rn.z)<Rn.r+t)return!1;let n=vm[fm(i,e)];if(n){for(let s of n)if(i>s.x0-t&&i<s.x1+t&&e>s.z0-t&&e<s.z1+t)return!1}return!0}var ym=Qa.map(()=>({wall:[],front:[],approach:[],spawn:[]})),Fu=[84,136];for(let i=0;i<Ut*Ut;i++){let e=dm(i),t=pm(i),n=Ou(e,t);if(Yn.walk[i]=xm(e,t)?1:0,Yn.zone[i]=eo(e,t),Yn.solid[i]=mm(e,t,0)||Math.hypot(e-Rn.x,t-Rn.z)<Rn.r?1:0,Yn.nav[i]=_m(e,t,2.5)?1:0,n>=0&&Yn.walk[i]){let s=Qa[n],r=(e-s.x)*s.d[0]+(t-s.z)*s.d[1],a=ym[n];if(r>Fu[1]){Yn.walk[i]=0;continue}Yn.outside[i]=1,a.approach.push(i),r<4?(a.wall.push(i),Yn.gate[i]=n):r<8&&a.front.push(i),r>=Fu[0]&&a.spawn.push(i)}}var bm=[];{let i=(n,s,r)=>{let a=null;for(let o=0;o<=Ut;o++){let l=o<Ut&&Yn.walk[n(o)]&&!Yn.walk[s(o)]&&!Yn.solid[s(o)];l&&a===null&&(a=o),!l&&a!==null&&(bm.push(r(a*4-320,o*4-320)),a=null)}},e=(-Xn+320)/4,t=(Xn+320)/4-1;i(n=>ms(n,e),n=>ms(n,e-1),(n,s)=>[n,-Xn,s,-Xn]),i(n=>ms(e,n),n=>ms(e-1,n),(n,s)=>[-Xn,n,-Xn,s]),i(n=>ms(t,n),n=>ms(t+1,n),(n,s)=>[Xn,n,Xn,s])}var Le={RV:Ir,RH:ja,EDGE:Os,LINE:Xn,CANAL:sm,BRIDGES:rm,TOWER:Rn,GATES:Qa,MID:tb,BLOCKED:am,BX:$a,BZ:Ka,HOSPITAL:Du,PARK:Lu,FLOOR_H:cm,CORE_ZONE:nb,SPAWN_DEPTH:Fu,zones:ds,buildings:to,lots:hm,helipad:Cc,park:ps,depots:ib,props:Uu,fences:bm,grid:Yn,gateCells:ym,walkable:xm,unitFree:_m,zoneAt:eo,approachAt:Ou,cellOf:fm,cellX:dm,cellZ:pm};var Dr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ri=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},rb=new ni(-1,1,1,-1,0,1),Bu=class extends yt{constructor(){super(),this.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Je([0,2,0,0,2,0],2))}},ab=new Bu,Lr=class{constructor(e){this._mesh=new it(ab,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,rb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Nr=class extends ri{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof et?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Us.clone(e.uniforms),this.material=new et({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Lr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var no=class extends ri{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Pc=class extends ri{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ic=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ue);this._width=n.width,this._height=n.height,t=new Tt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ct}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Nr(Dr),this.copyPass.material.blending=Fi,this.timer=new La}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}no!==void 0&&(a instanceof no?n=!0:a instanceof Pc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Dc=class extends ri{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ve}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Mm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ve(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ur=class i extends ri{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ue(e.x,e.y):new Ue(256,256),this.clearColor=new ve(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Tt(r,a,{type:Ct,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Tt(r,a,{type:Ct,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Tt(r,a,{type:Ct,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Mm;this.highPassUniforms=Us.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new et({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ue(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Us.clone(Dr.uniforms),this.blendMaterial=new et({uniforms:this.copyUniforms,vertexShader:Dr.vertexShader,fragmentShader:Dr.fragmentShader,premultipliedAlpha:!0,blending:An,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ve,this._oldClearAlpha=1,this._basic=new an,this._fsQuad=new Lr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ue(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new et({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ue(.5,.5)},direction:{value:new Ue(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new et({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Ur.BlurDirectionX=new Ue(1,0);Ur.BlurDirectionY=new Ue(0,1);function Sm(){let t=new Uint8Array(1769472),n=o=>{let l=new Float32Array(o*o*o),c=1234+o;for(let h=0;h<l.length;h++)c=Math.imul(c,1664525)+1013904223>>>0,l[h]=c/4294967296;return l},s=[16,32,64].map(o=>{let l=n(o),c=new Int32Array(96),h=new Int32Array(96),u=new Float32Array(96);for(let f=0;f<96;f++){let d=f/96*o,m=Math.floor(d),g=d-m;c[f]=m%o,h[f]=(m+1)%o,u[f]=g*g*(3-2*g)}return(f,d,m)=>{let g=c[f],p=h[f],x=c[d]*o,v=h[d]*o,b=c[m]*o*o,_=h[m]*o*o,E=u[f],T=u[d],y=u[m],S=(R,C,L)=>R+(C-R)*L;return S(S(S(l[g+x+b],l[p+x+b],E),S(l[g+v+b],l[p+v+b],E),T),S(S(l[g+x+_],l[p+x+_],E),S(l[g+v+_],l[p+v+_],E),T),y)}}),r=0;for(let o=0;o<96;o++)for(let l=0;l<96;l++)for(let c=0;c<96;c++){let h=s[0](c,l,o);t[r++]=255*(h*.5+s[1](c,l,o)*.28+s[2](c,l,o)*.18+.02),t[r++]=255*h}let a=new ss(t,96,96,96);return a.format=gi,a.wrapS=a.wrapT=a.wrapR=ur,a.magFilter=_t,a.minFilter=On,a.generateMipmaps=!0,a.unpackAlignment=1,a.needsUpdate=!0,a}var gs=`
uniform sampler3D tN3;
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float fbm(vec3 p){return texture(tN3,p/16.).r;}
float vn(vec3 p){return texture(tN3,p/16.).g;}`,Vt={min:[-60,0,-60],size:[160,14,120],cell:1};var Lc="uniform sampler3D tVC,tVD;",wm=i=>`{
  vec3 vq=(vWP+normalize(vWN)*.4-vec3(${Vt.min.map(e=>e.toFixed(1)).join()}))/vec3(${Vt.size.map(e=>e.toFixed(1)).join()});
  if(all(greaterThan(vq.xz,vec2(0.)))&&all(lessThan(vq.xz,vec2(1.)))){
    vec3 vc=texture(tVC,vq).rgb*(1.-smoothstep(.85,1.1,vq.y)),vd=texture(tVD,vq).xyz*2.-1.,wn=normalize(vWN);
    reflectedLight.directDiffuse+=diffuseColor.rgb*vc*RECIPROCAL_PI*max(dot(wn,vd)*.85+.15,0.);
    ${i?"vec3 hv=normalize(normalize(cameraPosition-vWP)+normalize(vd+.0001));float gl=1.-roughnessFactor;reflectedLight.directSpecular+=vc*pow(max(dot(wn,hv),0.),mix(6.,90.,gl))*gl*gl*.22;":""}
  }}`;var ob=new Oe,lb=new Ve,cb=new k,hb=new k,ub=new k,fb=new rn,db=new gn,Em=new Map,pb=i=>{if(typeof i!="string")return new ve(i);let e=Em.get(i);return e||Em.set(i,e=new ve(i)),e},Tm=i=>{let e=i.index?i.toNonIndexed():i;return e.computeVertexNormals(),e},Zn=i=>i.index?i.toNonIndexed():i,mb={box:Zn(new Li(1,1,1).translate(0,.5,0)),cyl:Zn(new Tn(.5,.5,1,14).translate(0,.5,0)),cyl6:Zn(new Tn(.5,.5,1,6).translate(0,.5,0)),taper:Zn(new Tn(.36,.5,1,6).translate(0,.5,0)),cone:Zn(new Sa(.5,1,7).translate(0,.5,0)),ball:Zn(new Ni(.5,2)),ball1:Zn(new Ni(.5,1)),ball0:Zn(new Ni(.54,0)),taper4:Zn(new Tn(.4,.54,1,4,1,!0).translate(0,.5,0)),rock:Tm(new Ni(.5,1)),ring:Zn(new Sr(.5,.07,8,28).rotateX(Math.PI/2)),ringthin:Zn(new Sr(.5,.014,6,64).rotateX(Math.PI/2)),puff:(()=>{let i=new Ni(.5,4),e=i.attributes.position,t=new k;for(let a=0;a<e.count;a++){t.fromBufferAttribute(e,a);let o=t.clone().normalize(),l=Math.sin(o.x*7+1)*Math.sin(o.y*6+2)*Math.sin(o.z*7)+.5*Math.sin(o.x*13)*Math.sin(o.y*14+1)*Math.sin(o.z*12+2);t.multiplyScalar(1+l*.2),e.setXYZ(a,t.x,t.y,t.z)}i.computeVertexNormals();let n=i.attributes.normal,s=new Map,r=a=>[e.getX(a),e.getY(a),e.getZ(a)].map(o=>o.toFixed(4)).join();for(let a=0;a<e.count;a++){let o=s.get(r(a))??new k;o.x+=n.getX(a),o.y+=n.getY(a),o.z+=n.getZ(a),s.set(r(a),o)}for(let a=0;a<e.count;a++){let o=s.get(r(a)).clone().normalize();n.setXYZ(a,o.x,o.y,o.z)}return Zn(i)})(),hull:(()=>{let i=new Li(1,1,1).translate(0,.5,0),e=i.attributes.position;for(let t=0;t<e.count;t++)e.getY(t)>.5&&(e.setX(t,e.getX(t)*.78),e.setZ(t,e.getZ(t)*.8));return Tm(i)})()},zn=class{constructor(e={}){this.swap=e,this.parts={},this.stack=[new Oe]}get top(){return this.stack[this.stack.length-1]}push(e=0,t=0,n=0,s=0,r=0,a=0,o=1){let l=new Oe().compose(new k(e,t,n),new rn().setFromEuler(new gn(r,s,a,"YXZ")),new k(o,o,o));return this.stack.push(this.top.clone().multiply(l)),this}pop(){return this.stack.pop(),this}add(e,t,n,s,r,a,o,l,c,h=0,u=0,f=0){let d=this.parts[e]??={p:[],n:[],c:[]},m=ob.compose(cb.set(s,r,a),fb.setFromEuler(db.set(u,h,f,"YXZ")),hb.set(o,l,c)).premultiply(this.top),g=mb[this.swap[t]??t],p=lb.getNormalMatrix(m),x=g.attributes.position.array,v=g.attributes.normal.array,b=ub,{r:_,g:E,b:T}=pb(n),{p:y,n:S,c:R}=d;for(let C=0;C<x.length;C+=3)b.set(x[C],x[C+1],x[C+2]).applyMatrix4(m),y.push(b.x,b.y,b.z),b.set(v[C],v[C+1],v[C+2]).applyMatrix3(p).normalize(),S.push(b.x,b.y,b.z),R.push(_,E,T);return this}box(e,t,n,s,r,a,o,l,c,h,u){return this.add(e,"box",t,n,s,r,a,o,l,c,h,u)}bar(e,t,n,s,r,a="cyl6"){let o=new k(...n),l=new k(...s).sub(o),c=l.length(),h=new gn().setFromQuaternion(new rn().setFromUnitVectors(new k(0,1,0),l.normalize()),"YXZ");return this.add(e,a,t,...n,r*2,c,r*2,h.y,h.x,h.z)}geometry(e){let t=this.parts[e];if(!t)return null;let n=new yt;return n.setAttribute("position",new Je(t.p,3)),n.setAttribute("normal",new Je(t.n,3)),n.setAttribute("color",new Je(t.c,3)),n}};function Pt(i){let e=i>>>0,t=()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return t.range=(n,s)=>n+t()*(s-n),t.pick=n=>n[Math.floor(t()*n.length)],t}var Bs=Sm(),Fr={};function Pm(i,{color:e="",rough:t="",emit:n=""}){return i.onBeforeCompile=s=>{s.uniforms.tN3={value:Bs},Object.assign(s.uniforms,Fr),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 wq=vec4(position,1.);vec3 wn=normal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=wn;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+Lc+gs).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+t).replace("#include <color_fragment>",`#include <color_fragment>
`+e).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+n).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+wm(i.isMeshStandardMaterial))},i.customProgramCacheKey=()=>e+t+n,i}var Cn=(i,e)=>Pm(new Ui({vertexColors:!0,...i}),e),Im=`float side=1.-abs(normalize(vWN).y);float n=fbm(vWP*.9);float st=fbm(vec3(vWP.x*2.6,vWP.y*.16,vWP.z*2.6));
  diffuseColor.rgb*=mix(.55,1.18,n);diffuseColor.rgb*=mix(1.,smoothstep(.2,.62,st)*.65+.42,side);diffuseColor.rgb*=mix(.6,1.,smoothstep(0.,2.2,vWP.y));
  float pl=smoothstep(.6,.66,fbm(vWP*.45+11.));vec2 bu=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)*2.6,vWP.y*6.);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);
  float br=step(bf.x,.45)*step(bf.y,.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.10,.07)*(.55+.6*h31(vec3(floor(bu),1.)))*(.45+.55*br),pl*side*.85);`,Am=i=>Im+`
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
  }`,Rm=i=>`totalEmissiveRadiance+=diffuseColor.rgb*${i}+vec3(.35,.5,.7)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.)*${i};`,Cm="roughnessFactor*=.55+.6*fbm(vWP*1.3);",R3={wall:Cn({roughness:.92},{color:Im}),facade:Cn({roughness:.9},{color:Am(.15),emit:"totalEmissiveRadiance+=fEm;"}),facadeDark:Cn({roughness:.9},{color:Am(0),emit:"totalEmissiveRadiance+=fEm;"}),ground:Cn({roughness:.62},{color:"float n=fbm(vWP*vec3(.5,1.,.5));diffuseColor.rgb*=mix(.4,1.35,n)*(.82+.36*vn(vWP*7.))*mix(.7,1.2,vn(vWP*.11+3.));float ck=abs(fbm(vWP*.33+5.)-.5);diffuseColor.rgb*=mix(.5,1.,smoothstep(.0,.012,ck));",rough:"roughnessFactor=mix(.34,.85,smoothstep(.3,.72,fbm(vWP*vec3(.33,1.,.33)+20.)));"}),metal:Cn({roughness:.42,metalness:.35},{color:"float n=fbm(vWP*2.2);diffuseColor.rgb*=mix(.5,1.2,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.075,.035),smoothstep(.62,.74,fbm(vWP*3.1+4.))*.6);",rough:Cm}),soft:Cn({roughness:.75},{color:"diffuseColor.rgb*=mix(.55,1.2,fbm(vWP*3.));",rough:Cm}),leaf:Cn({roughness:.6,flatShading:!0},{color:"diffuseColor.rgb*=mix(.35,1.5,fbm(vWP*4.));"}),tower:Cn({roughness:.8},{color:"diffuseColor.rgb*=mix(.7,1.1,fbm(vec3(vWP.x*1.6,vWP.y*.3,vWP.z*1.6)));",emit:"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.82,.58)*mix(.62,.30,smoothstep(10.,38.,vWP.y))*(.55+.45*abs(normal.z));"}),cloth:Cn({roughness:.7,side:bt},{color:"diffuseColor.rgb*=mix(.5,1.1,fbm(vWP*2.));"}),glass:Cn({roughness:.12,metalness:.3},{}),flesh:Cn({roughness:.38},{color:"float n=fbm(vWP*1.6);diffuseColor.rgb*=mix(.35,1.45,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.28,.03,.03),smoothstep(.55,.7,fbm(vWP*2.7+9.))*.6);"}),water:Cn({roughness:.16,metalness:.2},{color:"diffuseColor.rgb*=.6+.7*fbm(vWP*vec3(.5,1.,1.4));",rough:"roughnessFactor=mix(.12,.4,fbm(vWP*vec3(.8,1.,2.)));"}),uMetal:Cn({roughness:.42,metalness:.2},{color:"diffuseColor.rgb*=mix(.65,1.15,fbm(vWP*2.2));",emit:Rm(".26")}),uSoft:Cn({roughness:.75},{color:"diffuseColor.rgb*=mix(.7,1.15,fbm(vWP*3.));",emit:Rm(".13")}),horde:Pm(new rs({vertexColors:!0}),{color:"diffuseColor.rgb*=mix(.5,1.15,fbm(vWP*5.))*mix(.3,1.,smoothstep(0.,1.5,vWP.y));"}),glow:new an({vertexColors:!0,color:new ve(1.7,1.7,1.7)}),ring:new an({vertexColors:!0,color:new ve(.9,.9,.9)}),eyes:new an({color:new ve(3,3,3)})};var C3=Pt(42),gb=i=>{let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=Pt(i);for(let s=0;s<46;s++){let r=n()*6.28,a=Math.pow(n(),.7)*34,o=64+Math.cos(r)*a,l=64+Math.sin(r)*a,c=n.range(9,27),h=t.createRadialGradient(o,l,0,o,l,c);h.addColorStop(0,"rgba(255,255,255,.16)"),h.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=h,t.fillRect(0,0,128,128)}return new Di(e)},P3=[1,2,3,4].map(gb),I3=["#fff0c0","#ffc05a","#ff7a22","#c23a10"].map(i=>new ve(i).multiplyScalar(1.6));var Dm={orange:"#ff7a1a",cyan:"#19c3e6",lime:"#a6e22e",pink:"#ff4f9a"},Or={A:{name:"\u96E8\u591C\u5199\u5B9E",outer:!0,team:Dm,pal:{walls:["#8d8375","#7a5546","#6f7674","#8a7a62","#5f666b","#75695f"],trim:"#a39a8b",shutter:"#3f5650",roof:"#4b4a49",concrete:"#77756f",asphalt:"#2c2e31",patch:"#1f2124",lane:"#b9b4a4",side:"#5d5d5b",curb:"#7c7a74",paving:"#6a655e",joint:"#3b3936",glass:"#10161c",lit:["#ffb765","#ffd092","#ff9a4a"],neon:["#ff5a3c","#39d5ff","#ffcf6b"],sign:["#ff5a3c","#ff5a3c","#ffd9a8","#ff5a3c","#ff5a3c"],lamp:"#ffb060",litRate:.13,metal:"#6d7274",dark:"#1d1f21",tank:"#5a4a3c",solar:"#1a2740",rust:"#6b3a22",awning:["#7d2f28","#2f5a5c","#8a6a2c"],white:"#b8b2a6",tyre:"#141416",tail:"#7a1510",cars:["#7b2a22","#8b8c8a","#2d4a5c","#a08a4c","#3b3d3f"],bus:"#a8792c",wood:"#5a4431",trunk:"#3a2d22",leaf:["#2f3d27","#3a4a2c","#28351f"],sand:["#8d7f63","#7c7058","#978a70"],crate:"#6d5a3a",barrier:["#8b8982","#b5562a"],rubble:["#8d8375","#6f6a62","#7a5546","#55524d"],water:"#1b2a30",vehicle:"#6b705f",vehicleDark:"#26292a",head:"#fff2d8",sensor:"#7dffb0",uniform:"#59604f",uniformDark:"#3a3f37",skinHuman:"#a87f63",skinDead:["#8f9a86","#a3a392","#7d8a7c","#98907f"],hair:"#5a5450",shirts:["#6b3d38","#48586a","#8b8574","#4b5a45","#7a6a4a","#38383e","#9a9488","#5d4660"],trousers:["#2b3140","#3a352f","#24262a","#4b463c"],eyes:"#ffd27a",boss:["#6d4a48","#7c5650","#5a3f42"],bossDark:"#1c1012",bone:"#b9ab8e",sac:"#ffb03a"}},B:{name:"\u684C\u9762\u6C99\u76D8",outer:!1,team:Dm,pal:{walls:["#ead9b5","#d98a66","#a9c0a4","#efc77e","#8fb3bd","#e3b2a0"],trim:"#f6efdf",shutter:"#3f8a80",roof:"#b9a48a",concrete:"#c9c0b0",asphalt:"#6b6a6c",patch:"#5e5d60",lane:"#f3e6b8",side:"#cfc3ae",curb:"#e6dcc9",paving:"#dcc6a0",joint:"#bda680",glass:"#4f7f93",lit:["#ffdf8f","#ffe9b0"],neon:["#e8503a","#2f9fb8","#f2b632"],sign:["#e8503a","#fff3da","#e8503a","#fff3da","#e8503a"],lamp:"#fff1c4",litRate:.05,metal:"#b7bdbd",dark:"#3d3a3b",tank:"#c0683c",solar:"#34507a",rust:"#a4552d",awning:["#d9432f","#2d8f8a","#e8a22c"],white:"#fbf6ea",tyre:"#38363a",tail:"#d23a2a",cars:["#d2412f","#f1ead9","#3c8fb0","#f0b93a","#6da86a"],bus:"#f2b22e",wood:"#a87646",trunk:"#8a5f3b",leaf:["#7fa64a","#94b956","#6a9440"],sand:["#dcc592","#cdb582","#e6d2a4"],crate:"#c79a58",barrier:["#ece6d8","#e8643a"],rubble:["#ead9b5","#c9c0b0","#d98a66","#b9a48a"],water:"#5fb7c4",vehicle:"#8a9a6a",vehicleDark:"#4a5040",head:"#fff6d6",sensor:"#7dffb0",uniform:"#7f8f5c",uniformDark:"#5d6b45",skinHuman:"#e0a883",skinDead:["#a3b795","#b5c3a3","#93a988","#c0c6a8"],hair:"#7a6f66",shirts:["#c4554a","#5a7fa6","#e3d6b8","#7a9a62","#d9a24a","#5a5762","#b98aa8","#6fa8a4"],trousers:["#4a5a7a","#6a5a48","#4a484e","#8a7a5c"],eyes:"#fff7d0",boss:["#a65a5c","#b96d68","#8f4c55"],bossDark:"#4a2028",bone:"#f3e4bd",sac:"#ffc23c"}},C:{name:"\u58A8\u7EBF\u6F2B\u753B",outer:!0,team:{orange:"#ff8a00",cyan:"#00c2e0",lime:"#b4e600",pink:"#ff3f8e"},pal:{walls:["#efe0c2","#d9694a","#6fa39c","#e9b44c","#3f6f78","#c9b79a"],trim:"#fbf1da",shutter:"#2f5a5c",roof:"#d6c4a0",concrete:"#d8cab0",asphalt:"#b7a78c",patch:"#a59579",lane:"#fff6df",side:"#e2d3b4",curb:"#fbf1da",paving:"#e9d9b8",joint:"#b9a582",glass:"#22304a",lit:["#ffd34d","#ffd34d"],neon:["#ff3b2f","#ffd34d","#ff3b2f"],sign:["#ff3b2f","#fff6df","#ff3b2f","#fff6df","#ff3b2f"],lamp:"#ffd34d",litRate:.1,metal:"#cfd2c4",dark:"#232338",tank:"#d9694a",solar:"#2c3f66",rust:"#d9694a",awning:["#ff3b2f","#2f7f86","#e9b44c"],white:"#fff6df",tyre:"#1b1b2c",tail:"#ff3b2f",cars:["#ff5a3c","#fff6df","#3f8f9c","#e9b44c","#8a8a9c"],bus:"#ffc233",wood:"#b07a4a",trunk:"#6a4632",leaf:["#5f8a5a","#76a066","#4a7450"],sand:["#e9d9a8","#dcc88f","#f3e6bd"],crate:"#d29a4a",barrier:["#fff6df","#ff5a3c"],rubble:["#efe0c2","#d8cab0","#d9694a","#c9b79a"],water:"#5fb3b8",vehicle:"#7f9a78",vehicleDark:"#2b3344",head:"#fff6df",sensor:"#00ffc8",uniform:"#8aa57c",uniformDark:"#4c6656",skinHuman:"#f0b48c",skinDead:["#c6e3a8","#d3e8b4","#b4d79a"],hair:"#4a4a66",shirts:["#8f7fc0","#6f8fc4","#b86f9a","#7f86b8","#c98a7a","#6c6a9c","#8fb0c4"],trousers:["#4a4a78","#565690","#3f4a70"],eyes:"#fffbe0",boss:["#a8325a","#c03f62","#8a2a52"],bossDark:"#2a0f26",bone:"#fff0c4",sac:"#ffd000"}}};var xb=i=>{try{return localStorage.getItem(i)}catch{return null}},He=(()=>{if(typeof document>"u"||!document.getElementById("start"))return!1;let i=new URLSearchParams(location.search).get("time");return(i==="day"||i==="night"?i:xb("ls.time"))==="day"})(),Hn=new k(-.7,.574,.424).normalize(),U3=[-Hn.x/Hn.y,-Hn.z/Hn.y],Pn={bg:"#a99474",haze:"#a99474",sky:"#a4b6da",soil:"#94775a",hemi:1.42,sun:"#ffdcb0",sunK:5.3,ex:.9,fogK:.0015,sat:.9,won:{haze:"#dcb67c",sun:"#ffc582",sunK:6.6,ex:1,fogK:.001,sat:1.06},lost:{haze:"#85694a",sunK:1,hemi:.95,ex:.97,fogK:.0028}},$e={...Or.A.pal,walls:["#d3bf9c","#c2a072","#b98a55","#a8694a","#cbb89a","#bf9c7c"],plaster:["#d9cdb6","#cbb48e","#bd9a68","#a8694a","#c7a58b","#d6c8ac","#9fa08c","#b4845c","#b9836a","#cfc0a2"],trim:"#cbbb9d",roof:"#b7a381",roofs:["#b5a384","#c6b698","#9c9284","#a87f5f","#8c867d","#b89a72","#a5967f","#7f766c"],concrete:"#a39782",shutter:"#2f7268",asphalt:"#6f675d",lane:"#efe6cf",side:"#b7a585",curb:"#c9bb9e",paving:"#c0ab88",metal:"#9a9b92",dark:"#3a352f",tank:"#46606c",tanks:["#d9d2c0","#2b2d2d","#3f6679","#c9c0aa","#8a4b33"],solar:"#22314a",rust:"#7a4426",neon:["#a8402c","#2f6f78","#c08a34"],sign:["#a8402c"],lamp:"#cfc6b0",awning:["#b23b2c","#2f648c","#3f7a4c"],white:"#e8dec8",cars:["#d6cbb4","#8e3527","#4d7078","#b08a45","#77766c","#c9bda4"],trunk:"#7d6244",leaf:["#4f6b34","#5d773a","#456030"],wood:"#8a6840",crate:"#a27a48",sand:["#c0a677","#b39a6d","#cbb287"],barrier:["#b8ab94","#b5562a"],water:"#7f9d90",cloth:["#b23b2c","#2f648c","#c9963a","#e8dec8","#3f7a4c","#8d4f6a","#d08a5a"]};var ku=(i,e,t)=>{let n=new qt(new Uint8Array([i,e,t,255]),1,1);return n.needsUpdate=!0,n},un={tDust:{value:ku(0,0,0)},tGround:{value:ku(0,0,0)},tStain:{value:ku(0,0,0)},tSh:{value:null},uShM:{value:new Oe},uShK:{value:0},uHaze:{value:new ve(Pn.haze)},uPall:{value:new ve(.128,.081,.044)},uDBox:{value:new lt(-264,-264,1/528,1/528)}},zu=800,Lm=`
uniform sampler2D tDyn,tDynD,tDust;uniform vec4 uDB,uBeam,uDBox;uniform vec2 uTw;uniform float uClk,uShK;uniform mat4 uShM;uniform sampler2DShadow tSh;uniform vec3 uHaze,uPall;
float outside(vec2 p){return max(max(abs(p.x)-206.,-206.-p.y),p.y-146.);}`,Nm=`
  vec2 dzW=texture(tN3,vec3(vWP.xz*.0047+uClk*vec2(.0016,-.001),uClk*.003)).rg-.5;
  float dz=texture(tDust,(vWP.xz+dzW*vec2(34.,22.)-uDBox.xy)*uDBox.zw).r,dh=dz*exp(-max(vWP.y-16.,0.)*.045); // dh: tall things (the lighthouse) rise out of it into the sun
`,Um="diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.55,.15)))*vec3(1.05,.9,.72),dh*.72);",Fm=i=>`{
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
  }}`,Om=i=>`{
  float b=texture(tN3,vec3(vWP.xz*.0031+uClk*vec2(.0042,-.0026),uClk*.004)).r;
  float k=dz*${[".66",".40",".27"][+i]}*(.45+.95*smoothstep(.36,.62,b))*exp(-max(vWP.y-3.,0.)*.018);
  outgoingLight=mix(outgoingLight,uPall*(.55+.95*b),min(k,.86));
  outgoingLight=mix(outgoingLight,uHaze,smoothstep(14.,190.,outside(vWP.xz))*.86);}`,vb=`vec3 tl(vec2 p,float s,float o){return vec3(p.x*s,dot(p,vec2(.371,.233))*s+o,p.y*s);}
`,_b="{float s=texture(tStain,vWP.xz/640.+.5).r;if(s>.01){float q=fbm(tl(vWP.xz,.9,3.));s=smoothstep(.30,.85,s*1.15+(q-.5)*1.1)*min(1.,s*4.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.062,.021,.013)*(.6+q),s*.86);}}",yb=`vec2 P=vWP.xz;float n=fbm(tl(P,.5,0.)),m=fbm(tl(P,.085,7.)),big=vn(tl(P,.021,3.)),fine=vn(tl(P,5.5,1.));vec4 gm=texture(tGround,P/${zu.toFixed(1)}+.5);float ao=smoothstep(.02,.55,gm.r);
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
  diffuseColor.rgb*=1.-.52*ao;${_b}`,Bm=`float side=step(.5,1.-abs(normalize(vWN).y));float n=fbm(vWP*.83),m=fbm(vWP*.17+3.);
  if(side>.5){
    float st=fbm(vec3(vWP.x*2.3,vWP.y*.13,vWP.z*2.3));diffuseColor.rgb*=mix(.80,1.14,n)*mix(.86,1.12,m)*(smoothstep(.22,.55,st)*.30+.72);
    float ft=1.-smoothstep(0.,2.6,vWP.y+(n-.5)*2.4);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.60,.50,.40),ft*.8);
    float pf=fbm(vWP*.41+11.)+.05*fbm(vWP*2.7);float pl=smoothstep(.695,.705,pf),rim=smoothstep(.675,.695,pf)*(1.-pl);
    vec2 bu=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)*2.4,vWP.y*5.5);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);float br=step(bf.x,.45)*step(bf.y,.40);
    diffuseColor.rgb=mix(diffuseColor.rgb*(1.+.25*rim),vec3(.30,.185,.120)*(.65+.6*h31(vec3(floor(bu),1.)))*(.55+.45*br),pl);
  }`,bb=Bm+`else{
    vec2 P=vWP.xz;float a=fbm(tl(P,.36,2.)),b=fbm(tl(P,.11,9.)),c=vn(tl(P,3.6,4.));
    diffuseColor.rgb*=mix(.66,1.20,a)*(.86+.24*c);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.43,.34,.23),smoothstep(.50,.66,b)*.45);
    vec2 g=P/2.45,cc=floor(g),ff=abs(fract(g)-.5),w=fwidth(g);diffuseColor.rgb*=.90+.17*h31(vec3(cc,7.));diffuseColor.rgb*=1.-.30*max(smoothstep(.478-w.x,.49,ff.x),smoothstep(.478-w.y,.49,ff.y))*smoothstep(.36,.6,a)*(1.-smoothstep(.12,.4,max(w.x,w.y)));
    diffuseColor.rgb*=1.-.42*smoothstep(.56,.70,fbm(tl(P,.27,41.)));
  }`,Mb=Bm+`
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
  }`,Sb="float up=smoothstep(.35,.9,normalize(vWN).y);",km={wall:{color:bb},facade:{color:Mb},ground:{color:yb},metal:{color:Sb+"float n=fbm(vWP*2.2);diffuseColor.rgb*=mix(.72,1.18,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.085,.035),smoothstep(.60,.72,fbm(vWP*2.6+4.))*.65);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.35,.22),up*smoothstep(.40,.66,fbm(vWP*.7+9.))*.42);",rough:"roughnessFactor*=.8+.5*fbm(vWP*1.3);"},soft:{color:"diffuseColor.rgb*=mix(.70,1.22,fbm(vWP*3.));"},leaf:{color:"diffuseColor.rgb*=mix(.55,1.35,fbm(vWP*2.4));"},tower:{color:"diffuseColor.rgb*=mix(.80,1.08,fbm(vec3(vWP.x*1.6,vWP.y*.3,vWP.z*1.6)));float tp=smoothstep(.61,.63,fbm(vWP*.8+4.));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.43,.38,.31),tp*.6);"},cloth:{color:"float cn=fbm(vWP*2.1);diffuseColor.rgb*=mix(.74,1.16,cn);if(dz>.3&&fbm(vWP*1.25+4.)>.86-dz*.34)discard;"},glass:{},water:{color:"diffuseColor.rgb*=.7+.6*fbm(vWP*vec3(.35,1.,1.1)+vec3(uClk*.05,0.,uClk*.02));"},uMetal:{color:"diffuseColor.rgb*=mix(.8,1.12,fbm(vWP*2.2));"},horde:{color:"diffuseColor.rgb*=mix(.62,1.2,fbm(vWP*4.))*mix(.42,1.,smoothstep(0.,1.4,vWP.y));"},glow:{emit:"totalEmissiveRadiance+=diffuseColor.rgb*(vWP.y>30.?1.2:.05);"}},zm=`
uniform sampler2D tGround,tStain;
`+vb;var ks=He?{time:"day",sprayColor:[.56,.44,.29],dustColor:[.56,.44,.29],smokeColor:[.13,.11,.095]}:{time:"night",sprayColor:[.3,.36,.44],dustColor:[.1,.085,.07],smokeColor:[.03,.034,.042]},Nc=(i,e,t)=>{let n=new qt(new Uint8Array([i,e,t,255]),1,1);return n.needsUpdate=!0,n},kr=64;var Vm=27,so=37,Wm=38,Gu=39,qm=new Uint8Array(kr*4).fill(127),Vu=new qt(qm,kr,1);Vu.needsUpdate=!0;var It={uClk:{value:0},tCirc:{value:Vu},tLamp:{value:Nc(127,127,0)},uLB:{value:new lt(0,0,1,1)},uDay:{value:0},uBeam:{value:new lt(0,1,0,0)},uTw:{value:new Ue(2,0)},tDyn:{value:Nc(0,0,0)},tDynD:{value:Nc(0,0,0)},uDB:{value:new lt(0,0,1,1)},uXr:{value:new lt(0,0,50,0)},tWalk:{value:Nc(0,0,0)}},wb=`
uniform sampler2D tLamp,tDyn,tDynD;uniform vec4 uLB,uDB,uBeam;uniform vec2 uTw;uniform float uDay,uClk;
float outside(vec2 p){return max(max(abs(p.x)-206.,-206.-p.y),p.y-146.);}`,Eb=i=>`{
  vec3 wn=normalize(vWN);vec2 pw=texture(tLamp,(vWP.xz-uLB.xy)*uLB.zw).rg*2.;float amb=mix(mix(.34,1.,min(pw.g,1.)),1.,uDay);
  amb*=1.-.68*smoothstep(0.,45.,outside(vWP.xz))*(1.-uDay);
  reflectedLight.directDiffuse*=amb;reflectedLight.indirectDiffuse*=amb;reflectedLight.directSpecular*=amb;
  vec3 eye=normalize(cameraPosition-vWP);
  vec3 vq=(vWP+wn*.4-vec3(${Vt.min.map(e=>e.toFixed(1)).join()}))/vec3(${Vt.size.map(e=>e.toFixed(1)).join()});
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
  }}`,Wu=`
uniform vec4 uXr;uniform sampler2D tWalk;`,Hu=(i="1.6",e="uXr.z")=>`float xGhost=1.;if(uXr.w>0.&&vWP.y>${i}){vec3 xr=vWP-cameraPosition;vec2 xg=vWP.xz+xr.xz*((.8-vWP.y)/xr.y);float xm=distance(vWP.xz,uTw)<11.?15.:${e},xk=texture2D(tWalk,xg/640.+.5).r*(1.-smoothstep(xm*.72,xm,distance(xg,uXr.xy)))*uXr.w;
  float xn=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));if(xk>.45+xn*.12){if(fract((gl_FragCoord.x+gl_FragCoord.y)/11.)>${He?".07":".1"})discard;xGhost=${He?".62":".3"};}}`,qu={true:Hu(),high:Hu("9."),near:Hu("1.6","12.")},Fc=`
attribute float aZ;uniform sampler2D tCirc;varying float vPow;`,Oc=`
vPow=texelFetch(tCirc,ivec2(int(aZ+.5),0),0).r*2.;`;function Xu(i,{color:e="",rough:t="",emit:n=""},{xray:s=!1,power:r=!1,dusk:a=!0,thin:o=!1}={}){return He?Ab(i,{color:e,rough:t,emit:n},{xray:s,thin:o}):(i.onBeforeCompile=l=>{l.uniforms.tN3={value:Bs},Object.assign(l.uniforms,Fr,It),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+(r?Fc:"")).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 wq=vec4(position,1.);vec3 wn=normal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=wn;`+(r?Oc:"")),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+(r?"varying float vPow;":"")+Lc+wb+gs+(s?Wu:"")).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+(s?qu[s]:"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+t).replace("#include <color_fragment>",`#include <color_fragment>
`+e).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+n).replace("#include <opaque_fragment>",(s?`outgoingLight*=xGhost;
`:"")+(a?`outgoingLight=mix(outgoingLight,vec3(.0035,.0062,.011),smoothstep(35.,165.,outside(vWP.xz))*.96*(1.-uDay));
`:"")+"#include <opaque_fragment>").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+Eb(i.isMeshStandardMaterial))},i.customProgramCacheKey=()=>"game"+e+t+n+s+r+a,i)}var Tb=/tGround|tl\(/;function Ab(i,{color:e,rough:t,emit:n},{xray:s,thin:r}){return i.onBeforeCompile=a=>{a.uniforms.tN3={value:Bs},Object.assign(a.uniforms,It,un),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 wq=vec4(position,1.);vec3 wn=normal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=wn;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+Lm+gs+(Tb.test(e)?zm:"")+(s?Wu:"")).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+(s?qu[s]:"")+Nm).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+t).replace("#include <color_fragment>",`#include <color_fragment>
`+e).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+Um+n).replace("#include <opaque_fragment>",(s?`outgoingLight*=xGhost;
`:"")+Om(r)+`
#include <opaque_fragment>`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+Fm(r===2?"1.45":"1."))},i.customProgramCacheKey=()=>"day"+e+t+n+s+r,i}var io={xray:!0},Uc={xray:"high"},Ft=(i,e,t)=>Xu(new Ui({vertexColors:!0,...i}),e,t),Xm=`float side=1.-abs(normalize(vWN).y);float n=fbm(vWP*.9);float st=fbm(vec3(vWP.x*2.6,vWP.y*.16,vWP.z*2.6));
  diffuseColor.rgb*=mix(.55,1.18,n);diffuseColor.rgb*=mix(1.,smoothstep(.2,.62,st)*.65+.42,side);diffuseColor.rgb*=mix(.6,1.,smoothstep(0.,2.2,vWP.y));
  float pl=smoothstep(.6,.66,fbm(vWP*.45+11.));vec2 bu=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)*2.6,vWP.y*6.);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);
  float br=step(bf.x,.45)*step(bf.y,.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.10,.07)*(.55+.6*h31(vec3(floor(bu),1.)))*(.45+.55*br),pl*side*.85);`,Rb=i=>Xm+`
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
  }`,Cb=i=>`totalEmissiveRadiance+=diffuseColor.rgb*${i}+vec3(.35,.5,.7)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.)*${i};`,Hm="roughnessFactor*=.55+.6*fbm(vWP*1.3);",Pb=(i,e)=>{let t=new an({vertexColors:!0});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,It),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`+Fc).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=(modelMatrix*vec4(position,1.)).xyz;`+Oc),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying float vPow;uniform vec2 uTw;`+Wu).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+qu.high+"if(xGhost<1.)discard;").replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=max(vPow*${i.toFixed(2)},.03);`)},t.customProgramCacheKey=()=>"gameglow"+i,t},Ib=()=>({wall:Ft({roughness:.92},{color:Xm},io),facade:Ft({roughness:.9},{color:Rb(.15),emit:"totalEmissiveRadiance+=fEm*vPow;"},{xray:!0,power:!0}),ground:Ft({roughness:.62},{color:"float n=fbm(vWP*vec3(.5,1.,.5));diffuseColor.rgb*=mix(.4,1.35,n)*(.82+.36*vn(vWP*7.))*mix(.7,1.2,vn(vWP*.11+3.));float ck=abs(fbm(vWP*.33+5.)-.5);diffuseColor.rgb*=mix(.5,1.,smoothstep(.0,.012,ck));",rough:"roughnessFactor=mix(.34,.85,smoothstep(.3,.72,fbm(vWP*vec3(.33,1.,.33)+20.)));"}),metal:Ft({roughness:.42,metalness:.35},{color:"float n=fbm(vWP*2.2);diffuseColor.rgb*=mix(.5,1.2,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.075,.035),smoothstep(.62,.74,fbm(vWP*3.1+4.))*.6);",rough:Hm},Uc),soft:Ft({roughness:.75},{color:"diffuseColor.rgb*=mix(.55,1.2,fbm(vWP*3.));",rough:Hm}),leaf:Ft({roughness:.6,flatShading:!0},{color:"diffuseColor.rgb*=mix(.35,1.5,fbm(vWP*4.));"},{xray:"near"}),tower:Ft({roughness:.8},{color:"diffuseColor.rgb*=mix(.7,1.1,fbm(vec3(vWP.x*1.6,vWP.y*.3,vWP.z*1.6)));",emit:"totalEmissiveRadiance+=vPow*diffuseColor.rgb*vec3(1.,.82,.58)*mix(.62,.30,smoothstep(10.,38.,vWP.y))*(.55+.45*abs(normal.z));"},{xray:!0,power:!0}),cloth:Ft({roughness:.7,side:bt},{color:"diffuseColor.rgb*=mix(.5,1.1,fbm(vWP*2.));"},io),glass:Ft({roughness:.12,metalness:.3},{}),water:Ft({roughness:.16,metalness:.2},{color:"diffuseColor.rgb*=.6+.7*fbm(vWP*vec3(.5,1.,1.4)+vec3(uClk*.12,0.,uClk*.05));",rough:"roughnessFactor=mix(.12,.4,fbm(vWP*vec3(.8,1.,2.)+vec3(0.,uClk*.5,uClk*.16)));"}),uMetal:Ft({roughness:.42,metalness:.2},{color:"diffuseColor.rgb*=mix(.65,1.15,fbm(vWP*2.2));",emit:Cb(".26")}),horde:Xu(new rs({vertexColors:!0}),{color:"diffuseColor.rgb*=mix(.5,1.15,fbm(vWP*5.))*mix(.3,1.,smoothstep(0.,1.5,vWP.y));"},{dusk:!1}),glow:Pb(1.7),eyes:new an({color:new ve(3,3,3)})}),Gm={side:bt},Gn=km,Db=()=>({wall:Ft({roughness:.95},Gn.wall,io),facade:Ft({roughness:.92},Gn.facade,io),ground:Ft({roughness:.97},Gn.ground),metal:Ft({roughness:.6,metalness:.15},Gn.metal,Uc),soft:Ft({roughness:.88},Gn.soft),leaf:Ft({roughness:.75,...Gm},Gn.leaf,{xray:"near"}),tower:Ft({roughness:.85},Gn.tower,io),cloth:Ft({roughness:.85,...Gm},Gn.cloth,Uc),glass:Ft({roughness:.18,metalness:.3},Gn.glass),water:Ft({roughness:.3,metalness:.1},Gn.water),uMetal:Ft({roughness:.55,metalness:.1},Gn.uMetal,{thin:2}),horde:Xu(new rs({vertexColors:!0}),Gn.horde,{thin:1}),glow:Ft({roughness:.6},Gn.glow,Uc),eyes:new an({color:"#000000"})}),vn=He?Db():Ib();function Ym(i,e){let t=Vt.cell,[n,s,r]=Vt.size.map(P=>Math.round(P/t)),[a,o,l]=Vt.min,c=new Uint16Array(n*s*r*4),h=new Uint8Array(n*s*r*4),u=new Float32Array(n*s*r*7),f=gr.toHalfFloat,d=(P,H,D)=>{let B=Math.min(1,Math.max(0,(D-P)/(H-P)));return B*B*(3-2*B)},m=(P,H)=>Math.max(0,Math.floor((P-H)/t)),g=(P,H,D)=>Math.min(D-1,Math.floor((P-H)/t)),p=4,x=new Uint8Array(n*r*p).fill(255),v=new Float32Array(n*r*p),b=new ve,_=new k;for(let P of i){b.set(P.c);let H=b.r*P.k,D=b.g*P.k,B=b.b*P.k,q=!!P.to,Y=Math.cos(P.ang??0),ue=Math.cos((P.ang??0)*(1-(P.pen??0)));q&&_.set(...P.to).sub(new k(...P.p)).normalize();let I=Math.min(P.r,Math.sqrt(P.k/.02));for(let N=m(P.p[2]-I,l);N<=g(P.p[2]+I,l,r);N++)for(let z=m(P.p[0]-I,a);z<=g(P.p[0]+I,a,n);z++){let ne=0;for(let fe=m(P.p[1]-I,o);fe<=g(P.p[1]+I,o,s);fe++){let $=P.p[0]-(a+(z+.5)*t),me=P.p[1]-(o+(fe+.5)*t),G=P.p[2]-(l+(N+.5)*t),re=$*$+me*me+G*G;if(re>I*I)continue;let se=Math.sqrt(re)||1,_e=Math.pow(1-Math.pow(se/P.r,4),2)/Math.max(re,2)-.02/P.k;if(q&&(_e*=d(Y,ue,-($*_.x+me*_.y+G*_.z)/se)),_e<=0)continue;let Ce=(N*s*n+fe*n+z)*7,Se=_e*P.k;u[Ce]+=H*_e,u[Ce+1]+=D*_e,u[Ce+2]+=B*_e,u[Ce+3]+=$/se*Se,u[Ce+4]+=me/se*Se,u[Ce+5]+=G/se*Se,u[Ce+6]+=Se,fe<3&&(ne+=Se)}if(ne>0){let fe=(N*n+z)*p,$=-1,me=0;for(let G=0;G<p;G++){if(x[fe+G]===P.circ||x[fe+G]===255){$=G;break}v[fe+G]<v[fe+me]&&(me=G)}if($<0){if(v[fe+me]>ne)continue;$=me,v[fe+$]=0}x[fe+$]=P.circ,v[fe+$]+=ne}}}for(let P=0,H=0;P<c.length;P+=4,H+=7){let D=u[H+6]||1;for(let B=0;B<3;B++)c[P+B]=f(u[H+B]),h[P+B]=127.5+127.5*u[H+3+B]/D;c[P+3]=f(1)}let E=(P,H)=>{let D=new ss(P,n,s,r);return D.type=H,D.format=wn,D.minFilter=D.magFilter=_t,D.needsUpdate=!0,D};Object.assign(Fr,{tVC:{value:E(c,Ct)},tVD:{value:E(h,hn)}});let T=new Uint8Array(n*r*5),y=[[0,0],[3,0],[-3,0],[0,3],[0,-3]];for(let P=0;P<r;P++)for(let H=0;H<n;H++)y.forEach(([D,B],q)=>{T[(P*n+H)*5+q]=e(a+(H+.5)*t+D,l+(P+.5)*t+B)});let S=new Uint8Array(n*r*4),R=new qt(S,n,r);R.minFilter=R.magFilter=_t,It.tLamp.value=R,It.uLB.value.set(a,l,1/Vt.size[0],1/Vt.size[2]);let C=new Float32Array(kr).fill(1);C[Gu]=0;let L=!0;return{power:C,set(P,H){Math.abs(C[P]-H)>.004&&(C[P]=H,L=!0)},flush(){if(L){L=!1;for(let P=0;P<kr;P++)qm[P*4]=Math.min(255,C[P]*127.5);Vu.needsUpdate=!0;for(let P=0,H=n*r;P<H;P++){let D=0,B=0;for(let Y=P*p,ue=Y+p;Y<ue&&x[Y]!==255;Y++)D+=v[Y],B+=v[Y]*C[x[Y]];let q=0;for(let Y=P*5,ue=Y+5;Y<ue;Y++){let I=T[Y];q+=I===255?.7:C[I]<1?C[I]:1}S[P*4]=D>0?Math.min(255,B/D*127.5):127,S[P*4+1]=q*25.5}R.needsUpdate=!0}}}}var Br=(i,e,t,n)=>i.setAttribute(e,new Un(new Float32Array(t),n));function Zm(i){let e=new Tn(.12,5,7.3,24,1,!0).translate(0,-3.65,0),t=new Mn;t.index=e.index,t.setAttribute("position",e.attributes.position),t.setAttribute("normal",e.attributes.normal),Br(t,"ip",i.flatMap(s=>s.p),3),Br(t,"aZ",i.map(s=>s.circ),1),t.instanceCount=i.length;let n=new it(t,new et({transparent:!0,depthWrite:!1,blending:An,side:bt,uniforms:{tCirc:It.tCirc,c:{value:new ve("#ff9d45").multiplyScalar(.13)}},vertexShader:"attribute vec3 ip;varying float t;varying vec3 n,v;"+Fc+"void main(){"+Oc+"t=-position.y/7.3;vec4 q=viewMatrix*vec4(position+ip,1.);n=normalMatrix*normal;v=-q.xyz;gl_Position=vPow<.01?vec4(2.,2.,2.,1.):projectionMatrix*q;}",fragmentShader:"varying float t,vPow;varying vec3 n,v;uniform vec3 c;void main(){float e=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c*vPow*pow(clamp(e,0.,1.),2.2)*pow(clamp(1.-t,0.,1.),1.3)*smoothstep(0.,.03,t),1.);}"}));return n.frustumCulled=!1,n.layers.set(1),n}function $m(i){let e=new Mn;e.setAttribute("position",new Je([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),e.setIndex([0,2,1,0,3,2]),Br(e,"ip",i.flatMap(n=>n.p),3),Br(e,"ic",i.flatMap(n=>new ve(n.c).multiplyScalar(n.k).toArray()),3),Br(e,"is",i.flatMap(n=>[n.w,n.l]),2),Br(e,"aZ",i.map(n=>n.circ),1),e.instanceCount=i.length;let t=new it(e,new et({transparent:!0,depthWrite:!1,side:bt,blending:An,uniforms:{tN3:{value:Bs},tCirc:It.tCirc,uT:It.uClk},vertexShader:"attribute vec3 ip,ic;attribute vec2 is;varying vec2 q;varying vec3 c,w;"+Fc+"void main(){"+Oc+"vec2 C=cameraPosition.xz,P=mix(C,ip.xz,cameraPosition.y/(cameraPosition.y+ip.y)),d=normalize(P-C),s=vec2(-d.y,d.x);P+=s*position.x*is.x+d*position.z*is.y;q=position.xz;c=ic*vPow;w=vec3(P.x,.035,P.y);gl_Position=vPow<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`varying vec2 q;varying vec3 c,w;uniform float uT;${gs}
      void main(){float pud=1.-smoothstep(.36,.6,fbm(w*vec3(.33,1.,.33)+20.));float wob=(vn(w*4.+vec3(0.,uT*1.4,0.))-.5)*.5;float f=exp(-pow(abs(q.x+wob)*2.2,2.))*pow(max(1.-abs(q.y),0.),1.6);gl_FragColor=vec4(c*f*mix(.25,1.,pud)*(.6+.8*vn(w*6.)),1.);}`}));return t.frustumCulled=!1,t.layers.set(1),t}function Km(i,e,t,n,s,r){i.box("wall",e.roof,0,r,0,n-.3,.1,s-.3);for(let o of[-1,1])i.box("wall",e.trim,0,r,o*(s/2-.15),n+.2,.85,.34),i.box("wall",e.trim,o*(n/2-.15),r,0,.34,.85,s+.2);let a=2+Math.floor(n*s/60);for(let o=0;o<a;o++){let l=t.range(-n/2+1.8,n/2-1.8),c=t.range(-s/2+1.8,s/2-1.8),h=t();if(h<.3){i.add("metal","cyl",t.pick([e.tank,e.metal]),l,r+.7,c,1.9,1.9,1.9),i.add("metal","cone",e.dark,l,r+2.6,c,2.1,.6,2.1);for(let[u,f]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])i.box("metal",e.dark,l+u,r,c+f,.12,.8,.12)}else if(h<.6)i.box("metal",e.metal,l,r+.1,c,1.7,1,1.2,t()*.3),i.add("metal","cyl",e.dark,l,r+1.1,c,.9,.08,.9);else if(h<.75)i.box("wall",e.walls[1],l,r,c,2.8,2.5,2.6),i.box("wall",e.trim,l,r+2.5,c,3.1,.16,2.9),i.box("metal",e.dark,l,r,c+1.32,.9,1.9,.06);else if(h<.88)i.box("metal",e.solar,l,r+.5,c,2.6,.08,1.5,0,.45);else{i.box("metal",e.dark,l,r,c,.08,3.4,.08);for(let u=0;u<4;u++)i.box("metal",e.dark,l,r+1.8+u*.4,c,1.3-u*.2,.04,.04)}}}function Bc(i,e,t,n,s,r,a){i.push(t,0,n,s),i.add("metal","cyl6",e.dark,0,0,0,.5,.5,.5),i.add("metal","cyl6",e.dark,0,0,0,.17,7.2,.17),i.bar("metal",e.dark,[0,7.1,0],[0,7.5,2.1],.07),i.box("metal",e.dark,0,7.42,2.3,.42,.16,1),i.box(r?"glow":"glass",r?e.lamp:e.glass,0,7.34,2.3,.32,.09,.8),i.pop(),r&&a.push([t+Math.sin(s)*2.3,7.3,n+Math.cos(s)*2.3])}function ro(i,e,t,n,s,r){i.add("soft","taper",e.trunk,n,0,s,.5*r,2.6*r,.5*r);for(let a=0;a<9;a++){let o=t()*6.28,l=t.range(0,1.2)*r;i.add("leaf","rock",t.pick(e.leaf),n+Math.cos(o)*l,(2.7+t()*1.9)*r,s+Math.sin(o)*l,t.range(1.3,2.1)*r,t.range(1.1,1.6)*r,t.range(1.3,2.1)*r,t()*3)}}var $c={};og($c,{SQUAD:()=>co,TEAM:()=>xs,anvil:()=>sM,barricade:()=>fo,boss:()=>hM,brute:()=>lM,owl:()=>oM,rain:()=>rM,relay:()=>po,respawnMark:()=>mo,spitter:()=>cM,tickModels:()=>hf,wick:()=>aM});var Lb={role:{name:"\u804C\u8D23\u8272\uFF08\u8C01\u4E5F\u4E0D\u8BB8\u632A\u7528\uFF0C\u89C1 ls-art-style\uFF09",of:{me:["#ff7a1a","\u81EA\u5DF1"],mate:["#19c3e6","\u540C\u5173\u53E3\u7684\u961F\u53CB"],other:["#d9dde0","\u5176\u4ED6\u961F\u53CB"],acid:["#6cff10","\u55B7\u5410\u8005\u7684\u5149\u3002\u5168\u6E38\u620F\u53EA\u6709\u5B83\u662F\u7EFF\u7684"],acidCore:["#78ff12","\u55B7\u5410\u8005\u56CA\u4F53\u91CC\u9762\u7684\u5149"],furnace:["#ff5a14","Boss \u80F8\u53E3\u7684\u7089\u706B"]}},light:{name:"\u706F\u548C\u706B",of:{headlight:["#ffe2b0","\u8F66\u706F\u3001\u63A2\u7167\u706F\u706F\u9762"],lantern:["#ff9836","\u706F\u82AF\u80CC\u4E0A\u7684\u63D0\u706F"],tailRed:["#ff2a16","\u5C3E\u706F"],warnAmber:["#ffa11f","\u8B66\u793A\u706F"],searchlight:["#fff0d0","\u6E38\u96BC\u673A\u8179\u63A2\u7167\u706F"],navRed:["#ff2414","\u5DE6\u7FFC\u5C16\u822A\u706F"],navWhite:["#eaf2ff","\u53F3\u7FFC\u5C16\u822A\u706F"],flood:["#e4eeff","\u8DEF\u969C\u6CDB\u5149\u706F"],relayLit:["#ff8f24","\u914D\u7535\u7BB1\uFF1A\u4EAE\u7740"],relayOut:["#ff2a14","\u914D\u7535\u7BB1\uFF1A\u65AD\u7535"],markAmber:["#ffc070","\u91CD\u751F\u70B9\u7684\u5149\u5708"],beacon:["#fff2d0","\u706F\u5854\u706F\u5BA4"],mastRed:["#ff3020","\u9AD8\u697C\u9876\u7684\u822A\u7A7A\u969C\u788D\u706F"]}},vehicle:{name:"\u8F66\u4F53\u548C\u88C5\u5907",of:{hullOlive:["#4c5446","\u8F66\u4F53\u4E3B\u8272"],hullOliveDark:["#3c433a","\u8F66\u4F53\u6697\u4E00\u6863\u7684\u9762\u3001\u519B\u670D"],hullDeep:["#262b28","\u8F66\u4F53\u6700\u6697\u5904\u3001\u88E4\u5B50"],gunmetal:["#2b3033","\u67AA\u70AE\u3001\u652F\u67B6"],steel:["#596063","\u88F8\u94A2\u3001\u5C65\u5E26"],pitch:["#0d0f10","\u5B54\u6D1E\u3001\u683C\u6805\u5E95"],rubber:["#121314","\u8F6E\u80CE\u3001\u5C65\u5E26\u80F6\u9762"],canvas:["#5b5342","\u5E06\u5E03\u3001\u80CC\u5305"],glassDark:["#0c1419","\u8F66\u7A97"],humanSkin:["#a07a60","\u58EB\u5175\u7684\u8138"],rotorBlur:["#5c6b78","\u65CB\u7FFC\u865A\u5F71"]}},foe:{name:"\u654C\u4EBA",of:{bruteSkin:["#a19e93","\u5DE8\u6C49\uFF1A\u76AE\u80A4"],bruteCloth:["#2c3038","\u5DE8\u6C49\uFF1A\u7834\u88E4\u5B50"],bruteFist:["#6f5a54","\u5DE8\u6C49\uFF1A\u62F3\u5934"],bruteBack:["#6f6964","\u5DE8\u6C49\uFF1A\u80CC\u810A"],bruteEye:["#ff9a3c","\u5DE8\u6C49\uFF1A\u773C"],bruteTooth:["#b5a88c","\u5DE8\u6C49\uFF1A\u7360\u7259"],maw:["#140b0c","\u5634\u91CC"],spitSkin:["#6e5f62","\u55B7\u5410\u8005\uFF1A\u76AE\u80A4"],spitSac:["#2f3018","\u55B7\u5410\u8005\uFF1A\u56CA\u58C1"],spitClaw:["#3a3032","\u55B7\u5410\u8005\uFF1A\u722A\u548C\u811A"],spitEye:["#ffb45a","\u55B7\u5410\u8005\uFF1A\u773C"],bossHide:["#1d1c1f","Boss\uFF1A\u76AE"],bossHideTop:["#2b2a2d","Boss\uFF1A\u671D\u4E0A\u7684\u76AE\uFF0C\u4EAE\u4E00\u6863"],bossRib:["#17100f","Boss\uFF1A\u80F8\u53E3\u7684\u808B\u6761"],bossTooth:["#6d6152","Boss\uFF1A\u7259"],bossPole:["#3b4043","Boss\uFF1A\u80CC\u4E0A\u7684\u706F\u6746"],bossPoleRust:["#4d4038","Boss\uFF1A\u9508\u4E86\u7684\u706F\u6746"],bossLampHead:["#30363a","Boss\uFF1A\u706D\u4E86\u7684\u706F\u5934"],bossCable:["#101214","Boss\uFF1A\u65AD\u7535\u7EBF"]}},prop:{name:"\u8DEF\u969C\u3001\u914D\u7535\u7BB1\u3001\u8857\u4E0A\u7269\u4EF6",of:{sandA:["#6a5f49","\u6C99\u888B\u4E00"],sandB:["#5b5140","\u6C99\u888B\u4E8C"],sandC:["#72664e","\u6C99\u888B\u4E09"],jersey:["#6e6e69","\u6C34\u6CE5\u9694\u79BB\u58A9"],hazard:["#a34a20","\u9694\u79BB\u58A9\u6A59\u6761"],hazardPale:["#8d8a80","\u9694\u79BB\u58A9\u767D\u6761"],wreckDark:["#30353a","\u5E9F\u8F66\u4E0B\u534A"],wreck:["#4d5a62","\u5E9F\u8F66\u8F66\u8EAB"],wreckRust:["#5a3322","\u5E9F\u8F66\u5F15\u64CE\u76D6\u9508"],wreckTail:["#4a1410","\u5E9F\u8F66\u706D\u4E86\u7684\u5C3E\u706F"],crossRust:["#54483f","\u94A2\u67B6\u62D2\u9A6C"],wire:["#8b9498","\u94C1\u4E1D\u7F51"],drumRust:["#5a3a2a","\u6CB9\u6876"],drumRustLight:["#6b4530","\u6CB9\u6876\u4EAE\u4E00\u6863"],drumLid:["#2a2422","\u6CB9\u6876\u76D6"],mastFoot:["#5c5b57","\u706F\u67B6\u5E95\u5EA7"],debrisA:["#5f5e5a","\u788E\u5757\u4E00"],debrisB:["#4a4844","\u788E\u5757\u4E8C"],debrisC:["#3a3431","\u788E\u5757\u4E09"],boxGrey:["#5d6260","\u914D\u7535\u7BB1\u7BB1\u4F53"],boxGreyDark:["#4a4f4e","\u914D\u7535\u7BB1\u6697\u9762"],boxPlinth:["#66645f","\u914D\u7535\u7BB1\u5E95\u5EA7"],boxDoor:["#6b706d","\u914D\u7535\u7BB1\u95E8"],boxSign:["#a5742a","\u914D\u7535\u7BB1\u8B66\u793A\u724C"],crateRed:["#7a3326","\u96C6\u88C5\u7BB1\u7EA2"],crateTeal:["#2f5a66","\u96C6\u88C5\u7BB1\u9752"],crateOchre:["#8a6a2c","\u96C6\u88C5\u7BB1\u9EC4"],crateGrey:["#54585a","\u96C6\u88C5\u7BB1\u7070"],fenceA:["#5a6468","\u94C1\u76AE\u56F4\u680F\u4E00"],fenceB:["#4b5357","\u94C1\u76AE\u56F4\u680F\u4E8C"],fenceC:["#6a5a48","\u94C1\u76AE\u56F4\u680F\u4E09"],fenceD:["#54606a","\u94C1\u76AE\u56F4\u680F\u56DB"],carGlass:["#10161c","\u505C\u7740\u7684\u8F66\uFF1A\u8F66\u7A97"],carUnder:["#1d1f21","\u505C\u7740\u7684\u8F66\uFF1A\u5E95\u76D8"],carTyre:["#141416","\u505C\u7740\u7684\u8F66\uFF1A\u8F6E\u80CE"],carLamp:["#b8b2a6","\u505C\u7740\u7684\u8F66\uFF1A\u706D\u4E86\u7684\u524D\u706F"],carTail:["#7a1510","\u505C\u7740\u7684\u8F66\uFF1A\u5C3E\u706F"],white:["#ffffff","\u7559\u7ED9\u5B9E\u4F8B\u989C\u8272\u7684\u767D"]}},landmark:{name:"\u5730\u6807",of:{towerRed:["#a34632","\u706F\u5854\u7EA2\u6761\u3001\u5854\u9876"],towerPale:["#b9b2a2","\u706F\u5854\u767D\u6761"],towerHouse:["#8a8170","\u706F\u5854\u4E0B\u7684\u77F3\u5C4B"],hospitalNight:["#9a978c","\u533B\u9662\u5916\u5899\uFF08\u591C\uFF09"],hospitalDay:["#d9d0bc","\u533B\u9662\u5916\u5899\uFF08\u663C\uFF09"]}},roof:{name:"\u8857\u533A\u5916\u7684\u5C4B\u9876\uFF08\u591C\uFF09",of:{roofFarA:["#1c2024",""],roofFarB:["#23262a",""],roofFarC:["#171b1f",""],roofFarD:["#282725",""]}},ui:{name:"\u754C\u9762\uFF08\u5199\u8FDB\u9875\u9762\u7684 CSS \u53D8\u91CF\uFF09",of:{uiAmber:["#ffb25a","\u754C\u9762\u4E3B\u8272\uFF0C\u5B88\u4F4F\u7684"],uiCyan:["#39cdea","\u961F\u53CB"],uiMe:["#ff8a2e","\u81EA\u5DF1"],uiRed:["#ff5a48","\u5371\u9669"],uiInk:["#eef2f5","\u6B63\u6587"],uiDim:["#aab6c2","\u6B21\u8981\u6587\u5B57"]}}},Nb=Object.fromEntries(Object.values(Lb).flatMap(i=>Object.entries(i.of).map(([e,[t]])=>[e,t]))),ce=new Proxy(Nb,{get(i,e){if(typeof e=="string"&&!(e in i)&&e!=="then"&&e!=="toJSON")throw new Error(`\u989C\u8272\u8868\u91CC\u6CA1\u6709\u300C${e}\u300D`);return i[e]}}),xs={me:ce.me,mate:ce.mate,other:ce.other};function Jm(i,e={}){let t={};for(let[n,s]of Object.entries(i?.params??{}))t[n]="color"in s?ce[e[n]??s.color]:e[n]??s.v;return t}var qe=(i,e,t)=>new k(i,e,t),ao=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),oo=(i,e,t)=>i+(e-i)*t,Ub={metal:[.42,.3,.15,0],paint:[.5,.12,.17,0],dark:[.5,.3,.1,0],rubber:[.72,0,.07,0],cloth:[.8,0,.15,0],glass:[.1,.4,.05,0],conc:[.85,0,.05,0],glow:[1,0,0,1.9],glowS:[1,0,0,1],eye:[1,0,2.6,0],hide:[.5,0,.05,0],bone:[.6,0,.08,0]},Fb=i=>i.reduce((e,[t,n],s)=>{let[r,a]=i[(s+1)%i.length];return e+t*a-r*n},0)/2;function jm(i,e){if(!e)return i;let t=i.length,n=Math.sign(Fb(i)),s=i.map(([r,a],o)=>{let[l,c]=i[(o+1)%t],h=Math.hypot(l-r,c-a),u=-(c-a)/h*n,f=(l-r)/h*n;return[u,f,u*r+f*a+e]});return i.map((r,a)=>{let[o,l,c]=s[(a+t-1)%t],[h,u,f]=s[a],d=o*u-l*h;return Math.abs(d)<1e-6?[i[a][0]+h*e,i[a][1]+u*e]:[(c*u-l*f)/d,(o*f-c*h)/d]})}var zs=(i,e,t)=>{let n=Math.sqrt(i);return([s,r])=>n===1?[s,r]:[e+(s-e)*n,t+(r-t)*n]},Wt=(i,e,t,n,s=0)=>s?[[i+s,t],[e-s,t],[e,t+s],[e,n-s],[e-s,n],[i+s,n],[i,n-s],[i,t+s]]:[[i,t],[e,t],[e,n],[i,n]];function Ob(i,e,t){let n=i.map(()=>new Float64Array(10)),s=i.map(()=>new Set),r=qe(),a=qe(),o=qe();e.forEach((f,d)=>{r.subVectors(i[f[1]],i[f[0]]),a.subVectors(i[f[2]],i[f[0]]),o.crossVectors(r,a);let m=o.length()||1e-9;o.divideScalar(m);let g=-o.dot(i[f[0]]),p=[o.x*o.x,o.x*o.y,o.x*o.z,o.x*g,o.y*o.y,o.y*o.z,o.y*g,o.z*o.z,o.z*g,g*g];for(let x of f){s[x].add(d);for(let v=0;v<10;v++)n[x][v]+=p[v]*m}});let l=e.length,c=(f,d)=>f[0]*d.x*d.x+2*f[1]*d.x*d.y+2*f[2]*d.x*d.z+2*f[3]*d.x+f[4]*d.y*d.y+2*f[5]*d.y*d.z+2*f[6]*d.y+f[7]*d.z*d.z+2*f[8]*d.z+f[9],h=(f,d,m)=>{for(let g of s[f]){let p=e[g];if(p.includes(d))continue;let[x,v,b]=p.map(S=>i[S]),[_,E,T]=p.map(S=>S===f?m:i[S]);o.crossVectors(r.subVectors(v,x),a.subVectors(b,x));let y=qe().crossVectors(r.subVectors(E,_),a.subVectors(T,_));if(o.dot(y)<.25*o.length()*y.length()||y.length()<1e-7)return!0}return!1},u=f=>{let d=new Set;for(let m of s[f])for(let g of e[m])g!==f&&d.add(g);return d};for(let f=0;l>t&&f<60;f++){let d=[],m=new Set,g=new Set,p=0;e.forEach(v=>{if(v)for(let b=0;b<3;b++){let _=Math.min(v[b],v[(b+1)%3]),E=Math.max(v[b],v[(b+1)%3]),T=_*1e6+E;if(m.has(T))continue;m.add(T);let y=n[_].map((C,L)=>C+n[E][L]),S=i[_].distanceToSquared(i[E]),R=null;for(let C of[i[_].clone().lerp(i[E],.5),i[_].clone(),i[E].clone()]){let L=c(y,C)+S*S*.002;(!R||L<R[0])&&(R=[L,_,E,C])}d.push(R)}}),d.sort((v,b)=>v[0]-b[0]);let x=Math.max(20,d.length*.12);for(let[,v,b,_]of d){if(l<=t||p>x)break;if(g.has(v)||g.has(b))continue;let E=u(v),T=u(b),y=0;for(let S of E)T.has(S)&&y++;if(!(y!==2||h(v,b,_)||h(b,v,_))){i[v]=_;for(let S=0;S<10;S++)n[v][S]+=n[b][S];for(let S of s[b]){let R=e[S];if(R.includes(v)){for(let C of R)s[C]?.delete(S);e[S]=null,l--}else R[R.indexOf(b)]=v,s[v].add(S)}s[b]=new Set;for(let S of E)g.add(S);for(let S of T)g.add(S);g.add(v),p++}}if(!p)break}return e.filter(Boolean)}var Ot=class extends zn{constructor(){super(),this.bones=[{name:"root",parent:-1,at:qe(0,0,0)}],this.cur=0,this.a={p:[],n:[],c:[],s:[],i:[],w:[]},this.f={p:[],n:[],c:[],k:[],i:[],w:[]}}bone(e,t,n,s,r){return this.bones.push({name:e,parent:this.idx(t),at:qe(n,s,r).applyMatrix4(this.top)}),this.cur=this.bones.length-1,this}idx(e){let t=this.bones.findIndex(n=>n.name===e);if(t<0)throw new Error("no part "+e);return t}on(e){return this.cur=this.idx(e),this}vert(e,t,n,s,r,a){let o=this.a;o.p.push(e.x,e.y,e.z),o.n.push(t.x,t.y,t.z),o.c.push(n.r,n.g,n.b),o.s.push(...s),o.i.push(...r??[this.cur,0,0,0]),o.w.push(...a??[1,0,0,0])}emit(e,t){let n=this.top,s=new Ve().getNormalMatrix(n),r=Ub[e],a=new ve,o=qe();for(let[l,c,h,u,f]of t){let d=[l,c,h].map(m=>m.clone().applyMatrix4(n));o.subVectors(d[1],d[0]).cross(qe().subVectors(d[2],d[0])),!(o.lengthSq()<1e-12)&&(o.normalize(),a.set(u),d.forEach((m,g)=>this.vert(m,f?f[g].clone().applyMatrix3(s).normalize():o,a,r)))}return this}loft(e,t,n,s={}){let r=n.map(g=>g.map(p=>qe(...p))),a=r[0].length,o=[],l=r.map(g=>g.reduce((p,x)=>p.add(x),qe()).divideScalar(a)),c=g=>Array.isArray(t)?t[Math.min(g,t.length-1)]:t;for(let g=0;g+1<r.length;g++)for(let p=0;p<a;p++){let x=(p+1)%a,v=[r[g][p],r[g][x],r[g+1][x],r[g+1][p]],b=s.smooth?[[g,p],[g,x],[g+1,x],[g+1,p]].map(([E,T])=>r[E][T].clone().sub(l[E]).normalize()):null,_=c(g);o.push([v[0],v[1],v[2],_,b&&[b[0],b[1],b[2]]],[v[0],v[2],v[3],_,b&&[b[0],b[2],b[3]]])}let h=(g,p,x)=>{let v=r[g],b=qe().subVectors(v[1],v[0]).normalize(),_=qe();for(let y=0;y<a;y++)_.add(qe().crossVectors(qe().subVectors(v[y],l[g]),qe().subVectors(v[(y+1)%a],l[g])));_.normalize();let E=qe().crossVectors(_,b),T=v.map(y=>new Ue(y.clone().sub(l[g]).dot(b),y.clone().sub(l[g]).dot(E)));for(let[y,S,R]of Aa.triangulateShape(T,[]))o.push(x?[v[y],v[R],v[S],p]:[v[y],v[S],v[R],p])},u=o.length;h(r.length-1,s.cap||"#000",!1);let f=o.length;h(0,s.base||"#000",!0);let d=0;for(let[g,p,x]of o)d+=g.dot(qe().crossVectors(p,x));if(d<0)for(let g of o)[g[1],g[2]]=[g[2],g[1]],g[4]&&([g[4][1],g[4][2]]=[g[4][2],g[4][1]]);let m=o.filter((g,p)=>p<u||(p<f?s.cap!==!1:!!s.base));for(let g=u;g<o.length;g++)g<f&&!s.cap&&(o[g][3]=c(99));return this.emit(e,m)}plan(e,t,n,s,r){return this.loft(e,t,s.map(([a,o,l=0])=>jm(n,o).map(([c,h])=>[c,a,h+l])),r)}side(e,t,n,s,r,a=0,o={}){let l=a?[[s,a],[s+a,0],[r-a,0],[r,a]]:[[s,0],[r,0]];return this.loft(e,t,l.map(([c,h])=>jm(n,h).map(([u,f])=>[c,f,u])),{base:Array.isArray(t)?t[0]:t,...o})}cbox(e,t,n,s,r,a,o,l,c=.05,h={}){return this.plan(e,t,Wt(n-a/2,n+a/2,r-l/2,r+l/2,h.cut),c?[[s,0],[s+o-c,0],[s+o,c]]:[[s,0],[s+o,0]],h)}lathe(e,t,n,s,r={}){let a=(l,c,h)=>{let u=(h+(r.off??0))/s*Math.PI*2;return qe(Math.cos(u)*l,c,Math.sin(u)*l)},o=[];for(let l=0;l+1<n.length;l++){let[c,h]=n[l],[u,f]=n[l+1],d=Array.isArray(t)?t[Math.min(l,t.length-1)]:t,m=c-u,g=f-h;for(let p=0;p<s;p++){let x=a(c,h,p),v=a(c,h,p+1),b=a(u,f,p+1),_=a(u,f,p),E=a(g,m,p),T=a(g,m,p+1),y=r.flat?null:1;u>1e-4?o.push([x,b,v,d,y&&[E,T,T]],[x,_,b,d,y&&[E,E,T]]):o.push([x,_,v,d,y&&[E,E,T]]),c<1e-4&&o.splice(-2,2,[x,_,b,d,y&&[E,E,T]])}}return this.emit(e,o)}tube(e,t,n,s,r,a=r,o=6,l=!1,c){let h=qe(...n),u=qe(...s).sub(h),f=u.length(),d=new rn().setFromUnitVectors(qe(0,1,0),u.normalize());return this.stack.push(this.top.clone().multiply(new Oe().compose(h,d,qe(1,1,1)))),this.lathe(e,c?[t,c]:t,l?[[r,0],[a,f],[0,f]]:[[r,0],[a,f]],o),this.pop()}sculpt(e,{cell:t,tris:n=1e9,k:s=.15,cut:r=[],ck:a=.1,lump:o=0,lumpF:l=3,paint:c,soft:h=.12}){let u=e.map(([G,re,se,_e,Ce,Se={}])=>({bone:this.idx(G),a:qe(...re),d:qe(...se).sub(qe(...re)),ra:_e,rb:Ce,k:Se.k??s,sq:Se.sq})),f=r.map(([G,re,se,_e])=>({a:qe(...G),d:qe(...re).sub(qe(...G)),ra:se,rb:_e})),d=qe(),m=(G,re)=>{d.copy(re).sub(G.a),G.sq&&(d.x/=G.sq[0],d.y/=G.sq[1],d.z/=G.sq[2]);let se=G.d.lengthSq(),_e=se?ao(d.dot(G.d)/se):0,Ce=d.x-G.d.x*_e,Se=d.y-G.d.y*_e,Ye=d.z-G.d.z*_e;return(Math.sqrt(Ce*Ce+Se*Se+Ye*Ye)-oo(G.ra,G.rb,_e))*(G.sq?Math.min(...G.sq):1)},g=(G,re,se)=>{let _e=Math.max(se-Math.abs(G-re),0)/se;return Math.min(G,re)-_e*_e*se*.25},p=G=>{let re=1e9;for(let se of f)re=g(re,m(se,G),a);return re},x=G=>{let re=1e9;for(let se of u)re=g(re,m(se,G),se.k);return o&&(re+=o*Math.sin(G.x*l+1)*Math.sin(G.y*l*1.1+2)*Math.sin(G.z*l*.9)),f.length&&(re=-g(-re,p(G),a)),re},v=qe(1e9,1e9,1e9),b=qe(-1e9,-1e9,-1e9);for(let G of u)for(let[re,se]of[[G.a,G.ra],[G.a.clone().add(G.sq?G.d.clone().multiply(qe(...G.sq)):G.d),G.rb]]){let _e=se*Math.max(1,...G.sq??[1])+t*1.5;v.min(re.clone().addScalar(-_e)),b.max(re.clone().addScalar(_e))}let _=qe().subVectors(b,v).divideScalar(t).ceil(),[E,T,y]=[_.x+1,_.y+1,_.z+1],S=new Float32Array(E*T*y),R=(G,re,se)=>(se*T+re)*E+G,C=qe();for(let G=0;G<y;G++)for(let re=0;re<T;re++)for(let se=0;se<E;se++)S[R(se,re,G)]=x(C.set(v.x+se*t,v.y+re*t,v.z+G*t));let L=G=>{let re=t*.3,se=qe();for(let _e of["x","y","z"]){let Ce=G[_e];G[_e]=Ce+re;let Se=x(G);G[_e]=Ce-re,se[_e]=Se-x(G),G[_e]=Ce}return se.normalize()},P=new Map,H=[],D=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],B=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],q=(G,re,se)=>{let _e=R(G,re,se);if(P.has(_e))return P.get(_e);let Ce=qe(),Se=0;for(let[Ye,We]of B){let Ge=D[Ye],je=D[We],ct=S[R(G+Ge[0],re+Ge[1],se+Ge[2])],mt=S[R(G+je[0],re+je[1],se+je[2])];if(ct<0==mt<0)continue;let Be=ct/(ct-mt);Ce.x+=oo(Ge[0],je[0],Be),Ce.y+=oo(Ge[1],je[1],Be),Ce.z+=oo(Ge[2],je[2],Be),Se++}return Ce.divideScalar(Se),H.push(qe(v.x+(G+Ce.x)*t,v.y+(re+Ce.y)*t,v.z+(se+Ce.z)*t)),P.set(_e,H.length-1),H.length-1},Y=G=>{let re=L(G);G.addScaledVector(re,-ao(x(G),-t*.5,t*.5)),re=L(G);let se=0;for(let Be of[1,2.2,4])se+=ao(1-x(C.copy(G).addScaledVector(re,Be*t))/(Be*t))/Be;let _e=ao(1-se*.62,.12)*oo(.45,1,ao(re.y*.5+.62)),Ce=new Map,Se=1e9,Ye=u.map(Be=>[Be.bone,m(Be,G)]);for(let[,Be]of Ye)Se=Math.min(Se,Be);for(let[Be,wt]of Ye)Ce.set(Be,Math.max(Ce.get(Be)??0,Math.exp(-(wt-Se)/h)));let We=[...Ce].sort((Be,wt)=>wt[1]-Be[1]).slice(0,4),Ge=We.reduce((Be,wt)=>Be+wt[1],0);for(;We.length<4;)We.push([0,0]);let[je,ct]=c(G,re,this.bones[We[0][0]].name,f.length?p(G):1e9),mt=new ve(je).multiplyScalar(ct[3]>.5?1:_e);return{P:G,N:re,C:mt,s:ct,bi:We.map(Be=>Be[0]),bw:We.map(Be=>Be[1]/Ge)}},ue=this.top,I=new Ve().getNormalMatrix(ue),N=G=>{this.vert(G.P.clone().applyMatrix4(ue),G.N.clone().applyMatrix3(I).normalize(),G.C,G.s,G.bi,G.bw)},z=[],ne=(G,re,se)=>z.push([G,re,se]),fe=(G,re,se,_e,Ce)=>{G&&([se,Ce]=[Ce,se]);let Se=(Ye,We)=>H[Ye].distanceToSquared(H[We]);Se(re,_e)<Se(se,Ce)?(ne(re,se,_e),ne(re,_e,Ce)):(ne(re,se,Ce),ne(se,_e,Ce))};for(let G=1;G<y-1;G++)for(let re=1;re<T-1;re++)for(let se=1;se<E-1;se++){let _e=S[R(se,re,G)]<0;S[R(se+1,re,G)]<0!==_e&&fe(!_e,q(se,re-1,G-1),q(se,re,G-1),q(se,re,G),q(se,re-1,G)),S[R(se,re+1,G)]<0!==_e&&fe(_e,q(se-1,re,G-1),q(se,re,G-1),q(se,re,G),q(se-1,re,G)),S[R(se,re,G+1)]<0!==_e&&fe(!_e,q(se-1,re-1,G),q(se,re-1,G),q(se,re,G),q(se-1,re,G))}z=Ob(H,z,n);let $=new Map,me=G=>($.has(G)||$.set(G,Y(H[G].clone())),$.get(G));for(let G of z)for(let re of G)N(me(re));return this.sculpted=this.a.p.length/3,this}fxTri(e,t,n,s,r){let a=this.top,o=Array.isArray(s)?{r:s[0],g:s[0],b:s[0]}:s;e.forEach((l,c)=>{let h=qe(...l).applyMatrix4(a),u=this.f;u.p.push(h.x,h.y,h.z);let f=r?r[c]:[0,1,0];u.n.push(...f),u.c.push(o.r,o.g,o.b),u.k.push(...t[c],n),u.i.push(this.cur,0,0,0),u.w.push(1,0,0,0)})}decal(e,t,n,s,r,a,o,l){let c=e===0?[n]:new ve(t).multiplyScalar(n),h=[[-1,-1],[-1,1],[1,1],[1,-1]],u=f=>[s+h[f][0]*o,r,a+h[f][1]*l];for(let f of[[0,1,2],[0,2,3]])this.fxTri(f.map(u),f.map(d=>h[d]),e,c);return this}halo(e,t,n,s,r,a,o=0){let l=new ve(e).multiplyScalar(t),c=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let h of[[0,1,2],[0,2,3]])this.fxTri(h.map(()=>[n,s,r]),h.map(u=>c[u]),5+o*20,l,h.map(()=>[a,0,0]));return this}shadow(e,t,n,s,r=.62,a=.045){return this.decal(0,null,r,e,a,t,n,s)}pool(e,t,n,s,r,a,o=.06){return this.decal(1,e,t,n,o,s,r,a)}throwLight(e,t,n,s,r,a,o=.065){let l=new ve(e).multiplyScalar(t),c=[[-1,0],[-1,1],[1,1],[1,0]];for(let h of[[0,1,2],[0,2,3]])this.fxTri(h.map(u=>[n+c[u][0]*r,o,s+c[u][1]*a]),h.map(u=>c[u]),3,l);return this}shaft(e,t,n,s,r,a,o=14){let l=qe(...n),c=qe(...s).sub(l),h=c.length(),u=new rn().setFromUnitVectors(qe(0,0,1),c.normalize()),f=new ve(e).multiplyScalar(t),d=(g,p)=>{let x=g/o*Math.PI*2,v=p?a:r;return qe(Math.cos(x)*v,Math.sin(x)*v,p*h).applyQuaternion(u).add(l).toArray()},m=g=>{let p=g/o*Math.PI*2;return qe(Math.cos(p),Math.sin(p),0).applyQuaternion(u).toArray()};for(let g=0;g<o;g++)this.fxTri([d(g,0),d(g+1,0),d(g+1,1)],[[0,0],[0,0],[0,1]],2,f,[m(g),m(g+1),m(g+1)]),this.fxTri([d(g,0),d(g+1,1),d(g,1)],[[0,0],[0,1],[0,1]],2,f,[m(g),m(g+1),m(g)]);return this}scaled(e,t,n,s,r,a,o,l=0,c=0,h=0){return this.stack.push(this.top.clone().multiply(new Oe().compose(qe(e,t,n),new rn().setFromEuler(new gn(c,l,h,"YXZ")),qe(s,r,a)))),o(this),this.pop()}occlude(e=.2,t=.75){let n=this.a.p,s=this.a.n,r=this.a.c,a=new Set,o=(m,g,p)=>Math.floor(m/e)*73856093^Math.floor(g/e)*19349663^Math.floor(p/e)*83492791,l=qe(),c=qe(),h=qe();for(let m=0;m<n.length;m+=9){l.fromArray(n,m),c.fromArray(n,m+3).sub(l),h.fromArray(n,m+6).sub(l);let g=Math.min(60,Math.ceil(Math.max(c.length(),h.length(),c.distanceTo(h))/e*1.3)+1);for(let p=0;p<=g;p++)for(let x=0;x<=g-p;x++){let v=p/g,b=x/g;a.add(o(l.x+c.x*v+h.x*b,l.y+c.y*v+h.y*b,l.z+c.z*v+h.z*b))}}let u=Array.from({length:22},(m,g)=>{let p=1-(g+.5)/11,x=Math.sqrt(1-p*p),v=g*2.39996;return qe(Math.cos(v)*x,p,Math.sin(v)*x)}),f=new Map,d=qe();for(let m=this.sculpted?this.sculpted*3:0;m<n.length;m+=3){let g=[n[m],n[m+1],n[m+2],s[m],s[m+1],s[m+2]].map(x=>Math.round(x*50)).join(),p=f.get(g);if(p===void 0){d.fromArray(s,m),l.fromArray(n,m).addScaledVector(d,e*1.45);let x=0,v=0;for(let b of u){let _=b.dot(d);if(!(_<.1)){v+=_;for(let E=0;E<5;E++){let T=e*1.2*E,y=l.y+b.y*T;if(y<0){x+=_*.5;break}if(a.has(o(l.x+b.x*T,y,l.z+b.z*T))){x+=_*(1-E*.16);break}}}}p=1-t*x/v,f.set(g,p)}this.a.s[m/3*4+3]<.01&&(r[m]*=p,r[m+1]*=p,r[m+2]*=p)}return this}done(e="hard",{rest:t={},at:n={}}={}){let s=new yt,r=(c,h,u)=>s.setAttribute(c,new Je(h,u)),a=this.a;r("position",a.p,3),r("normal",a.n,3),r("color",a.c,3),r("aS",a.s,4),s.setAttribute("skinIndex",new xr(a.i,4)),r("skinWeight",a.w,4),s.computeBoundingSphere();let o=e==="hard"?this.bones.length:0;if(o){let c=s.attributes.skinIndex.array;for(let h=3;h<c.length;h+=4)c[h]=o;for(let h=3;h<this.f.i.length;h+=4)this.f.i[h]=o}let l=null;if(this.f.p.length){l=new yt;let c=this.f;for(let[h,u,f]of[["position",c.p,3],["normal",c.n,3],["color",c.c,3],["aF",c.k,3],["skinWeight",c.w,4]])l.setAttribute(h,new Je(u,f));l.setAttribute("skinIndex",new xr(c.i,4)),l.computeBoundingSphere()}return{g:s,fg:l,mat:e,rest:t,at:n,par:o,bones:this.bones,inv:this.bones.map(c=>new Oe().makeTranslation(-c.at.x,-c.at.y,-c.at.z)),tris:a.p.length/9,fxTris:this.f.p.length/9}}};var zc={value:0},Qm="vec4 par=vec4(0.,0.,1.,0.);if(skinIndex.w>.5){int pj=int(skinIndex.w+.5)*4,pw=textureSize(boneTexture,0).x;par=texelFetch(boneTexture,ivec2(pj%pw,pj/pw),0);}";function kc(i,e,t,n){let s=new Ui({vertexColors:!0,roughness:1,metalness:1}),r={value:new ve(t)};return s.onBeforeCompile=(a,o)=>{i.onBeforeCompile(a,o),a.uniforms.uT=zc,a.uniforms.uGlow=r,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aS;varying vec4 vS;varying vec3 vOP;flat varying vec4 vPar;`).replace("vWP=(modelMatrix*wq).xyz;vWN=wn;","").replace("#include <skinning_vertex>",`#include <skinning_vertex>
vWP=(modelMatrix*vec4(transformed,1.)).xyz;vWN=mat3(modelMatrix)*objectNormal;vOP=position;vS=aS;{`+Qm+"vPar=par;}");let l=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vS;varying vec3 vOP;flat varying vec4 vPar;uniform float uT;uniform vec3 uGlow;`);for(let[c,h]of Object.entries(e))l=l.replace(new RegExp(`#include <${c}>[^#]*`),`#include <${c}>
${h}
`);a.fragmentShader=l},s.customProgramCacheKey=()=>n,s.userData.glow=r.value,s}var e0="float rimF=pow(clamp(1.-abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);",Bb={color_fragment:"float gA=vS.w*vPar.z;float nA=fbm(vOP*2.2+3.),nB=fbm(vOP*.7+7.);diffuseColor.rgb*=mix(1.,mix(.62,1.22,nA)*mix(.8,1.15,nB),step(gA,.01));float rainS=smoothstep(.45,.62,fbm(vec3(vOP.x*3.4,vOP.y*.35,vOP.z*3.4)))*(1.-abs(normalize(vWN).y));diffuseColor.rgb*=1.-.35*rainS;float chA=smoothstep(.1,.5,vPar.x*1.3-nA*.9+.12);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.013,.012,.011)*(.4+1.4*nA),chA);",roughnessmap_fragment:"roughnessFactor=clamp(vS.x*(.6+.75*fbm(vOP*1.3)),.05,1.);",metalnessmap_fragment:"metalnessFactor=vS.y;",emissivemap_fragment:e0+"if(gA>.01){totalEmissiveRadiance+=diffuseColor.rgb*gA;diffuseColor.rgb*=.1;}else totalEmissiveRadiance+=diffuseColor.rgb*vS.z+vec3(.35,.5,.7)*rimF*vS.z*.8*(1.-.7*chA);if(vPar.y>.01)totalEmissiveRadiance+=vec3(1.1,.23,.03)*vPar.y*vPar.y*chA*(1.-smoothstep(0.,.013,abs(fbm(vOP*1.9+5.)-.5)))*smoothstep(.42,.62,fbm(vOP*1.1+vec3(0.,uT*.3,uT*.2)));if(vPar.w>.01)totalEmissiveRadiance+=vPar.w*(diffuseColor.rgb*2.2+vec3(1.,.82,.55)*(.12+.8*rimF));"},kb={color_fragment:"float nA=fbm(vOP*1.7),nB=fbm(vOP*5.);diffuseColor.rgb*=mix(.55,1.3,nA)*mix(.75,1.2,nB);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.17,.045,.04),smoothstep(.54,.68,fbm(vOP*1.5+9.))*BLO);float gA=smoothstep(.42,.58,vS.w+(nB-.5)*.55);float vein=(1.-smoothstep(.0,.035,abs(fbm(vOP*2.1+5.)-.5)))*smoothstep(.06,.4,vS.w);",normal_fragment_maps:"if(vS.y<.01){vec3 q=vOP*BF,e=vec3(.12,0.,0.);float h0=fbm(q);vec3 gB=vec3(fbm(q+e.xyy),fbm(q+e.yxy),fbm(q+e.yyx))-h0;gB=(viewMatrix*vec4(gB,0.)).xyz;normal=normalize(normal-(gB-normal*dot(gB,normal))*BA*smoothstep(1.,.4,vS.w));}",roughnessmap_fragment:"roughnessFactor=clamp(vS.x*(.55+.8*nB),.05,1.);",metalnessmap_fragment:"metalnessFactor=vS.y;",emissivemap_fragment:e0+"float heat=fbm(vOP*HF+vec3(0.,-uT*.9,uT*.2));vec3 gl=mix(uGlow*.35,uGlow*1.15+vec3(.25)*uGlow.g,smoothstep(.3,.62,heat+(vS.w-.86)*COOL));float face=mix(1.,pow(clamp(dot(normal,normalize(vViewPosition)),0.,1.),1.6)*1.1+.08,MEM);face*=mix(1.,.3+.7*smoothstep(.015,.09,abs(fbm(vOP*4.5+2.)-.5)),MEM);totalEmissiveRadiance+=gl*GAIN*face*max(gA,vein*.7)+(diffuseColor.rgb*vS.z+vec3(.35,.5,.7)*rimF*vS.z)*(1.-gA);diffuseColor.rgb*=1.-.85*gA;"},Yu=(i,e,t,n="0.",s="1.3",r="0.",a=".45")=>Object.fromEntries(Object.entries(kb).map(([o,l])=>[o,l.replaceAll("GAIN",i).replaceAll("BF",e).replaceAll("BA",t).replaceAll("MEM",n).replaceAll("HF",s).replaceAll("BLO",r).replaceAll("COOL",a)])),Zu={hard:kc(vn.uMetal,Bb,"#ffffff","kit-hard"),brute:kc(vn.uMetal,Yu("0.","3.","3.","0.","1.3",".55"),"#000000","kit-flesh0"),spitter:kc(vn.uMetal,Yu(".8","5.","2.","1.","4."),ce.acidCore,"kit-flesh1"),boss:kc(vn.uMetal,Yu("1.75","1.1","4.","0.",".8","0.","1.5"),ce.furnace,"kit-flesh2")},Hc=new et({transparent:!0,depthWrite:!1,side:bt,blending:pi,blendSrc:si,blendDst:Oi,uniforms:{tN3:{value:Bs},uT:zc},vertexShader:`attribute vec3 aF;varying vec3 vF,vC,vN,vV,vWP;
    #include <common>
    #include <skinning_pars_vertex>
    void main(){vec3 transformed=position,objectNormal=normal;
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <skinning_vertex>
    vWP=(modelMatrix*vec4(transformed,1.)).xyz;vec4 q=viewMatrix*vec4(vWP,1.);vF=aF;${Qm}if(aF.z<1.5||(aF.z>2.5&&aF.z<3.5)||aF.z>5.6)q.xyz*=1.-.4/max(length(q.xyz),1.);
    if(aF.z>4.99&&aF.z<5.5){float sz=length(objectNormal);if(sz>.001)sz=max(sz,-q.z*(aF.z-5.)*.1/projectionMatrix[1][1]);q.xyz*=1.-.6/max(length(q.xyz),1.);q.xy+=aF.xy*sz;}vC=color;if(aF.z>.5)vC*=par.z;vN=normalMatrix*objectNormal;vV=-q.xyz;gl_Position=par.z<.04&&aF.z>.5?vec4(2.,2.,2.,1.):projectionMatrix*q;}`,vertexColors:!0,fragmentShader:`varying vec3 vF,vC,vN,vV,vWP;uniform float uT;${gs}
    void main(){vec2 q=vF.xy;float k=vF.z;
      if(k<.5){vec2 a=max(abs(q)-.45,0.)/.55;float s=max(1.-dot(a,a),0.);gl_FragColor=vec4(0.,0.,0.,s*s*vC.r);return;}
      float wetN=mix(.55,1.25,1.-smoothstep(.36,.6,fbm(vWP*vec3(.33,1.,.33)+20.)))*(.75+.5*vn(vWP*5.));
      if(k<1.5){float r=max(1.-dot(q,q),0.);gl_FragColor=vec4(vC*r*r*r*wetN,0.);return;}
      if(k<2.5){float e=abs(dot(normalize(vN),normalize(vV)));gl_FragColor=vec4(vC*e*e*pow(max(1.-q.y,0.),1.6)*smoothstep(0.,.05,q.y),0.);return;}
      if(k<3.5){float w=mix(.16,1.,q.y),r=q.x/w;float f=max(1.-r*r,0.);gl_FragColor=vec4(vC*f*f*smoothstep(0.,.14,q.y)*pow(max(1.-q.y,0.),1.5)*wetN,0.);return;}
      if(k<4.5){float r=length(q);if(r>1.)discard;float a=atan(q.y,q.x);float s=.5+.5*sin(a*5.+uT*21.);gl_FragColor=vec4(vC*(.5+.5*s)*smoothstep(.12,.7,r),(.10+.16*s)*smoothstep(.1,.3,r));return;}
      if(k<5.5){float r=length(q);if(r>1.)discard;gl_FragColor=vec4(vC*(pow(1.-r,3.)+.9*exp(-r*r*60.)),0.);return;}
      gl_FragColor=vec4(vC*wetN,0.);}`});function ai(i){let e=new nn,t={},n=i.bones.map(l=>{let c=new _r;return c.name=l.name,c.position.copy(l.at),l.parent>=0&&c.position.sub(i.bones[l.parent].at),t[l.name]=c,c});i.bones.forEach((l,c)=>(l.parent>=0?n[l.parent]:e).add(n[c]));for(let[l,c]of Object.entries(i.rest))t[l].rotation.set(...c,"YXZ");let s=new yr(i.par?[...n,null]:n,i.par?[...i.inv,new Oe]:i.inv),r=new Oe,a=(l,c)=>{let h=new va(l,c);return h.bind(s,r),h.boundingSphere=l.boundingSphere.clone(),h.boundingSphere.radius*=1.35,e.add(h),h};if(i.par){let l=e.userData.par=new Float32Array([0,0,1,0]);s.update=function(){yr.prototype.update.call(this),this.boneMatrices.set(l,i.par*16)}}let o=a(i.g,Zu[i.mat]);if(o.castShadow=o.receiveShadow=!0,i.fg){let l=a(i.fg,Hc);l.layers.set(1),l.renderOrder=2,e.userData.fx=l}return n.forEach(l=>{l.userData.p0=l.position.clone(),l.userData.r0=l.rotation.clone()}),Object.assign(e.userData,{parts:t,body:o,at:i.at,tris:i.tris,fxTris:i.fxTris}),e}var lo=[-1,1],Gc=Math.PI;function $u(i,{team:e}){let t=new Ot;t.shadow(0,0,3.1,4.3,.8),t.throwLight(i.lamp,i.lampThrow,-1.55,3.3,2.6,9),t.throwLight(i.lamp,i.lampThrow,1.55,3.3,2.6,9),t.pool(i.tail,i.tailPool,0,-4.1,2.6,1.3);for(let a of lo){t.side("rubber",ce.rubber,[[-3.15,.5],[-2.8,.08],[2.45,.08],[3.25,.62],[3.3,.95],[2.95,1.2],[-3.05,1.2],[-3.3,.9]],Math.min(a*1.3,a*2.06),Math.max(a*1.3,a*2.06),.05);for(let o of[2.7,-2.68]){t.bone("link"+(o>0?"F":"R")+(a<0?"L":"R"),"root",a*1.68,.7,o);for(let l=0;l<7;l++)t.push(a*1.68,.7,o,0,l/7*Gc*2).cbox("dark",i.steel,0,.53,0,.8,.13,.2,0).pop()}t.on("root")}t.bone("hull","root",0,.55,0);for(let a of lo)[[-2.42,1.5],[-.86,1.5],[.7,1.5],[2.22,1.42]].forEach(([o,l],c)=>{let h=a<0&&c===2;t.push(a*2.2,h?.5:.42,o,0,h?.05:0,a*(h?.2:.07)).plan("paint",c%2?i.hullDark:i.hull,Wt(-.05,.05,-l/2,l/2),[[0,0],[.8*i.skirt,0],[.86*i.skirt,.02]]).pop()}),t.plan("paint",i.hullDark,[[a*1.25,-2.95],[a*2.2,-2.95],[a*2.2,2.4],[a*1.98,2.86],[a*1.25,2.86]],[[1.18,0],[1.27,0],[1.3,.04]]),t.cbox("dark",i.metal,a*1.68,1.28,2.62,.46,.3,.4,.06),t.cbox("glow",i.lamp,a*1.68,1.36,2.83,.3,.15,.04,0),t.halo(i.lamp,i.lampHalo,a*1.68,1.43,2.94,.5,.003),t.cbox("glow",i.tail,a*1.85,1.3,-2.94,.26,.1,.05,0),t.cbox("paint",i.hullDark,a*1.8,1.28,-2.1,.62,.3,1.35,.05);t.side("paint",[i.deep,i.hull,i.deep],[[-3.05,.45],[2.5,.45],[3.42,.98],[3.3,1.16],[1.75,1.62],[-2.7,1.62],[-3.25,1.35]],-1.32,1.32,.1),t.cbox("paint",i.hull,1.86,1.28,.55,.5,.22,1.5,.04);for(let a=-2;a<=2;a++)t.push(a*.37,1.42,2.42,0,.285).cbox("dark",i.metal,0,0,0,.3,.12,.42,.03).pop();for(let a of lo)t.push(a*.92,1.06,3.38,0,1.2).cbox("dark",i.steel,0,-.05,0,.14,.16,.22,0).pop();t.push(-.72,1.62,1.28).lathe("paint",[i.deep,i.hullDark],[[.34,0],[.34,.08],[0,.1]],9).pop(),t.cbox("dark",ce.pitch,.62,1.6,1.25,.95,.03,.62,0);for(let a=0;a<4;a++)t.push(.62,1.63,1.02+a*.155,0,-.5).cbox("dark",i.steel,0,0,0,.9,.02,.09,0).pop();t.tube("dark",i.metal,[-1.5,1.34,2.5],[-1.62,1.34,-1.4],.045,.045,4),t.cbox("dark",ce.pitch,0,1.45,-3.02,1.9,.16,.3,0);let n=-.85;t.bone("turret","hull",0,1.62,n),t.push(0,1.62-1.62*i.turret,n,0,0,0,i.turret),t.push(0,1.58,0).lathe("dark",ce.pitch,[[1.35,0],[1.35,.16]],14).pop();let s=[[-.72,1.72],[-1.52,.62],[-1.6,-1.15],[-1.12,-1.85],[1.12,-1.85],[1.6,-1.15],[1.52,.62],[.72,1.72]];t.plan("paint",[i.hullDark,i.hull,i.hull],s,[[1.7,.3],[1.98,0],[2.38,.22],[2.44,.3]],{cap:i.hull});let r=[[-.98,.82],[-1.2,.4],[-1.22,-1],[-.82,-1.5],[.82,-1.5],[1.22,-1],[1.2,.4],[.98,.82]].map(zs(i.teamArea,0,-.34));t.plan("paint",e,r,[[2.43,0],[2.49,.03]]),t.plan("paint",i.hullDark,[[-.8,.72],[.8,.72],[.5,1.3],[-.5,1.3]],[[2.42,0],[2.56,.05]]),t.push(-.5,2.44,-1).lathe("dark",[i.metal,i.hullDark,i.deep],[[.36,0],[.34,.18],[.25,.24],[0,.24]],9).pop(),t.cbox("paint",i.hullDark,0,2.46,-.12,2.1,.05,.1,0),t.cbox("dark",i.metal,1.16,2.2,.42,.36,.42,.5,.05),t.push(1.16,2.6,.5,0,Gc/2+.1).lathe("dark",[i.metal,i.steel],[[.13,-.2],[.17,.1],[.14,.13]],7).pop(),t.push(1.16,2.6,.5,0,Gc/2+.1).lathe("glow",i.lamp,[[.14,.11],[0,.12]],7).pop();for(let a of lo)t.push(a*1.55,2,.35,-a*.55,0,0).cbox("dark",i.metal,0,0,0,.2,.26,.5,.04).pop();t.cbox("dark",i.deep,0,1.92,-2.12,2,.34,.5,.04),t.tube("cloth",i.cloth,[-.92,2.36,-2.1],[.5,2.36,-2.1],.2,.2,7),t.cbox("cloth",i.hullDark,.8,2.24,-2.12,.4,.26,.42,.06),t.tube("dark",i.metal,[-1.2,2.35,-1.55],[-1.36,4.3,-2.1],.022,.01,3),t.bone("gun","turret",0,2.04,1.1),t.cbox("dark",i.metal,0,1.76,1.55,1.66,.56,.62,.1);for(let a of lo)t.bone(a<0?"barrelL":"barrelR","gun",a*.45,2.05,1.7),t.push(a*.45,2.05,1.75,0,Gc/2).lathe("metal",[i.hull,i.hull,i.steel,i.steel,i.steel,i.metal,i.steel,ce.pitch],[[.25,0],[.23,1.45],[.15,1.5],[.13,4.1],[.23,4.14],[.23,4.75],[.17,4.8],[0,4.7]].map(([o,l])=>[o*i.gunThick,l*i.gunLength]),7).pop();return t.pop(),t.occlude(.2).done("hard",{at:{muzzle:[0,0,4.9*i.gunLength*i.turret]}})}var Gi=[-1,1],Vc=Math.PI;function Ku(i,{team:e}){let t=new Ot;t.shadow(0,0,1.9,5,.8),t.throwLight(i.lamp,i.lampThrow,-.8,4.2,2.1,9),t.throwLight(i.lamp,i.lampThrow,.8,4.2,2.1,9),t.pool(i.warn,i.warnPool,0,-4.6,2.6,1.7),t.bone("hull","root",0,.75,0),t.cbox("dark",i.metal,0,.8,-.2,.95,.3,8,.04),t.side("paint",[i.deep,i.hull,i.deep],[[2.25,.82],[4.2,.82],[4.4,1.2],[4.32,1.72],[3.62,2.5],[2.5,2.58],[2.25,2.4]],-1.16,1.16,.1),t.loft("glass",ce.glassDark,[[[-.98,1.8,4.28],[.98,1.8,4.28],[.86,2.43,3.71],[-.86,2.43,3.71]],[[-.98,1.84,4.32],[.98,1.84,4.32],[.86,2.47,3.75],[-.86,2.47,3.75]]]);for(let l of Gi)t.plan("glass",ce.glassDark,[[l*1.1,2.75],[l*1.18,2.75],[l*1.18,3.65],[l*1.1,3.65]],[[1.75,0],[2.3,0]]),t.cbox("dark",i.metal,l*1.34,1.85,3.75,.16,.42,.1,0),t.cbox("glow",i.lamp,l*.82,1.08,4.4,.26,.16,.08,0),t.halo(i.lamp,i.lampHalo,l*.82,1.16,4.52,.5,.003),t.cbox("dark",i.metal,l*1,.62,4.3,.42,.28,.42,.05);t.cbox("dark",i.metal,0,.7,4.42,2.2,.3,.2,.05),t.plan("paint",e,Wt(-.8,.8,2.62,3.42,.1).map(zs(i.teamArea,0,3.02)),[[2.52,0],[2.6,.03]]),t.cbox("dark",i.deep,0,2.5,2.44,1.5,.14,.16,.03),t.cbox("dark",i.deep,0,1.08,.55,1.9,.14,3.1,.03),t.push(-.32,1.22,.95).lathe("rubber",[ce.rubber,ce.rubber,i.steel],[[.6,0],[.6,.24],[.4,.33],[0,.24]],11).pop();for(let l of Gi)t.tube("dark",i.metal,[l*.98,1.1,1.95],[l*.98,2.75,1.9],.1,.09,6,!0,ce.pitch);t.push(-1,.72,.15,0,Vc/2).lathe("metal",[i.hullDark,i.metal],[[.32,0],[.32,1.7],[0,1.72]],9).pop(),t.push(-1,.72,.15,0,Vc/2).lathe("metal",i.metal,[[0,0],[.32,0]],9).pop(),t.cbox("paint",i.hullDark,1,.72,1,.52,.62,1.6,.05),t.cbox("cloth",i.cloth,.72,1.22,-.3,.55,.34,.8,.07),t.cbox("paint",i.hull,.78,1.22,1.25,.55,.3,.6,.05);for(let l of Gi)t.plan("paint",i.hullDark,[[l*.72,-3.75],[l*1.36,-3.55],[l*1.36,-.85],[l*.72,-.65]],[[1.3,0],[1.38,0],[1.42,.04]]),t.cbox("glow",i.tail,l*1.08,1.12,-4.12,.2,.1,.05,0),t.push(l*1.05,.3,-4,0,0,l*.12).cbox("dark",i.steel,0,0,0,.16,1,.18,0).pop(),t.cbox("dark",i.metal,l*1.12,.2,-4,.4,.1,.4,.03);t.push(0,1.05,-2.3).lathe("dark",[ce.pitch,i.metal],[[.95,0],[.95,.22],[.7,.3]],12).pop(),[3.05,-1.45,-2.95].forEach((l,c)=>Gi.forEach(h=>{t.bone("wheel"+c+(h<0?"L":"R"),"root",h*1,.63,l);let u=h*(c?.82:.95);t.push(u,.63,l,0,0,-h*Vc/2).lathe("rubber",[ce.rubber,ce.rubber,i.metal],[[.63,0],[.63,.34],[.46,.42],[0,.34]],10).cbox("dark",i.steel,0,.34,0,.16,.07,.8,0).pop()})),t.bone("launcher","hull",0,1.35,-2.3),t.cbox("dark",i.deep,0,1.32,-2.75,1.5,.5,1.5,.08);for(let l of Gi)t.side("dark",i.metal,[[-3.75,1.4],[-2.2,1.4],[-2.9,2.3],[-3.6,2.3]],Math.min(l*.8,l*.98),Math.max(l*.8,l*.98));for(let l of Gi)t.tube("metal",i.steel,[l*.55,1.75,-2.25],[l*.55,3,-1.35],.09,.07,5);t.bone("box","launcher",0,1.8,-3.3),t.push(0,1.8-1.8*i.box,-3.3+3.3*i.box,0,0,0,i.box);let n=-4.05,s=-.35,r=1.32,a=1.55;t.side("paint",i.hullDark,[[n,a],[s-.1,a],[s-.1,a+1.42],[n,a+1.42]],-r,r,.07);for(let l of Gi)t.cbox("paint",i.hull,l*(r+.02),a+.5,-2.6,.1,.4,2.2,.03);t.plan("paint",e,Wt(-1.08,1.08,-3.75,-1.95,.16).map(zs(i.teamArea,0,-2.85)),[[a+1.39,0],[a+1.45,.03]]);for(let l of Gi)t.cbox("dark",i.metal,l*.98,a+1.4,-1.2,.12,.09,1.1,.02);t.cbox("dark",ce.pitch,0,a+.1,s-.16,2.42,1.22,.1,0),t.cbox("dark",i.metal,0,a-.06,s-.62,2.78,1.56,.2,.05);let o=[];[5,4,5].forEach((l,c)=>{for(let h=0;h<l;h++)o.push([(h-(l-1)/2)*.49,a+.29+c*.42])});for(let[l,c]of o)t.push(l,c,s-.1,0,Vc/2).lathe("dark",[i.steel,ce.pitch],[[.235*i.tube,.1],[.175*i.tube,.13],[0,-.02]],6,{off:.5}).pop();t.cbox("dark",ce.pitch,0,a+.12,n-.06,2.2,1.15,.1,0);for(let l of Gi)t.cbox("dark",i.metal,l*1.05,a+1.4,n+.16,.26,.07,.26,0),t.push(l*1.05,a+1.46,n+.16).lathe("glow",i.warn,[[.1,0],[.09,.13],[0,.17]],6).pop(),t.halo(i.warn,i.warnHalo,l*1.05,a+1.55,n+.16,.45,.003);return t.pop(),t.occlude(.2).done("hard",{rest:{box:[-.5,0,0]},at:{muzzle:[0,.45*i.box,3.1*i.box],breech:[0,.45*i.box,-1.1*i.box]}})}var t0=[-1,1];var co=[[-1.05,1.5,1],[1.15,1.35,1],[-2.2,.1,0],[2.3,-.1,0],[-.75,-1.25,0],[1,-1.5,0]];function Ju(i,{team:e}){let t=new Ot;return co.forEach(([n,s],r)=>{let a=r===4,o="m"+r;t.push(n,0,s,0,0,0,i.size),t.bone(o,"root",0,0,0),t.shadow(0,0,.85,.85,.6),t.pool(i.lantern,i.lanternPool,0,-.3,1.7,1.7),t.bone(o+"body",o,0,0,0);for(let l of t0){let c=l<0?"L":"R";t.bone(o+"thigh"+c,o+"body",l*.13,.9,0),t.loft("cloth",i.deep,[Wt(l*.13-.1,l*.13+.1,-.12,.12),Wt(l*.14-.08,l*.14+.08,-.09,.1)].map((h,u)=>h.map(([f,d])=>[f,u?.46:.96,d])),{cap:!1}),t.bone(o+"shin"+c,o+"thigh"+c,l*.14,.48,0),t.loft("cloth",i.deep,[Wt(l*.14-.08,l*.14+.08,-.09,.09),Wt(l*.15-.06,l*.15+.06,-.07,.07)].map((h,u)=>h.map(([f,d])=>[f,u?.1:.5,d])),{cap:!1}),t.cbox("rubber",ce.pitch,l*.15,0,.05,.15,.13,.32,0)}t.bone(o+"torso",o+"body",0,.92,0),t.loft("cloth",i.hullDark,[Wt(-.19,.19,-.13,.13),Wt(-.24,.24,-.15,.16)].map((l,c)=>l.map(([h,u])=>[h,c?1.2:.86,u])),{cap:!1}),t.plan("cloth",[i.hullDark,e],Wt(-.42*i.cape,.42*i.cape,-.33,.25,.15),[[.98,-.04],[1.53-.25*i.teamBand,.05],[1.53,.21]],{cap:i.hullDark}),t.cbox("cloth",i.cloth,0,.98,-.36,.42,.44,.24,.06),t.push(0,0,.02).lathe("dark",[ce.humanSkin,i.metal,i.hullDark],[[.11,1.5],[.21,1.67],[.19,1.82],[0,1.91]],6).pop(),t.tube("dark",i.metal,[0,1.36,-.4],[0,1.78,-.5],.02,.02,3),t.cbox("glowS",i.lantern,0,1.58,-.56,.13,.17,.13,0),t.cbox("dark",ce.pitch,0,1.75,-.56,.16,.04,.16,0),t.halo(i.lantern,i.lanternHalo,0,1.66,-.56,i.lanternSize,.0045),a&&t.tube("dark",i.steel,[-.18,1.4,-.42],[-.3,3,-.6],.016,.01,3),t.bone(o+"arms",o+"torso",0,1.36,.05);for(let l of t0){let c=l<0?[-.02,1.22,.62]:[.14,1.18,.3],h=[l*.36,1.1,.2];t.tube("cloth",i.hullDark,[l*.3,1.4,.02],h,.09,.075,4),t.tube("cloth",i.hullDark,h,c,.075,.055,4)}t.cbox("dark",i.metal,.1,1.2,.42,.075,.13,.85,0),t.tube("dark",ce.pitch,[.1,1.28,.8],[.1,1.28,1.3],.03,.025,3),t.pop()}),t.occlude(.13,.8).done("hard",{at:{size:i.size}})}var n0=[-1,1],ho=Math.PI;function ju(i,{team:e}){let t=i.ductOut,n=i.duct,s=new Ot;s.bone("ground","root",0,0,0),s.shadow(0,0,4.4,2.6,.5),s.pool(i.beam,i.beamPool,0,2.2,4.4,4.4),s.bone("body","root",0,0,0);let r=(a,o,l,c,h=.32)=>{let u=c-l,f=l+u*.5;return[[-o*.55,l,a],[o*.55,l,a],[o,f-u*h*.5,a],[o,f+u*h*.35,a],[o*.5,c,a],[-o*.5,c,a],[-o,f+u*h*.35,a],[-o,f-u*h*.5,a]]};s.loft("paint",[i.hullDark,i.hull,i.hull,i.hullDark,i.hullDark,i.metal],[r(3.15,.16,-.42,-.12),r(2.7,.42,-.62,.12),r(1.5,.66,-.75,.66),r(-.3,.74,-.7,.78),r(-1.7,.5,-.42,.6),r(-2.5,.2,0,.42),r(-6.4,.09,.22,.4)]),s.loft("glass",ce.glassDark,[[[-.24,.12,2.72],[.24,.12,2.72],[.45,.24,2.3],[.33,.72,1.5],[-.33,.72,1.5],[-.45,.24,2.3]],[[-.18,.22,2.6],[.18,.22,2.6],[.36,.36,2.2],[.25,.84,1.42],[-.25,.84,1.42],[-.36,.36,2.2]]]),s.plan("paint",e,[[-.3,.95],[.3,.95],[.36,-.9],[.12,-1.9],[-.12,-1.9],[-.36,-.9]].map(zs(i.teamArea,0,-.4)),[[.74,0],[.84,.05]]),s.cbox("dark",ce.pitch,0,.83,.55,.36,.1,.5,.02);for(let a of n0){let o=a*t;s.loft("paint",i.hullDark,[[-.55,.1,-.25,.1],[.55,.1,.55,.1]].map((l,c)=>{let h=c?a*.95:a*.5;return[[h,.05,.8-c*.25],[h,.38,.6-c*.2],[h,.38,-.75+c*.2],[h,.05,-.9+c*.25]]}),{cap:!1}),s.push(o,0,0),s.bone(a<0?"ductL":"ductR","body",0,0,0),s.lathe("paint",[i.hullDark,i.hull,e,i.deep,ce.pitch],[[n-.14,-.34],[n,.02],[n-.05,.36],[n-.27,.46],[n-.36,.3],[n-.3,-.34]],22);for(let l=0;l<3;l++){let c=l*2*ho/3+(a>0?.5:-.5)+ho/2;s.tube("dark",i.metal,[0,-.12,0],[Math.cos(c)*(n-.3),-.12,Math.sin(c)*(n-.3)],.06,.05,4)}s.lathe("dark",[i.metal,i.metal],[[.26,-.3],[.3,.1]],8),s.cbox("glow",a<0?ce.navRed:ce.navWhite,a*(n+.02),.02,0,.1,.14,.24,0),s.halo(a<0?ce.navRed:ce.navWhite,i.navHalo,a*(n+.1),.09,0,.4,.003),s.pop(),s.bone(a<0?"rotorL":"rotorR",a<0?"ductL":"ductR",o,.16,0),s.push(o,.16,0);for(let l=0;l<4;l++){let c=l*ho/2;s.push(0,0,0,c),s.loft("dark",i.metal,[[[.2,.09,-.1],[.2,.13,-.1],[.2,0,.14],[.2,-.04,.14]],[[n-.4,.05,-.17],[n-.4,.08,-.17],[n-.4,0,.16],[n-.4,-.03,.16]]]),s.pop()}s.lathe("dark",[i.steel,e],[[.3,-.02],[.24,.2],[0,.3]],8),s.decal(4,ce.rotorBlur,.1,0,.1,0,n-.32,n-.32),s.pop(),s.on("body"),s.push(a*.1,.3,-6.05,0,0,-a*.75).loft("paint",i.hull,[[[-.03,0,.45],[.03,0,.45],[.03,0,-.4],[-.03,0,-.4]],[[-.03,1.25,-.25],[.03,1.25,-.25],[.03,1.25,-.75],[-.03,1.25,-.75]]]).pop(),s.push(a*.82,-.62,-.55,0,ho/2).lathe("dark",[i.metal,i.hullDark,ce.pitch],[[0,0],[.2,.1],[.22,1.5],[0,1.45]],7).pop()}s.cbox("dark",ce.pitch,0,-.86,1.15,.4,.16,.4,0),s.push(0,-.84,1.15,0,ho).lathe("glow",i.beam,[[.17,0],[.15,.08],[0,.1]],8).pop(),s.bone("gun","body",0,-.62,2.1),s.push(0,-.95,2.1).lathe("dark",[ce.pitch,i.metal,i.metal],[[0,0],[.2,.04],[.26,.2],[.2,.36]],8).pop();for(let a of n0)s.tube("metal",i.steel,[a*.09,-.8,2.2],[a*.09,-.8,3.9],.055,.045,5,!0,ce.pitch);return s.bone("beam","root",0,-.8,1.15),s.shaft(i.beam,i.beamShaft,[0,-.8,1.15],[0,-1.8,1.15],.14,1,18),s.occlude(.2).done("hard",{at:{muzzle:[0,-.18,1.9]}})}var Qu=[-1,1];function ef(){let i=new Ot,e=ce.bruteSkin,t=ce.bruteCloth;i.shadow(0,.15,1.7,1.35,.78),i.bone("hips","root",0,1.02,-.2).bone("spine","hips",0,1.2,-.15).bone("head","spine",0,1.95,.5);for(let s of Qu){let r=s<0?"L":"R",a=s<0?1:1.12;i.bone("arm"+r,"spine",s*.8,1.98,.15).bone("fore"+r,"arm"+r,s*1.12*a,1.2,.38).bone("thigh"+r,"hips",s*.3,1,-.2).bone("shin"+r,"thigh"+r,s*.4,.55,-.02)}let n=[["hips",[-.18,1.02,-.24],[.18,1.02,-.24],.3,.3],["spine",[0,1.2,-.1],[0,1.5,.05],.4,.42,{sq:[1.15,1,1]}],["spine",[-.36,2,-.16],[.36,2.02,-.16],.47,.47],["spine",[0,2.3,-.3],[0,1.75,-.42],.3,.28],["head",[0,1.92,.5],[0,1.88,.8],.26,.21],["head",[0,1.88,.92],[0,1.72,1.04],.2,.15,{k:.07}]];for(let s of Qu){let r=s<0?"L":"R",a=s<0?1:1.12;n.push(["spine",[s*.3,1.74,.3],[s*.5,1.8,.24],.26,.26],["spine",[s*.25,2.28,.14],[s*.7,2.18,.08],.22,.26],["arm"+r,[s*.84,2.05,.1],[s*.86,2.02,.12],.37,.37],["arm"+r,[s*.92,1.75,.22],[s*1.04,1.4,.34],.26,.22],["fore"+r,[s*1.08*a,1.24,.38],[s*1.14*a,.92,.5],.2,.33*a],["fore"+r,[s*1.14*a,.92,.5],[s*1.14*a,.55,.62],.33*a,.25*a],["fore"+r,[s*1.12*a,.38,.72],[s*1.08*a,.34,.82],.28*a,.26*a]);for(let o=0;o<3;o++)n.push(["fore"+r,[s*(.9+o*.2)*a,.32,.98],[s*(.9+o*.2)*a,.16,.92],.13,.12,{k:.05}]);n.push(["thigh"+r,[s*.28,1,-.22],[s*.42,.58,.02],.27,.19],["shin"+r,[s*.42,.52,0],[s*.44,.16,-.16],.18,.13],["shin"+r,[s*.44,.1,-.14],[s*.5,.08,.22],.13,.11])}i.sculpt(n,{cell:.115,tris:540,k:.1,soft:.06,paint:(s,r,a)=>{let o=/hips|thigh|shin/.test(a)&&s.y>.26&&s.y<1.25,l=a.startsWith("fore")&&s.y<.5;return[o?t:l?ce.bruteFist:s.z<-.3&&Math.abs(s.x)<.28?ce.bruteBack:e,o?[.8,0,.04,0]:[.42,0,.09,0]]}}),i.on("head");for(let s of Qu)i.cbox("eye",ce.bruteEye,s*.085,1.915,1.1,.04,.03,.04,0),i.push(s*.07,1.7,1.17).lathe("bone",ce.bruteTooth,[[.03,0],[0,.1]],4).pop();return i.cbox("hide",ce.maw,0,1.68,1.1,.24,.07,.1,0),i.done("brute")}var i0=[-1,1],zb=(i,e,t)=>i+(e-i)*Math.max(0,t);function tf(){let i=new Ot,e=ce.spitSkin,t=[[.03,1.4,.2,.3],[-.13,1.18,.24,.27],[.16,1.1,.2,.22],[-.02,1,.3,.17],[0,2.02,.27,.2],[.06,1.9,.3,.17],[-.17,1.86,-.2,.17],[.16,1.64,-.24,.14]];i.shadow(0,0,.95,.85,.6),i.pool(ce.acid,.07,0,.4,2.3,2.3),i.bone("hips","root",0,1.04,0).bone("spine","hips",0,1.1,-.05).bone("head","spine",0,1.95,-.02);let n=[["hips",[-.1,1.02,-.05],[.1,1.02,-.05],.13,.13],["spine",[0,1.1,-.08],[0,1.85,-.12],.13,.15],["spine",[-.3,1.84,-.08],[.3,1.84,-.08],.1,.1],["head",[0,1.95,-.05],[0,2.3,.06],.09,.1,{k:.06}],["head",[0,2.36,.06],[0,2.4,.26],.13,.09,{k:.05}],["head",[0,2.26,.12],[0,2.24,.3],.07,.055,{k:.03}]];t.forEach(([r,a,o,l],c)=>n.push([c===4||c===5?"head":"spine",[r,a,o],[r,a-l*.25,o],l,l*1.05,{k:.07}])),i.sculpt(n,{cell:.075,tris:350,k:.09,soft:.06,paint:(r,a)=>{let o=0;for(let[l,c,h,u]of t){let f=Math.hypot(r.x-l,r.y-c+u*.12,r.z-h)/u;o=Math.max(o,1-Math.abs(f-1)*3.2)}return o=Math.max(0,o)*zb(.95,.5,a.y),[o>.35?ce.spitSac:e,[o>.35?.2:.48,0,.06,Math.min(.72,o)]]}});let s=(r,a,o,l,c)=>{i.on(r),i.tube("hide",e,a,o,l,c,5)};for(let r of i0){let a=r<0?"L":"R";i.bone("arm"+a,"spine",r*.34,1.84,-.08),i.bone("fore"+a,"arm"+a,r*.56,1.34,0),s("arm"+a,[r*.32,1.86,-.08],[r*.57,1.32,0],.085,.055),s("fore"+a,[r*.56,1.38,-.02],[r*.64,.78,.3],.062,.042),i.tube("hide",ce.spitClaw,[r*.64,.82,.28],[r*.66,.5,.46],.07,.01,4),i.bone("thigh"+a,"hips",r*.12,1.04,-.04),i.bone("shin"+a,"thigh"+a,r*.22,.56,.12),s("thigh"+a,[r*.11,1.06,-.05],[r*.22,.52,.13],.1,.065),s("shin"+a,[r*.22,.58,.12],[r*.22,.06,-.08],.068,.045),i.cbox("hide",ce.spitClaw,r*.2,0,.04,.12,.08,.3,0)}i.on("head");for(let r of i0)i.cbox("eye",ce.spitEye,r*.06,2.42,.33,.035,.03,.03,0);return i.on("spine"),i.halo(ce.acid,.13,0,1.5,.3,1,.006),i.done("spitter",{at:{muzzle:[0,.5,.3]}})}var Wc=[-1,1],s0=Math.PI;function nf(i){let e=new Ot,t=Pt(11),n=i.hide,s=i.hideTop;e.push(0,0,0,0,0,0,i.size),e.shadow(0,-.3,5.4,6,.85),e.bone("floor","root",0,0,6),e.pool(i.fire,i.firePool,0,6,5.4,5.4),e.bone("hips","root",0,3.2,-3).bone("spine","hips",0,3.4,-2.6).bone("chest","spine",0,4.4,-.8).bone("head","chest",0,6.4,1.3).bone("jaw","head",0,6.05,2.1);for(let c of Wc){let h=c<0?"L":"R";e.bone("arm"+h,"chest",c*2.5,5.6,1).bone("fore"+h,"arm"+h,c*3.6,3.1,2).bone("hand"+h,"fore"+h,c*3.8,1,3).bone("thigh"+h,"hips",c*1.6,3.1,-3).bone("shin"+h,"thigh"+h,c*2.4,1.6,-2.2)}let r=[["hips",[-.9,3.3,-3.3],[.9,3.3,-3.3],1.45,1.45],["spine",[0,3.9,-2.6],[0,4.9,-1.2],1.7,2.1,{sq:[1.3,1,1]}],["chest",[0,4.9,-.4],[0,4.5,1.9],2.1,1.75,{sq:[1.25,1,1]}],["chest",[-1.1,6.2,-1.1],[1.2,6.5,-.5],1.85,1.7],["head",[0,6.5,.8],[0,6.75,1.9],1.1,.8],["head",[0,6.75,2.1],[0,6.35,3.2],.76,.42,{k:.3}],["jaw",[0,5.95,2.3],[0,5.55,3.15],.42,.26,{k:.15}]];for(let c of Wc){let h=c<0?"L":"R",u=c<0?1.08:1;r.push(["arm"+h,[c*2.5,5.85,.6],[c*3.5,3.3,1.9],1.4*u,.95*u],["fore"+h,[c*3.6,3.1,2],[c*3.8,1.3,2.9],.92*u,1.12*u],["hand"+h,[c*3.8,.8,3],[c*3.7,.6,4.1],.95*u,.62*u],["thigh"+h,[c*1.6,3.1,-3],[c*2.4,1.7,-2.2],1.2,.8],["shin"+h,[c*2.4,1.6,-2.2],[c*2.3,.55,-3],.75,.55],["shin"+h,[c*2.3,.45,-3],[c*2.45,.38,-1.9],.5,.42])}let a=i.wound,o=[[[0,6.05,2.5],[0,5,3.35],.5*a,.85*a],[[0,5,3.35],[0,3.1,3.7],.85*a,.4*a]];e.sculpt(r,{cell:.27,tris:i.tris,k:.5,ck:.3,cut:o,lump:i.lump,lumpF:1.35,soft:.3,paint:(c,h,u,f)=>{let d=/arm|fore|hand|hips|thigh|shin/.test(u),m=Math.max(0,1-Math.max(0,f)/(u==="chest"?1.5:.8));return d?[h.y>.5?s:n,[.46,0,.16,0]]:[h.y>.5&&f>1?s:n,[.34,0,.16,m>.85?1:m*.5]]}}),e.on("chest"),[-.78,-.27,.24,.74].forEach((c,h)=>{let u=[c*.8,5.85,3],f=[c*1.12,4.75,3.86-Math.abs(c)*.3],d=[c*.95,3.25,3.5-Math.abs(c)*.2];e.tube("bone",i.rib,u,f,.15,.12,4),h===2?e.tube("bone",i.rib,d,[c*1.5,3.95,4.05],.13,.03,4):e.tube("bone",i.rib,f,d,.12,.15,4)}),e.on("head");for(let c of Wc)for(let h=0;h<2;h++)e.push(c*(.16+h*.08),6.1,3.35-h*.4,0,s0).lathe("bone",i.tooth,[[.08,0],[0,.34]],4).pop();e.on("jaw");for(let c of Wc)for(let h=0;h<2;h++)e.push(c*(.14+h*.08),5.72,3.2-h*.4).lathe("bone",i.tooth,[[.07,0],[0,.34]],4).pop();[["chest",-.9,7,-.9,-.35,-.5,4.6],["chest",.8,7.1,-.7,.3,-.35,5.2],["chest",0,7.2,-.1,-.05,.1,4.2],["chest",1.6,6.8,.1,.6,.05,3.9],["chest",-1.7,6.8,.2,-.62,.1,4.4],["chest",-.2,6.5,-1.9,-.1,-.9,4.3],["chest",1.2,6.3,-1.7,.45,-.85,3.8],["chest",-1.4,6.2,-1.6,-.6,-.75,3.6],["armL",-2.8,6.8,.7,-.95,.1,3.7],["armR",2.8,6.8,.6,.9,.2,4.1],["armR",3.2,6.4,1.2,1.15,.55,2.9],["spine",.4,5.4,-3,.2,-1.05,3.4],["spine",-.7,5.2,-3,-.35,-1.2,3]].slice(0,i.lamps).forEach(([c,h,u,f,d,m,g],p)=>{e.on(c);let x=g*i.lampLength,v=[h+d*x*.62,u+x*.86,f+m*x*.62],b=[h-d*.9,u-1.1,f-m*.9],_=t()*6.28,E=1.15+t()*.5,T=[v[0]+Math.cos(_)*E,v[1]+(p%3?.15:-.7),v[2]+Math.sin(_)*E];e.tube("dark",p%4?i.pole:i.poleRust,b,v,.15*i.lampThick,.1*i.lampThick,4),e.tube("dark",i.pole,v,T,.09*i.lampThick,.07*i.lampThick,4),e.push(...T,-_+s0/2,0,0).cbox("dark",i.lampHead,0,-.12,.35,.5,.22,1.15,0).pop()});for(let[c,h,u]of[[[-2.6,9.3,.4],[-1.6,7.6,-.2],[-.2,10.4,0]],[[1.6,10.6,-1.6],[2.2,8,-1],[4.6,9.4,1]]]){e.on("chest");let f=d=>c.map((m,g)=>m*(1-d)**2+2*h[g]*d*(1-d)+u[g]*d*d);for(let d=0;d<4;d++)e.tube("dark",i.cable,f(d/4),f((d+1)/4),.05,.05,3)}return e.done("boss",{at:{muzzle:[0,-.5*i.size,2.1*i.size],fire:i.fire}})}var qc=[-1,1],uo=Math.PI,Xc=ce.flood;function sf(i,{w:e,st:t}){let n=new Ot,s=Pt(71),r=e/2,a=t===2?e*.24:t===1?1.5:0,o=t===1?-e*.1:0,l=(m,g=.5)=>a&&Math.abs(m-o)<a+g-.5,c=[ce.sandA,ce.sandB,ce.sandC],h=(m,g,p,x=0,v=0)=>n.scaled(m,g,p,.92,.95,.56,b=>b.lathe("cloth",s.pick(c),[[.44,0],[.5,.12],[.38,.27],[0,.31]],6),x+s.range(-.1,.1),v),u=(m,g,p,x,v,b=0)=>{n.push(m,b,g,p,x,v).side("conc",ce.jersey,[[-.36,0],[.36,0],[.34,.22],[.15,.42],[.11,1],[-.11,1],[-.15,.42],[-.34,.22]],-1.15,1.15,.03),n.cbox("paint",ce.hazard,0,.62,.13,.5,.16,.05,0),n.cbox("paint",ce.hazardPale,.5,.62,.13,.5,.16,.05,0),n.cbox("paint",ce.hazardPale,-.5,.62,.13,.5,.16,.05,0),n.pop()},f=Math.floor(e/2.55);for(let m=0;m<f;m++){let g=(m-(f-1)/2)*2.55,p=l(g,1.2);if(t===2&&p){m%2&&u(g*1.1,-1.6-s()*1.5,s.range(-1,1),uo/2*.98,0,.35);continue}if(t===1&&p){u(g+.2,.1,.75,.25,0);continue}u(g,1.25,t?s.range(-.16,.16):s.range(-.03,.03),0,0)}for(let m=0;m<4;m++)for(let g=-r+.6+m%2*.42;g<r-.4;g+=.86){let p=Math.abs(g)>r*.52?4:Math.abs(g)>r*.2?3:2;if(!(m>=p||g>r*.22&&g<r*.22+4.6)){if(l(g,m*.5)){(t===1?s()<.5:s()<.35)&&h(g+s.range(-1,1),0,s.range(-2.6,2.4),s()*3);continue}t===1&&m===p-1&&s()<.45||(h(g,m*.27,.1+s.range(-.05,.05)),m===0&&h(g+.3,0,-.5))}}let d=r*.22+2.35+(t===2?1.6:0);n.push(d,0,t===2?-1.3:-.1,uo/2+(t?.3:.06)+(t===2?.6:0),t===1?.06:0,t?-.12:0),n.side("paint",[ce.wreckDark,ce.wreck,ce.wreckDark],[[-2.15,.38],[2.1,.38],[2.2,.7],[2.05,.95],[.95,1.06],[-1.75,1.08],[-2.2,.95]],-.92,.92,.08),n.plan("glass",ce.glassDark,Wt(-.8,.8,-1.6,.85),[[1.05,0],[1.42,.2]]),n.plan("paint",ce.wreck,Wt(-.62,.62,-1.42,.5,.1),[[1.4,0],[1.5,.04]]),n.cbox("dark",ce.wreckRust,0,1,1.45,1.3,.06,.9,0);for(let m of qc)for(let g of[-1.35,1.35])n.push(m*.7,.33,g,0,0,-m*uo/2).lathe("rubber",[ce.rubber,ce.steel],[[.34,0],[.34,.22],[0,.2]],8).pop();for(let m of qc)n.cbox("dark",ce.steel,m*.68,.62,2.12,.34,.16,.08,0),n.cbox("dark",ce.wreckTail,m*.72,.68,-2.14,.3,.14,.08,0);n.pop();for(let m of[-r*.62,-r*.02,r*.6]){if(t===2&&Math.abs(m)<r*.3)continue;let g=t?s.range(-.8,.8):0;n.push(m+g,.62,3.1+g*.4,s.range(0,1.5),t?s.range(-.5,.5):0);for(let[p,x]of[[[-.7,-.6,-.4],[.7,.6,.4]],[[.7,-.6,-.4],[-.7,.6,.4]],[[0,-.5,.8],[0,.6,-.8]]])n.tube("metal",ce.crossRust,p,x,.09,.09,4,!0);n.pop()}for(let m=-r+.4;m<r-.5;m+=.28*.5){if(l(m,.9))continue;let g=E=>{let T=E/.75*uo*2,y=t?.15*Math.sin(E*2):0;return[E+.1*Math.sin(T*2),1.34+y+Math.cos(T)*.36,1.3+Math.sin(T)*.36]},p=g(m),x=g(m+.14),v=.016,b=p.map((E,T)=>new k(...p)),_=[new k(...p),new k(...x),new k(x[0],x[1]+v,x[2]+v),new k(p[0],p[1]+v,p[2]+v)];n.emit("metal",[[_[0],_[1],_[2],ce.wire],[_[0],_[2],_[3],ce.wire],[_[0],_[2],_[1],ce.wire],[_[0],_[3],_[2],ce.wire]])}if(t<2)for(let[m,g]of[[-r*.36,-1.35],[-r*.36+.75,-1.5]])n.push(m,t?.3:0,g,.4,t&&m<-r*.33?uo/2:0).lathe("metal",[ce.drumRust,ce.drumRustLight,ce.drumRust,ce.drumLid],[[.3,0],[.3,.42],[.32,.45],[.3,.88],[0,.86]],9).pop();for(let m of qc){let g=t===2||t===1&&m<0,p=t===2?m<0?1.35:.5:t===1&&m<0?.22:0;n.push(m*(r-.1),0,-.55,0,t===2&&m<0?-p:0,t===2&&m<0?0:m*p),n.cbox("conc",ce.mastFoot,0,0,0,.7,.3,.7,.05),n.tube("dark",ce.gunmetal,[0,.3,0],[0,5.5,0],.1,.075,6),n.cbox("dark",ce.gunmetal,0,5.4,0,1.5,.1,.1,0);for(let x of qc)n.push(x*.45,5.45,.06,0,.5).cbox("dark",ce.gunmetal,0,0,0,.66,.46,.24,.05),n.cbox(g?"glass":"glow",g?ce.glassDark:Xc,0,.05,.13,.54,.34,.03,0),n.pop();g||(n.halo(Xc,.8,0,5.65,.35,1.3,.007),n.shaft(Xc,.07,[0,5.6,.3],[-m*e*.16,.2,17],.5,5,16)),n.pop(),g||n.throwLight(Xc,.13,m*r*.6,3,r*.75,24)}if(n.shadow(0,.4,r+.6,2.4,t===2?.3:.55),t===2)for(let m=0;m<26;m++){let g=s.range(-r*.8,r*.8);n.push(g,0,s.range(-3,3.2),s()*3,s.range(-.3,.3)).cbox(s()<.6?"conc":"dark",s.pick([ce.debrisA,ce.debrisB,ce.debrisC]),0,0,0,s.range(.15,.55),s.range(.08,.28),s.range(.15,.5),0).pop()}return n.occlude(.25,.7).done()}var Hb=[-1,1],Gb=Math.PI,Vb=ce.relayLit,Wb=ce.relayOut;function rf(){let i=new Ot,e=ce.boxGrey,t=ce.boxGreyDark;i.shadow(0,0,1.2,.9,.6),i.cbox("conc",ce.boxPlinth,0,0,0,1.5,.18,.85,.03),i.cbox("paint",[e,t],0,.18,0,1.25,1.4,.58,.05),i.plan("paint",t,Wt(-.7,.7,-.36,.4),[[1.56,0],[1.62,0],[1.7,.12]],{cap:e});for(let n of Hb){i.cbox("paint",ce.boxDoor,n*.3,.3,.3,.54,1.16,.03,0);for(let s=0;s<3;s++)i.cbox("dark",ce.pitch,n*.3,1.12+s*.08,.32,.34,.03,.02,0)}i.cbox("metal",ce.steel,.07,.8,.33,.05,.22,.05,0),i.cbox("paint",ce.boxSign,-.3,.62,.32,.2,.2,.012,0),i.push(.95,0,-.05).lathe("dark",[ce.gunmetal,ce.gunmetal,ce.gunmetal],[[.17,0],[.17,.3],[.07,.38],[.055,4.7]],7).pop(),i.tube("dark",ce.gunmetal,[.95,.5,-.05],[.6,.5,-.05],.05,.05,5),i.push(.95,4.7,-.05).lathe("dark",ce.gunmetal,[[.05,0],[.2,.06],[.2,.1]],8).pop(),i.push(.95,5.2,-.05).lathe("dark",[ce.gunmetal,ce.hullDeep],[[.27,0],[.08,.16],[0,.18]],8).pop();for(let n=0;n<4;n++){let s=n*Gb/2+.4;i.tube("dark",ce.gunmetal,[.95+Math.cos(s)*.2,4.78,-.05+Math.sin(s)*.2],[.95+Math.cos(s)*.2,5.22,-.05+Math.sin(s)*.2],.015,.015,3)}for(let[n,s]of[["lit",Vb],["dark",Wb]])i.bone(n,"root",.95,5,-.05),i.push(.95,4.8,-.05).lathe("glow",s,[[.13,0],[.16,.2],[.11,.4],[0,.42]],7).pop(),i.cbox("glow",s,.3,1.36,.325,.12,.05,.02,0),i.halo(s,n==="lit"?.9:.75,.95,5,-.05,1.2,.011),i.pool(s,.17,.7,.2,4,4,.2);return i.occlude(.14).done()}var r0=Math.PI;function af(i,{r:e,y:t}){let n=new Ot,s=(o,l)=>[Math.sin(o)*l,t+.03,Math.cos(o)*l],r=o=>new ve(ce.markAmber).multiplyScalar(o),a=(o,l,c,h,u,f=1)=>{for(let d=0;d<f;d++){let m=o+(l-o)*d/f,g=o+(l-o)*(d+1)/f;n.fxTri([s(m,c),s(g,c),s(g,h)],[[0,0],[0,0],[0,0]],6,u),n.fxTri([s(m,c),s(g,h),s(m,h)],[[0,0],[0,0],[0,0]],6,u)}};for(let o=0;o<30;o++){let l=o/30*r0*2,c=r0/30,h=.74;a(l-c,l+c,e,e+.16,r(.55),2);let u=c*h;a(l-u,l-u+.012,e+.5,e+2.6,r(.34)),a(l+u-.012,l+u,e+.5,e+2.6,r(.34)),a(l-u,l+u,e+2.6,e+2.72,r(.34)),n.fxTri([s(l-u*.4,e+1.3),s(l+u*.4,e+1.3),s(l,e+1.95)],[[0,0],[0,0],[0,0]],6,r(.22)),n.push(...s(l,e-.3),l).cbox("dark",ce.gunmetal,0,-.03,0,.34,.1,.2,0).cbox("glowS",ce.markAmber,0,.07,0,.2,.02,.09,0).pop()}return n.done()}var a0={id:"unit.anvil",note:"\u94C1\u7827\uFF1A\u5C65\u5E26\u70AE\u8F66\uFF0C\u5835\u8DEF\u53E3\u3002\u53C8\u5BBD\u53C8\u65B9\uFF0C\u957F\u70AE\u4F38\u51FA\u8F66\u5934\u3002",params:{hull:{name:"\u8F66\u4F53\u4E3B\u8272",color:"hullOlive"},hullDark:{name:"\u8F66\u4F53\u6697\u9762",color:"hullOliveDark"},deep:{name:"\u8F66\u4F53\u6700\u6697\u5904",color:"hullDeep"},metal:{name:"\u67AA\u70AE\u548C\u652F\u67B6",color:"gunmetal"},steel:{name:"\u88F8\u94A2",color:"steel"},cloth:{name:"\u5E06\u5E03",color:"canvas"},lamp:{name:"\u8F66\u706F",color:"headlight"},tail:{name:"\u5C3E\u706F",color:"tailRed"},turret:{name:"\u70AE\u5854\u5927\u5C0F",v:1,min:.7,max:1.4,step:.01},gunLength:{name:"\u70AE\u7BA1\u957F\u5EA6",v:1,min:.6,max:1.5,step:.01},gunThick:{name:"\u70AE\u7BA1\u7C97\u7EC6",v:1,min:.6,max:1.8,step:.01},skirt:{name:"\u4FA7\u88D9\u677F\u9AD8\u5EA6",v:1,min:.5,max:1.3,step:.01},teamArea:{name:"\u961F\u4F0D\u8272\u9762\u79EF",v:1,min:.4,max:1.6,step:.01},lampHalo:{name:"\u8F66\u706F\u5149\u6655\u4EAE\u5EA6",v:.7,min:0,max:2,step:.01},lampThrow:{name:"\u8F66\u706F\u7167\u5730\u4EAE\u5EA6",v:.34,min:0,max:1,step:.01},tailPool:{name:"\u5C3E\u706F\u7167\u5730\u4EAE\u5EA6",v:.07,min:0,max:.5,step:.01}}};var o0={id:"unit.rain",note:"\u8FDE\u67B7\uFF1A\u516D\u8F6E\u706B\u7BAD\u8F66\u3002\u7EC6\u957F\u5361\u8F66\uFF0C\u540E\u9762\u4E00\u4E2A\u62AC\u8D77\u4E00\u89D2\u7684\u65B9\u5F62\u53D1\u5C04\u7BB1\u3002",params:{hull:{name:"\u8F66\u4F53\u4E3B\u8272",color:"hullOlive"},hullDark:{name:"\u8F66\u4F53\u6697\u9762",color:"hullOliveDark"},deep:{name:"\u8F66\u4F53\u6700\u6697\u5904",color:"hullDeep"},metal:{name:"\u67AA\u70AE\u548C\u652F\u67B6",color:"gunmetal"},steel:{name:"\u88F8\u94A2",color:"steel"},cloth:{name:"\u5E06\u5E03",color:"canvas"},lamp:{name:"\u8F66\u706F",color:"headlight"},tail:{name:"\u5C3E\u706F",color:"tailRed"},warn:{name:"\u8B66\u793A\u706F",color:"warnAmber"},box:{name:"\u53D1\u5C04\u7BB1\u5927\u5C0F",v:1,min:.7,max:1.4,step:.01},tube:{name:"\u53D1\u5C04\u7BA1\u7C97\u7EC6",v:1,min:.6,max:1.15,step:.01},teamArea:{name:"\u961F\u4F0D\u8272\u9762\u79EF",v:1,min:.4,max:1.4,step:.01},lampHalo:{name:"\u8F66\u706F\u5149\u6655\u4EAE\u5EA6",v:.7,min:0,max:2,step:.01},lampThrow:{name:"\u8F66\u706F\u7167\u5730\u4EAE\u5EA6",v:.32,min:0,max:1,step:.01},warnHalo:{name:"\u8B66\u793A\u706F\u5149\u6655\u4EAE\u5EA6",v:.7,min:0,max:2,step:.01},warnPool:{name:"\u8B66\u793A\u706F\u7167\u5730\u4EAE\u5EA6",v:.13,min:0,max:.6,step:.01}}};var l0={id:"unit.wick",note:"\u706F\u82AF\uFF1A\u6B65\u5175\u5C0F\u961F\uFF0C\u6BCF\u4EBA\u80CC\u4E00\u76CF\u63D0\u706F\u3002",params:{hullDark:{name:"\u96E8\u62AB\u548C\u519B\u670D",color:"hullOliveDark"},deep:{name:"\u88E4\u5B50",color:"hullDeep"},metal:{name:"\u67AA\u548C\u5934\u76D4",color:"gunmetal"},steel:{name:"\u5929\u7EBF",color:"steel"},cloth:{name:"\u80CC\u5305",color:"canvas"},lantern:{name:"\u63D0\u706F",color:"lantern"},size:{name:"\u4EBA\u7684\u5927\u5C0F\uFF081 = \u771F\u4EBA\uFF09",v:1.22,min:1,max:1.6,step:.01},cape:{name:"\u96E8\u62AB\u5BBD\u5EA6",v:1,min:.8,max:1.5,step:.01},teamBand:{name:"\u80A9\u4E0A\u961F\u4F0D\u8272\u7684\u9AD8\u5EA6",v:1,min:.4,max:1.9,step:.01},lanternHalo:{name:"\u63D0\u706F\u5149\u6655\u4EAE\u5EA6",v:1.1,min:0,max:3,step:.01},lanternSize:{name:"\u63D0\u706F\u5149\u6655\u5927\u5C0F\uFF08\u7C73\uFF09",v:.36,min:.1,max:1,step:.01},lanternPool:{name:"\u63D0\u706F\u7167\u5730\u4EAE\u5EA6",v:.13,min:0,max:.6,step:.01}}};var c0={id:"unit.owl",note:"\u6E38\u96BC\uFF1A\u53CC\u6DB5\u9053\u65CB\u7FFC\u673A\u3002\u4E24\u4E2A\u5927\u6DB5\u9053\u52A0\u4E00\u6839\u7EC6\u5C3E\u6881\uFF0C\u673A\u8179\u63A2\u7167\u706F\u5411\u4E0B\u6253\u5149\u5708\u3002",params:{hull:{name:"\u8F66\u4F53\u4E3B\u8272",color:"hullOlive"},hullDark:{name:"\u8F66\u4F53\u6697\u9762",color:"hullOliveDark"},deep:{name:"\u8F66\u4F53\u6700\u6697\u5904",color:"hullDeep"},metal:{name:"\u67AA\u70AE\u548C\u652F\u67B6",color:"gunmetal"},steel:{name:"\u88F8\u94A2",color:"steel"},beam:{name:"\u63A2\u7167\u706F",color:"searchlight"},duct:{name:"\u6DB5\u9053\u534A\u5F84\uFF08\u7C73\uFF09",v:2.2,min:1.6,max:2.6,step:.01},ductOut:{name:"\u6DB5\u9053\u79BB\u673A\u8EAB\u7684\u8DDD\u79BB\uFF08\u7C73\uFF09",v:2.6,min:2.2,max:3.4,step:.01},teamArea:{name:"\u673A\u80CC\u961F\u4F0D\u8272\u9762\u79EF",v:1,min:.4,max:2,step:.01},navHalo:{name:"\u822A\u706F\u5149\u6655\u4EAE\u5EA6",v:.6,min:0,max:2,step:.01},beamPool:{name:"\u63A2\u7167\u706F\u7167\u5730\u4EAE\u5EA6",v:.34,min:0,max:1,step:.01},beamShaft:{name:"\u5149\u67F1\u4EAE\u5EA6",v:.085,min:0,max:.3,step:.005}}};var h0={id:"foe.boss",note:"\u566C\u706F\u8005\uFF1A\u56DB\u80A2\u7740\u5730\u7684\u9ED1\u5C71\uFF0C\u80CC\u4E0A\u63D2\u7740\u62D4\u4E0B\u6765\u7684\u8DEF\u706F\uFF0C\u80F8\u53E3\u662F\u7089\u706B\u3002",params:{hide:{name:"\u76AE",color:"bossHide"},hideTop:{name:"\u671D\u4E0A\u7684\u76AE",color:"bossHideTop"},rib:{name:"\u808B\u6761",color:"bossRib"},tooth:{name:"\u7259",color:"bossTooth"},pole:{name:"\u706F\u6746",color:"bossPole"},poleRust:{name:"\u9508\u706F\u6746",color:"bossPoleRust"},lampHead:{name:"\u706D\u4E86\u7684\u706F\u5934",color:"bossLampHead"},cable:{name:"\u65AD\u7535\u7EBF",color:"bossCable"},fire:{name:"\u7089\u706B",color:"furnace"},size:{name:"\u6574\u4F53\u5927\u5C0F",v:1,min:.8,max:2.6,step:.01},lamps:{name:"\u80CC\u4E0A\u706F\u6746\u6570\u91CF",v:13,min:0,max:13,step:1},lampLength:{name:"\u706F\u6746\u957F\u5EA6",v:1,min:.5,max:1.6,step:.01},lampThick:{name:"\u706F\u6746\u7C97\u7EC6",v:1,min:.5,max:2,step:.01},wound:{name:"\u80F8\u53E3\u88C2\u53E3\u5BBD\u5EA6",v:1,min:.6,max:1.5,step:.01},firePool:{name:"\u7089\u706B\u7167\u5730\u4EAE\u5EA6",v:.55,min:0,max:1.5,step:.01},lump:{name:"\u76AE\u80A4\u8D77\u4F0F",v:.16,min:0,max:.4,step:.01},tris:{name:"\u8EAB\u4F53\u4E09\u89D2\u5F62\u6570",v:2050,min:1200,max:4500,step:50}}};var u0={"unit.anvil":[$u,a0],"unit.rain":[Ku,o0],"unit.wick":[Ju,l0],"unit.owl":[ju,c0],"foe.brute":[ef],"foe.spitter":[tf],"foe.boss":[nf,h0],"prop.barricade":[sf],"prop.relay":[rf],"landmark.respawn":[af]};function f0(i,e={},t){let[n,s]=u0[i];return n(Jm(s,t),e)}var x0=1,Kb=4095,Jb=5e3,jb=4e3,Qb=5e3;var d0=i=>i>>>1^-(i&1);var eM=i=>{let{team:e,...t}=i;return JSON.stringify(t)};function p0(i,e,t,n){let{n:s,at:r}=i,a=(c,h,u=s)=>e[c+h]|e[c+u+h]<<8,o=(c,h,u,f,d)=>{let m=r[c+f],g=0;for(let p=0;p<s;p++)g=g+d0(a(m,p))<<16>>16,h[p*u+f]=d(g)},l=n.get(i);if(!l){let c=new yt,h=(b,_,E,T=!1)=>c.setAttribute(b,new vt(_,E,T)),u=new Float32Array(s*3),f=t?3:4,d=new Float32Array(s*f),m=new Uint8Array(s*4),g=new Uint8Array(s*4);for(let b=0;b<3;b++)o("p",u,3,b,_=>_*i.step);if(h("position",u,3),t){let b=new Float32Array(s*3);for(let _=0;_<3;_++)o("n",b,3,_,E=>E/Qb);h("normal",b,3)}else{let b=new Int8Array(s*4);for(let _=0;_<3;_++)for(let E=0;E<s;E++)b[E*4+_]=e[r["n"+_]+E]<<24>>24;h("normal",b,4,!0)}for(let b=0;b<f;b++)o("e",d,f,b,_=>_/(t?jb:Jb));h(t?"aF":"aS",d,f);for(let b=0;b<4;b++)for(let _=0;_<s;_++)m[_*4+b]=e[r["i"+b]+_],g[_*4+b]=e[r["w"+b]+_];h("skinIndex",m,4),h("skinWeight",g,4,!0);let p=new Uint16Array(i.i),x=0;for(let b=0;b<i.i;b++){let _=x-a(r.index,b,i.i)&65535;p[b]=_,_===x&&x++}c.setIndex(new vt(p,1));let v=new Float32Array(s*3);{let b=new Int32Array(s);for(let _=0;_<3;_++){let E=0,T=r["c"+_];for(let y=0;y<s;y++){E=E+d0(a(T,y))<<16>>16,b[y]+=E;let S=b[y]/Kb;v[y*3+_]=S*S*i.gain}}}c.boundingSphere=new cn(new k(i.ball[0],i.ball[1],i.ball[2]),i.ball[3]),n.set(i,l={g:c,col:v})}return l}var m0=({g:i,col:e},t,n,s)=>{let r=new yt;for(let[o,l]of Object.entries(i.attributes))r.setAttribute(o,l);r.setIndex(i.index),r.boundingSphere=i.boundingSphere;let a=e;if(t.at.team!==void 0&&s){let o=new ve(s),l=[o.r,o.g,o.b],c=t.at.team;a=e.slice();for(let h=0;h<t.n;h++)if(n[c+h])for(let u=0;u<3;u++)a[h*3+u]=e[h*3+u]*l[u]}return r.setAttribute("color",new vt(a,3)),r},g0=new Map;function v0(i,e,t){let n=i.dir[e]?.[eM(t)];if(!n)return null;let s=i.bytes,r=l=>new k(l[2],l[3],l[4]),a=m0(p0(n.body,s,!1,g0),n.body,s,t.team),o=n.fx?m0(p0(n.fx,s,!0,g0),n.fx,s,t.team):null;return{g:a,fg:o,mat:n.mat,rest:n.rest,at:n.at,par:n.par,bones:n.bones.map(l=>({name:l[0],parent:l[1],at:r(l)})),inv:n.bones.map(l=>new Oe().makeTranslation(-l[2],-l[3],-l[4])),tris:n.tris,fxTris:n.fxTris}}var Yc=new Map,Zc=new Map,tM=(i,e)=>i+JSON.stringify(e),lf=null,of={baked:0,live:0,missing:[]};function oi(i,e={}){let t=tM(i,e),n=Yc.get(t);return n||(lf&&!Zc.has(i)&&(n=v0(lf,i,e)),n?of.baked++:(of.live++,of.missing.push(t),n=f0(i,e,Zc.get(i))),Yc.set(t,n),n)}function cf(i,e){e?Zc.set(i,e):Zc.delete(i);for(let t of[...Yc.keys()])t.startsWith(i+"{")&&Yc.delete(t)}async function _0(i=8e3){if(new URLSearchParams(globalThis.location?.search??"").get("bake")==="0"||typeof DecompressionStream>"u")return!1;let e=typeof document>"u"?null:document.querySelector("script[data-pack=models]"),t=!e;e?.addEventListener("error",()=>{t=!0});for(let c=performance.now();!globalThis.LSPACK?.models;){if(t||performance.now()-c>i)return!1;await new Promise(h=>setTimeout(h,15))}let{version:n,data:s}=globalThis.LSPACK.models;if(n!==x0)return console.warn("\u70D8\u7119\u5305\u7248\u672C\u4E0D\u5BF9\uFF0C\u6539\u4E3A\u73B0\u573A\u751F\u6210"),!1;let r=atob(s),a=new Uint8Array(r.length);for(let c=0;c<a.length;c++)a[c]=r.charCodeAt(c);globalThis.LSPACK.models=null;let o=new Uint8Array(await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer()),l=new DataView(o.buffer).getUint32(0,!0);return lf={dir:JSON.parse(new TextDecoder().decode(o.subarray(4,4+l))),bytes:o.subarray(4+l)},!0}var hf=i=>{zc.value=i},nM=[-1,1],iM=Math.PI,vs=i=>{let e=Math.min(1,Math.max(0,i));return e*e*(3-2*e)},Vi=(i,e,t,n)=>vs((i-e)/(t-e))*(1-vs((i-t)/(n-t))),uf=i=>{for(let e of Object.values(i))e.position.copy(e.userData.p0),e.rotation.copy(e.userData.r0)};function sM(i=xs.me){let e=ai(oi("unit.anvil",{team:i})),t=e.userData,n=t.parts;return t.muzzles=nM.map(s=>{let r=new ut;return r.position.set(...t.at.muzzle),(s<0?n.barrelL:n.barrelR).add(r),r}),t.fire=(s,r)=>{let a=s?n.barrelR:n.barrelL;a.position.z=a.userData.p0.z-.65*Vi(r,0,.05,.5),n.turret.position.z=n.turret.userData.p0.z-.05*Vi(r,0,.05,.3)},t.links=["linkFL","linkRL","linkFR","linkRR"].map(s=>n[s]),e}function rM(i=xs.me){let e=ai(oi("unit.rain",{team:i})),t=e.userData,n=t.parts;return t.wheels=Object.keys(n).filter(s=>s.startsWith("wheel")).map(s=>n[s]),t.roll=(s,r=0)=>t.wheels.forEach((a,o)=>a.rotation.set(s/.63,o<2?r:0,0,"YXZ")),t.fire=s=>{n.box.rotation.x=-.5-.05*Vi(s,0,.06,.4)},t.muzzle=new ut,t.muzzle.position.set(...t.at.muzzle),n.box.add(t.muzzle),t.breech=new ut,t.breech.position.set(...t.at.breech),n.box.add(t.breech),e}function aM(i=xs.me){let e=ai(oi("unit.wick",{team:i})),t=e.userData,n=t.parts;return t.soldiers=co.map((s,r)=>({root:n["m"+r],body:n[`m${r}body`],torso:n[`m${r}torso`],arms:n[`m${r}arms`],legs:["L","R"].map(a=>[n[`m${r}thigh${a}`],n[`m${r}shin${a}`]]),kneels:!!co[r][2]})),t.pose=(s,r="aim",a=-1)=>t.soldiers.forEach((o,l)=>{if(a>=0&&a!==l)return;let c=r==="aim"&&o.kneels,h=r==="walk",u=s*7.5+l*1.9,f=Math.sin(u);o.body.position.y=c?-.42*t.at.size:h?.04*Math.abs(f):0,o.legs.forEach(([d,m],g)=>{let p=g?-1:1;c?(d.rotation.x=g?.15:-1.45,m.rotation.x=g?1.35:1.45):h?(d.rotation.x=-.62*f*p,m.rotation.x=.75*Math.max(0,Math.cos(u)*p)):(d.rotation.x=g?.2:-.22,m.rotation.x=.1)}),o.torso.rotation.set(h?.2:c?.1:.13,h?.12*f:0,0),o.arms.rotation.x=h?.45:r==="stand"?.5:-.02}),t.pose(0,"aim"),e}function oM(i=xs.me){let e=ai(oi("unit.owl",{team:i})),t=e.userData,n=t.parts;return t.rotors=[n.rotorL,n.rotorR],t.spin=s=>{n.rotorL.rotation.y=s*24,n.rotorR.rotation.y=-s*24},t.setAltitude=s=>{n.ground.position.y=-s,n.beam.scale.set(3.4,s-.8,3.4)},t.setAltitude(12),t.fx.frustumCulled=!1,t.lean=(s,r)=>{n.body.rotation.set(s,0,r)},t.muzzle=new ut,t.muzzle.position.set(...t.at.muzzle),n.gun.add(t.muzzle),e}function ff(i){let e=i.userData,t=e.parts;return{P:t,leg:(r,a,o)=>{t["thigh"+r].rotation.x+=a,t["shin"+r].rotation.x+=o},arm:(r,a,o,l=0)=>{t["arm"+r].rotation.x+=a,t["fore"+r].rotation.x+=o,t["arm"+r].rotation.z+=(r==="L"?-1:1)*l}}}function lM(){let i=ai(oi("foe.brute")),e=i.userData,{P:t,leg:n,arm:s}=ff(i);return e.pose=(r,a="walk")=>{if(uf(t),a==="walk"){let o=r*4.2,l=Math.sin(o),c=Math.cos(o);n("L",-.5*l,.55*Math.max(0,c)),n("R",.5*l,.55*Math.max(0,-c)),s("L",.42*l,-.12-.15*c),s("R",-.42*l,-.12+.15*c),t.hips.position.y+=.05*Math.abs(c)-.03,t.spine.rotation.set(.06+.04*Math.cos(2*o),.14*l,.07*l),t.head.rotation.set(-.08,-.12*l,0)}if(a==="attack"){let o=r%1.3,l=Vi(o,0,.5,.68),c=Vi(o,.6,.7,1.25);t.spine.rotation.x=-.45*l+.4*c,s("L",-2.5*l-.55*c,-.5*l,.15*l),s("R",-2.5*l-.55*c,-.5*l,.15*l),t.head.rotation.x=-.3*c,n("L",-.25,.3),n("R",.3,.15)}if(a==="die"){let o=vs(r/.9);t.hips.position.y-=.58*o,t.hips.rotation.x=1.25*o,t.hips.position.z+=.4*o,n("L",.2*o,.5*o),n("R",-.1*o,.2*o),s("L",-1.1*o,-.2*o,.5*o),s("R",-.4*o,.2*o,.7*o),t.head.rotation.set(-.4*o,.5*o,0)}},e.pose(0),i}function cM(){let i=ai(oi("foe.spitter")),e=i.userData,{P:t,leg:n,arm:s}=ff(i);return e.muzzle=new ut,e.muzzle.position.set(...e.at.muzzle),t.head.add(e.muzzle),e.pose=(r,a="walk")=>{if(uf(t),a==="walk"){let o=r*5,l=Math.sin(o),c=Math.cos(o);n("L",-.6*l,.8*Math.max(0,c)),n("R",.6*l,.8*Math.max(0,-c)),s("L",.35*l-.2,-.3),s("R",-.35*l-.2,-.3),t.hips.position.y+=.04*Math.abs(c),t.spine.rotation.set(-.12,.16*l,.08*c),t.head.rotation.set(.1,0,.1*l)}if(a==="attack"){let o=r%1.5,l=Vi(o,0,.7,.85),c=Vi(o,.78,.88,1.4);t.spine.rotation.x=-.45*l+.5*c,t.head.rotation.x=-.5*l+.35*c,t.spine.scale.setScalar(1+.12*l),s("L",.5*l-.9*c,-.4,.7*l),s("R",.5*l-.9*c,-.4,.7*l),n("L",-.35,.4),n("R",.3,.2)}else t.spine.scale.setScalar(1);if(a==="die"){let o=vs(r/.8);t.hips.position.y-=.78*o,t.hips.rotation.x=-1.4*o,n("L",-.3*o,.8*o),n("R",.15*o,.2*o),s("L",-.6*o,0,.9*o),s("R",.1*o,0,.7*o),t.head.rotation.x=-.3*o,t.spine.scale.setScalar(1-.22*o)}},e.pose(0),i}function hM(){let i=ai(oi("foe.boss")),e=i.userData,{P:t,leg:n,arm:s}=ff(i),r=Zu.boss.userData.glow,a=new ve(e.at.fire);return e.heat=o=>{r.copy(a).multiplyScalar(o);let l=Math.max(.001,Math.min(1.25,o));t.floor.scale.set(l,1,l)},e.muzzle=new ut,e.muzzle.position.set(...e.at.muzzle),t.head.add(e.muzzle),e.pose=(o,l="walk")=>{if(uf(t),e.heat(l==="die"?1-vs((o-.5)/2.5):1),l==="walk"){let c=o*1.9,h=Math.sin(c),u=Math.cos(c);s("L",-.3*h,-.3*Math.max(0,u)),s("R",.3*h,-.3*Math.max(0,-u)),t.handL.rotation.x=.3*h,t.handR.rotation.x=-.3*h,n("R",-.32*h,.4*Math.max(0,u)),n("L",.32*h,.4*Math.max(0,-u)),t.hips.position.y+=.12*Math.cos(2*c),t.spine.rotation.set(.02*Math.sin(2*c),.05*h,.05*u),t.chest.rotation.set(0,.05*h,-.04*u),t.head.rotation.set(.05*Math.cos(2*c),-.12*h,0),t.jaw.rotation.x=.12+.08*Math.sin(o*2.3)}if(l==="attack"){let c=o%3.2,h=Vi(c,0,1.3,1.75),u=Vi(c,1.6,1.8,3);t.spine.rotation.x=-.5*h+.12*u,t.chest.rotation.x=-.14*h+.1*u,t.hips.position.y+=.7*h-.3*u,t.hips.position.z+=1*h,t.head.rotation.x=.35*h,t.jaw.rotation.x=.5*h+.25*u,s("L",-1.6*h+.1*u,-.6*h,.3*h),s("R",-1.6*h+.1*u,-.6*h,.3*h),n("L",-.25*h,.3*h),n("R",-.1*h,.15*h),e.heat(1+.8*h)}if(l==="die"){let c=vs(o/1.6),h=vs((o-.7)/1.6);t.hips.position.y-=1.9*h,t.spine.rotation.x=.3*c,t.chest.rotation.set(.22*c,0,.16*h),s("L",-.75*c,.7*c,.45*h),s("R",.55*c,-.9*c,.3*h),t.head.rotation.set(.35*c,.3*h,0),t.jaw.rotation.x=.5*c,n("L",-.9*h,1.3*h),n("R",-.7*h,1.1*h)}},e.pose(0),i}var uM={ok:0,hurt:1,broken:2};function fo(i=18){let e=new nn,t={},n=e.userData;return n.parts={},n.setState=s=>{let r=uM[s];t[s]??=(()=>{let a=ai(oi("prop.barricade",{w:i,st:r}));return e.add(a),a})();for(let a in t)t[a].visible=a===s;n.state=s,n.body=t[s].userData.body,n.tris=t[s].userData.tris,n.fxTris=t[s].userData.fxTris},n.setState("ok"),e}function po(){let i=ai(oi("prop.relay")),e=i.userData,t=e.parts,n=!0;return e.setLit=s=>{n=s,t.lit.scale.setScalar(s?1:1e-4),t.dark.scale.setScalar(s?1e-4:1)},e.tick=s=>{n||t.dark.scale.setScalar(Math.max(1e-4,vs((Math.sin(s*iM*1.25)+.55)*2)))},e.setLit(!0),i}function mo(i=15.5,e=.2){return ai(oi("landmark.respawn",{r:i,y:e}))}var go={tank(i,e,t,n,s){let r=e.pick($e.tanks),a=e()<.4?2:1;i.push(t,n,s,e()*3),i.box("metal",$e.dark,0,0,0,a*1.7,.5,1.5);for(let o=0;o<a;o++){let l=(o-(a-1)/2)*1.7;i.add("soft","cyl",r,l,.5,0,1.45,1.55,1.45),i.add("soft","cone",r,l,2.05,0,1.45,.3,1.45),i.add("soft","cyl6",$e.dark,l,2.25,0,.45,.14,.45)}i.pop()},ac(i,e,t,n,s){i.push(t,n,s,e.pick([0,0,1.57]));for(let r=0,a=1+Math.floor(e()*2.4);r<a;r++)i.box("metal","#c2bca9",(r-(a-1)/2)*1.35,.12,0,1.15,.85,.8),i.add("metal","cyl",$e.dark,(r-(a-1)/2)*1.35,.97,0,.62,.03,.62);i.pop()},hut(i,e,t,n,s,r){i.box("wall",r,t,n,s,2.7,2.4,2.6),i.box("wall",$e.trim,t,n+2.4,s,3,.14,2.9),i.box("metal",e.pick([$e.shutter,"#6d3f28","#4a5f66"]),t,n,s+1.32,.9,1.9,.06),e()<.5&&go.dish(i,e,t+.6,n+2.5,s)},solar(i,e,t,n,s){for(let r=0,a=1+Math.floor(e()*2.5);r<a;r++)i.box("metal",$e.solar,t,n+.45,s+(r-(a-1)/2)*1.5,2.3,.07,1.15,0,.42),i.box("metal",$e.metal,t,n+.42,s+(r-(a-1)/2)*1.5,2.4,.05,1.22,0,.42)},dish(i,e,t,n,s){i.box("metal",$e.dark,t,n,s,.08,.7,.08),i.push(t,n+.85,s,2.2+e()*.8,.9),i.add("metal","cyl","#cfc8b6",0,0,0,1.15,.07,1.15),i.box("metal",$e.dark,0,.05,0,.05,.5,.05),i.pop()},wash(i,e,t,n,s){let a=e.pick([0,1.57,.3]);i.push(t,n,s,a);for(let l of[-1,1])i.box("metal",$e.dark,l*3.6/2,0,0,.08,1.9,.08);i.box("metal",$e.dark,0,1.82,0,3.6,.03,.03);let o=-3.6/2+.35;for(;o<3.6/2-.5;){let l=e.range(.45,.95);i.box("cloth",e.pick($e.cloth),o+l/2,1.8-e.range(.8,1.3),0,l,e.range(.8,1.2),.03,0,e.range(-.12,.12)),o+=l+.12}i.pop()},shade(i,e,t,n,s){let r=e.pick($e.awning),a=3.4,o=2.6,l=8,c=e.pick([0,0,1.57]),h=e.range(-.08,.08),u=e()<.4;i.push(t,n,s,c);for(let f of[-1,1])for(let d of[-1,1])i.box("soft",$e.wood,f*a/2*.94,0,d*o/2*.94,.09,2.05,.09);for(let f=0;f<l;f++)i.box("cloth",u||f%2?r:$e.white,(f-l/2+.5)*a/l,2.05,0,a/l,.05,o,0,h);i.box("soft",e.pick($e.cloth),0,0,0,2,.06,1.5),i.pop()},junk(i,e,t,n,s){for(let r=0,a=2+Math.floor(e()*4);r<a;r++){let o=e.range(.4,.85);i.box("soft",e.pick([$e.crate,$e.wood,"#7d7565","#5f6f70","#8b5a3a"]),t+e.range(-.9,.9),n,s+e.range(-.9,.9),o*1.2,o*e.range(.6,1.1),o,e()*3)}},mat(i,e,t,n,s){i.box("soft",e.pick($e.cloth),t,n,s,e.range(1.6,2.6),.04,e.range(1,1.7),e()*.5)},mast(i,e,t,n,s){i.box("metal",$e.dark,t,n,s,.07,3.6,.07);for(let r=0;r<4;r++)i.box("metal",$e.dark,t,n+2+r*.4,s,1.4-r*.2,.04,.04)}},fM=["tank","tank","tank","ac","ac","ac","ac","hut","solar","dish","dish","wash","shade","junk","junk","mat","mast"];function df(i,e,t,n,s,r,a=1){if(e()<(a?.1:.24)){let d=Math.max(3,Math.round(t/1.05)),m=e.pick(["#7f8f94","#8d8a80","#94694c","#6f8288"]);for(let g=0;g<d;g++)i.box("metal",e()<.16?e.pick(["#a05a38","#b0a995","#5f7a84"]):m,(g-(d-1)/2)*t/d,s+.1+g%2*.05,0,t/d*.96,.07,n+.5,0,.012*(g%3-1));a&&go.tank(i,e,t*.25,s+.2,n*.2);return}i.box("wall",e.pick($e.roofs),0,s,0,t-.3,.1,n-.3);let o=e()<.6?$e.trim:r,l=e.range(.55,1);for(let d of[-1,1])i.box("wall",o,0,s,d*(n/2-.15),t+.12,l,.32),i.box("wall",o,d*(t/2-.15),s,0,.32,l,n+.12);let c=Math.max(1,Math.floor((t-2.4)/3.7)),h=Math.max(1,Math.floor((n-2.4)/3.7)),u=[];for(let d=0;d<c;d++)for(let m=0;m<h;m++)u.push([(d-(c-1)/2)*(t-2.4)/c,(m-(h-1)/2)*(n-2.4)/h]);for(let d=u.length-1;d>0;d--){let m=Math.floor(e()*(d+1));[u[d],u[m]]=[u[m],u[d]]}let f=Math.max(1,Math.round(u.length*(a?e.range(.38,.6):.2)));for(let d=0;d<f;d++)go[d===0&&a&&t>9&&n>9?"hut":e.pick(fM)](i,e,u[d][0]+e.range(-.35,.35),s+.1,u[d][1]+e.range(-.35,.35),r)}function pf(i,e,t,n,s,r){for(let[a,o,l]of[[t,n/2,0],[n,t/2,Math.PI/2],[n,t/2,-Math.PI/2]]){i.push(0,0,0,l);let c=Math.round(a/3);for(let h=1;h<s;h++)for(let u=0;u<c;u++){let f=(u+.5)*3-a/2,d=e(),m=h*3.2;if(d<.13){i.box("wall",$e.trim,f,m+.35,o+.5,2.5,.14,1.05);let g=e()<.45;if(g)i.box("wall",r,f,m+.49,o+.98,2.5,.72,.1);else{i.box("metal",$e.dark,f,m+1.24,o+.98,2.5,.06,.06);for(let p=0;p<=8;p++)i.box("metal",$e.dark,f-1.22+p*.305,m+.49,o+.98,.035,.78,.035)}for(let p of[-1,1])i.box(g?"wall":"metal",g?r:$e.dark,f+p*1.22,m+.49,o+.5,.07,g?.72:.8,1);e()<.55&&i.box("cloth",e.pick($e.cloth),f+e.range(-.6,.6),m+.45,o+1.06,e.range(.7,1.1),.85,.04)}else d<.22?i.box("metal","#c6c0ad",f+(e()<.5?-.55:.5),m+.12,o+.22,.85,.55,.42):d<.26&&i.box("cloth",e.pick($e.cloth),f,m+.2,o+.07,1.1,.9,.04)}i.pop()}}function Hs(i,e,t,n,s=1){let r=e.range(6.2,8.6)*s,a=e.range(0,.9),o=e()*6.283,l=.1,c=t,h=n;for(let b=0;b<5;b++){let _=(b+1)/5,E=t+Math.cos(o)*a*_*_,T=n+Math.sin(o)*a*_*_;i.add("soft","cyl6",b%2?"#8a6f50":"#735a3f",(c+E)/2,l+r*b/5,(h+T)/2,.42-_*.14,r/5+.05,.42-_*.14,b),c=E,h=T}let u=i.parts.leaf??={p:[],n:[],c:[]},f=new ve,d=new k,m=new k,g=new k,p=(...b)=>{m.set(b[3]-b[0],b[4]-b[1],b[5]-b[2]),g.set(b[6]-b[0],b[7]-b[1],b[8]-b[2]),d.crossVectors(m,g).normalize(),d.y<0&&d.negate(),u.p.push(...b);for(let _=0;_<3;_++)u.n.push(d.x,d.y,d.z),u.c.push(f.r,f.g,f.b)},x=l+r,v=11;for(let b=0;b<v;b++){let _=b/v*6.283+e.range(-.2,.2),E=e.range(2.5,3.4)*s,T=b>8&&e()<.6,y=T?-.2:e.range(.35,.95),S=Math.cos(_),R=Math.sin(_),C=P=>[c+S*E*P,x+y*E*.55*P-(T?1.6:1.15)*E*.42*P*P,h+R*E*P];f.set(T?"#8d7440":e.pick($e.leaf)).multiplyScalar(e.range(.85,1.25));let L=7;for(let P=0;P<L;P++){let H=.08+P/L*.92,D=C(H),B=C(Math.min(1,H+.16)),q=.78*s*Math.sin(Math.min(1,H*1.15+.16)*2.7)+.06;for(let Y of[-1,1])p(...D,...B,D[0]+(B[0]-D[0])*1.5-R*q*Y,D[1]-.24*s,D[2]+(B[2]-D[2])*1.5+S*q*Y)}}}function xo(i,e,t,n,s){for(let r=0;r<4;r++)i.add("leaf","rock",e.pick(["#6a7040","#77753f","#59633a"]),t+e.range(-.6,.6)*s,.4*s,n+e.range(-.6,.6)*s,e.range(.9,1.5)*s,e.range(.7,1.1)*s,e.range(.9,1.5)*s,e()*3)}var Kc={crates(i,e){for(let t=0,n=2+Math.floor(e()*4);t<n;t++)i.box("soft",e.pick([$e.crate,"#8f6a42","#b08a58"]),t<3?(t-1)*.95:-.4,t<3?0:.7,e.range(-.15,.15),.85,.7,.75,e.range(-.2,.2))},drums(i,e){for(let t=0;t<3;t++)i.add("metal","cyl",e.pick(["#3f6679","#7a4426","#8a8a7c","#a8402c"]),(t-1)*.72,0,t%2*.3,.62,.92,.62)},bags(i,e){for(let t=0;t<6;t++)i.add("soft","ball1",e.pick($e.sand),e.range(-.9,.9),.18+(t>3?.3:0),e.range(-.4,.4),.9,.42,.55,e()*3)},rubble(i,e){for(let t=0;t<4;t++)i.box("wall",e.pick(["#a99a80","#96866c","#a8694a"]),e.range(-1,1),0,e.range(-.6,.6),e.range(.3,.8),e.range(.15,.4),e.range(.3,.6),e()*3,e.range(-.3,.3))}};function Jc(i,e,t=0){for(let n=0;n<3;n++)for(let s=0;s<5-(n===2);s++)i.add("soft","ball1",e.pick($e.sand),(s-2+(n%2?.45:0))*.78,.2+n*.32,e.range(-.05,.05),.92,.44,.56,e.range(-.12,.12));i.box("soft",$e.crate,.2,0,-t*1.3||1.2,1.1,.6,.7,.2)}function jc(i,e,t){i.box("soft",$e.dark,e-1,.19,t-.5,.09,7.4,.09);for(let n=0;n<4;n++)i.box("cloth","#e0862c",e-.72+n*.5,6.05-n*.05,t-.5+Math.sin(n*1.4)*.12,.52,1.35-n*.12,.03,Math.cos(n*1.4)*.35)}function Qc(i,e){i.box("soft","#171412",0,.3,0,1.9,.6,4.3),i.add("soft","hull","#1d1815",0,.9,-.2,1.7,.6,2.4);for(let t=0;t<7;t++)i.box("soft",e.pick(["#231d18","#3a2f26"]),e.range(-2.6,2.6),0,e.range(-3,3),e.range(.4,1.2),e.range(.1,.5),e.range(.4,1),e()*3)}function eh(i,e){let t="#ffffff";for(let o of[-1,1])for(let l of[-1,1])i.box("soft",$e.wood,o*(2.7/2-.08),0,l*(2.1/2-.12),.08,l>0?2.1:2.55,.08);for(let o=0;o<8;o++){let l=(o-4+.5)*.3375;i.box(o%2?"dye":"cloth",o%2?t:$e.white,l,2.3,.05,.3375,.05,2.1+.35,0,.19),i.box(o%2?"dye":"cloth",o%2?t:$e.white,l,1.88,2.1/2+.21,.3375,.27,.04)}i.box("soft",$e.wood,0,0,.15,2.7-.3,.75,1.25);for(let o=0;o<4;o++)for(let l=0;l<2;l++){let c=(o-1.5)*.6,h=-.12+l*.6;i.box("soft","#9a7348",c,.75+(1-l)*.14,h,.56,.16,.54,0,.12),i.box("soft",e.pick(["#a8321f","#c06a1f","#5d7a2c","#c9a03a","#7d2f3f","#6f8a3a"]),c,.86+(1-l)*.14,h,.47,.1,.45,0,.12)}i.box("soft",$e.crate,2.7/2+.35,0,.5,.6,.5,.6,.3)}var y0=i=>Math.floor(i/3)*3;function th(i,e,t,n,s,r,a={}){let o=r*3.2,{R2:l}=a;if(a.day){let c=a.col??l.pick(e.plaster);if(i.box("facade",c,0,0,0,n,o,s),l()<.6&&i.box("wall",e.trim,0,3.12,0,n+.24,.16,s+.24),df(i,l,n,s,o,c,!a.plain),a.plain||pf(i,l,n,s,r,c),a.plain)return}if(a.day||(i.box("facade",a.col??t.pick(e.walls),0,0,0,n,o,s),i.box("wall",e.trim,0,3.15,0,n+.5,.2,s+.5)),a.plain)i.box("wall",a.roof??e.roof,0,o,0,n,.4,s);else{a.day||Km(i,e,t,n,s,o),r>7&&(i.box("facade",e.walls[4],0,o,0,y0(n*.5),6.4,y0(s*.5)),i.box("metal",e.dark,0,o+6.4,0,.2,9,.2),i.add("glow","ball",ce.mastRed,0,o+15.4,0,.7,.7,.7));for(let c=0;c<4;c++)if(t()<.6){let h=c%2?1:-1,u=c<2?n:s,f=(Math.floor(t()*(u/3-2))+1.5)*3-u/2,d=t.pick(e.awning),m=8;i.push(c<2?f:h*n/2,0,c<2?h*s/2:f,c<2?h>0?0:Math.PI:h*Math.PI/2);for(let g=0;g<m;g++)i.box("cloth",g%2?d:e.white,(g-m/2+.5)*.66,2.7,.8,.66,.09,1.7,0,.32);i.pop()}if(t()<.3){let c=t()<.5?-1:1;i.box("metal",e.dark,c*n/2,4.5,s/2+.7,.4,Math.min(o-5,9),1.4),i.box("glow",t.pick(e.neon),c*n/2,4.8,s/2+.7,.52,Math.min(o-5.6,8.4),1)}}}function nh(i,e,t){i.push(t.x,.18,t.z),i.add("wall","cyl",e.concrete,0,0,0,t.r*2,.6,t.r*2),i.add("wall","cyl",e.trim,0,.6,0,20,.6,20),i.box("facade",ce.towerHouse,0,0,0,12,9.6,12),i.pop(),i.push(t.x,9.8,t.z),i.box("wall",e.trim,0,0,0,13,.6,13);for(let n=0;n<7;n++){let s=7.6-n*.55;i.add("tower","cyl",n%2?ce.towerRed:ce.towerPale,0,.6+n*4,0,s,4,s)}i.add("metal","cyl",e.dark,0,28.6,0,7,.4,7),i.add("metal","ring",e.dark,0,29.9,0,6.8,1,6.8),i.add("glow","cyl",ce.beacon,0,29,0,3,3.4,3);for(let n=0;n<8;n++){let s=n*Math.PI/4;i.box("metal",e.dark,Math.cos(s)*1.8,29,Math.sin(s)*1.8,.16,3.4,.16)}i.add("tower","cone",ce.towerRed,0,32.4,0,5,2.6,5),i.pop()}function ih(i,e,t,n,s){for(let r=-3;r<=3;r++)for(let a=0;a<(Math.abs(r)<2?2:1);a++)i.box("metal",e.pick([ce.crateRed,ce.crateTeal,ce.crateOchre,ce.crateGrey]),t+(s?0:r*2.7),a*2.6,n+(s?r*2.7:0),s?6.1:2.6,2.5,s?2.6:6.1,e.range(-.06,.06))}function sh(i,e,t,n,s,r,a){let o=s===a,l=Math.hypot(r-n,a-s),c=Math.max(1,Math.round(l/2.6));for(let h=0;h<c;h++){let u=(h+.5)/c,f=n+(r-n)*u,d=s+(a-s)*u,m=t.range(-.04,.04),g=t.range(2.2,2.6);i.box("metal",t.pick([ce.fenceA,ce.fenceB,ce.fenceC,ce.fenceD]),f,0,d,o?l/c-.08:.1,g,o?.1:l/c-.08,m,m),i.box("metal",e.dark,f+(o?l/c/2:0),0,d+(o?0:l/c/2),.14,2.9,.14)}i.box("metal",e.dark,(n+r)/2,2,(s+a)/2,o?l:.08,.08,o?.08:l),i.box("wall",e.barrier[0],(n+r)/2,0,(s+a)/2,o?l:.7,.5,o?.7:l)}function rh(i){let e=ce.white;i.box("metal",e,0,.42,0,1.85,.62,4.3),i.add("metal","hull",e,0,1.02,-.25,1.72,.66,2.6),i.add("glass","hull",ce.carGlass,0,1.08,-.25,1.76,.5,2.5),i.box("soft",ce.carUnder,0,.36,0,1.9,.2,4.4);for(let t of[-1,1])for(let n of[-1,1])i.add("soft","cyl",ce.carTyre,t*.72,.36,n*1.35,.72,.26,.72,0,0,-t*Math.PI/2);for(let t of[-1,1])i.box("glass",ce.carLamp,t*.65,.66,2.13,.36,.18,.08),i.box("glass",ce.carTail,t*.65,.68,-2.13,.36,.16,.08)}function M0(i,e){let t=Pt(7171),n=[],{BX:s,BZ:r,GATES:a,TOWER:o}=Le,l=[],c=(u,f,d)=>!l.some(m=>Math.hypot(m[0]-u,m[1]-f)<m[2]+d);for(let u of e)l.push([u.foot?.[0]??u.p[0],u.foot?.[1]??u.p[2],1.3]);for(let u of Le.zones)l.push([...u.relay,4.5]);let h=(u,f,d)=>{c(u,f,1)&&(Hs(i,t,u,f,d),l.push([u,f,1.1]))};s.forEach(([u,f],d)=>r.forEach(([m,g],p)=>{let x=d===Le.PARK[0]&&p===Le.PARK[1],v=Le.zoneAt((u+f)/2,(m+g)/2)===Le.CORE_ZONE;for(let[b,_,E,T,y]of[[1,u,f,g,0],[1,u,f,m,Math.PI],[0,m,g,f,Math.PI/2],[0,m,g,u,-Math.PI/2]]){let S=y===0||y===Math.PI/2?-1:1;if(!(Math.abs(T)>196)){for(let R=_+9+t()*8;R<E-7;R+=t.range(19,30))h(b?R:T+S*1.1,b?T+S*1.1:R,.92);if(t()<(v?.9:x?.3:.52)){let R=3+Math.floor(t()*5),C=_+6+t()*Math.max(0,E-_-12-R*3.1);for(let L=0;L<R;L++){let P=C+L*3.1,H=b?P:T+S*1.75,D=b?T+S*1.75:P;P>E-6||!c(H,D,1.5)||a.some(B=>Math.hypot(H-B.x,D-B.z)<24)||Math.hypot(H-o.x,D-o.z)<32||Math.abs(H)>181||D<-181||(n.push({x:H,z:D,ry:y+t.range(-.06,.06),c:Math.floor(t()*5)}),l.push([H,D,1.7]))}}for(let R=_+4;R<E-4;R+=t.range(9,22)){let C=b?R:T+S*t.range(.8,2.6),L=b?T+S*t.range(.8,2.6):R;if(!c(C,L,1))continue;l.push([C,L,1]);let P=t();i.push(C,.19,L,t()*3),Kc[P<.4?"crates":P<.62?"drums":P<.8?"bags":"rubble"](i,t),i.pop()}}}if(v)for(let b=u+9;b<f-8;b+=5.2)for(let _=m+9;_<g-8;_+=6.4)Math.hypot(b-o.x,_-o.z)<46||(d+p)%2||!c(b,_,1.8)||t()<.12||(n.push({x:b,z:_,ry:t.range(-.05,.05),c:Math.floor(t()*5)}),l.push([b,_,1.8]))}));for(let u of a)for(let f of[-1,1]){let d=u.half+2.4,m=u.x-u.d[0]*9+Math.abs(u.d[1])*f*d,g=u.z-u.d[1]*9+Math.abs(u.d[0])*f*d;!Le.walkable(m,g)||u.side==="S"||(i.push(m,.19,g,u.d[0]?Math.PI/2:0),Jc(i,t,u.d[1]),i.pop())}for(let u of Le.zones)jc(i,...u.relay);return n}var mf=[[-34,-238,1],[31,-266,1.25],[101,-236,.9],[236,-38,1.1],[246,36,.9],[232,100,.8],[-238,40,1.1],[-252,-108,1.2],[-104,176,1],[22,196,1.2],[112,182,.85]];function S0(i){let e=Pt(5);for(let[t,n,s]of mf)i.push(t,0,n,e()*3,0,0,s),Qc(i,e),i.pop()}var b0=["#b8382a","#2c6598","#3b7d4a","#c8912f","#c9c0a8"];function w0(i,e){let t=new zn;eh(t,Pt(99));let n=e.length,s=Object.keys(t.parts).map(l=>{let c=new Ii(t.geometry(l),vn[l==="dye"?"cloth":l],n);return c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,i.add(c),[l,c]}),r=new ut,a=new ve,o=l=>{let c=e[l];r.position.set(c.x,.19,c.z),r.rotation.set(c.flat?.05:0,c.ry+(c.flat?.35:0),c.flat?-.06:0),r.scale.set(c.flat?1.18:1,c.flat?.1:1,c.flat?1.15:1),r.updateMatrix();for(let[,h]of s)h.setMatrixAt(l,r.matrix),h.instanceMatrix.needsUpdate=!0};return e.forEach((l,c)=>{s.find(h=>h[0]==="dye")[1].setColorAt(c,a.set(b0[l.c%b0.length])),o(c)}),{list:e,crush(l,c,h){let u=null;for(let f=0;f<n;f++){let d=e[f];if(d.flat)continue;let m=d.x-l,g=d.z-c,p=h+1;m*m+g*g<p*p&&(d.flat=!0,o(f),u=d)}return u},reset(){e.forEach((l,c)=>{l.flat&&(l.flat=!1,o(c))})}}}function E0(i){let e=zu,t=e/2,n=new Float32Array(e*e),s=new Float32Array(e*e),r=new Uint8Array(e*e*4),a=f=>Math.max(0,Math.min(e,Math.round(f+t)));for(let[f,d,m,g]of i)for(let p=a(m);p<a(g);p++)n.fill(1,p*e+a(f),p*e+a(d));let o=(f,d,m,g)=>{let p=1/(2*g+1);for(let x=0;x<e;x++){let v=0,b=_=>f[m===1?x*e+_:_*e+x];for(let _=0;_<g;_++)v+=b(_);for(let _=0;_<e;_++)_+g<e&&(v+=b(_+g)),_-g-1>=0&&(v-=b(_-g-1)),d[m===1?x*e+_:_*e+x]=v*p}};o(n,s,1,2),o(s,n,e,2),o(n,s,1,1),o(s,n,e,1);let l=(f,d)=>{let m=9;for(let[g,p]of d)m=Math.min(m,Math.abs(f-g)/p);return m},c=[],h=[];for(let f=0;f<e;f++)c.push(l(f+.5-t,Le.RV)),h.push(l(f+.5-t,Le.RH));for(let f=0;f<e;f++)for(let d=0;d<e;d++){let m=(f*e+d)*4,g=Math.min(c[d],h[f]),p=f-t;r[m]=Math.min(255,n[f*e+d]*255),r[m+1]=g<1.04&&(p<116||c[d]<1.04)?255:0,r[m+2]=Math.min(1,g)**2*255,r[m+3]=255}let u=new qt(r,e,e);u.minFilter=On,u.magFilter=_t,u.generateMipmaps=!0,u.anisotropy=4,u.needsUpdate=!0,un.tGround.value=u}var Mt=He?$e:Or.A.pal,ah=i=>Math.ceil(i/3)*3,gf=i=>Math.floor(i/3)*3;Object.assign(Vt,{min:[-264,0,-264],size:[528,20,528],cell:2});var xf=(i,e)=>{let t=Le.zoneAt(i,e);return t===255?Wm:t},zr=(i,e,t)=>e.some(([n,s])=>Math.abs(i-n)<s+t),Gs=(i,e)=>{let t=!1;for(let[n,s]of Le.BX)if(i>n&&i<s){t=!0;break}if(!t)return 0;for(let[n,s]of Le.BZ)if(e>n&&e<s)return .19;return 0};function A0(i,e,t=0){let n=0;for(let s of Le.buildings)i>s.x0-t&&i<s.x1+t&&e>s.z0-t&&e<s.z1+t&&(n=Math.max(n,s.h+(s.floors>7?7:1)));return n}var T0=134;function dM(i,e,t){let n=0;for(let s of Object.keys(e.parts)){let{p:r,n:a,c:o}=e.parts[s],l=new Map,c=vn[s]??vn.soft,h=s==="glow"||s==="facade"||s==="tower";for(let u=0;u<r.length;u+=9){let f=(r[u]+r[u+3]+r[u+6])/3,d=(r[u+2]+r[u+5]+r[u+8])/3,m=Math.floor((f+402)/T0)*100+Math.floor((d+402)/T0),g=l.get(m);g||l.set(m,g=[]),g.push(u)}for(let u of l.values()){let f=u.length*3,d=new Float32Array(f*3),m=new Int8Array(f*4),g=new Uint16Array(f*4),p=h?new Uint8Array(f):null,x=0;for(let _ of u){let E=h?t(s,(r[_]+r[_+3]+r[_+6])/3,(r[_+1]+r[_+4]+r[_+7])/3,(r[_+2]+r[_+5]+r[_+8])/3):0;for(let T=0;T<3;T++,x++){let y=_+T*3;for(let S=0;S<3;S++)d[x*3+S]=r[y+S],m[x*4+S]=Math.round(a[y+S]*127),g[x*4+S]=Math.min(1,o[y+S])*65535;g[x*4+3]=65535,p&&(p[x]=E)}}let v=new yt;v.setAttribute("position",new vt(d,3)),v.setAttribute("normal",new vt(m,4,!0)),v.setAttribute("color",new vt(g,4,!0)),p&&v.setAttribute("aZ",new vt(p,1));let b=new it(v,c);b.castShadow=s!=="glow"&&s!=="ground"&&s!=="water",b.receiveShadow=!0,b.matrixAutoUpdate=!1,b.updateMatrix(),i.add(b),n+=u.length;for(let _ of Object.values(v.attributes))_.onUpload(function(){this.array=null});v.computeBoundingSphere()}}return n}function R0(i,e){let t=pM(i,e);for(;;){let n=t.next();if(n.done)return n.value}}function*pM(i,e){let t=new zn,n=Pt(30303),s=[],r=[],{RV:a,RH:o,BX:l,BZ:c,CANAL:h,EDGE:u,GATES:f,TOWER:d}=Le,m={sky:[]},g=Pt(4242),p=[];t.box("ground",Mt.asphalt,0,-.5,(h[0]-400)/2,800,.5,h[0]+400),t.box("ground",Mt.asphalt,0,-.5,(h[1]+400)/2,800,.5,400-h[1]),t.box("water",He?Mt.water:"#1c2c34",0,-3.2,(h[0]+h[1])/2,800,.4,h[1]-h[0]);let x=[];{let I=-400;for(let N of Le.BRIDGES)x.push([I,N.x-N.half]),I=N.x+N.half;x.push([I,400])}for(let I of h){t.box("wall",Mt.concrete,0,-3.2,I,800,3.4,.8);for(let[N,z]of x)t.box("wall",Mt.trim,(N+z)/2,.2,I,z-N,.75,.5)}for(let[I,N]of l)for(let[z,ne]of c){let fe=N-I,$=ne-z,me=(I+N)/2,G=(z+ne)/2,re=Le.zoneAt(me,G)===Le.CORE_ZONE;t.box("ground",Mt.curb,me,0,G,fe,.17,$),t.box("ground",re?Mt.paving:Mt.side,me,.02,G,fe-.5,.17,$-.5)}for(let[I,N]of a)for(let z=-u-96;z<112;z+=6)if(!zr(z,o,5)&&(t.box("ground",Mt.lane,I,0,z,.18,.02,2.6),N>8))for(let ne of[-1,1])t.box("ground",Mt.lane,I+ne*4.5,0,z,.14,.02,2.6);for(let[I,N]of o)for(let z=-u-96;z<u+96;z+=6)if(!zr(z,a,5)&&(t.box("ground",Mt.lane,z,0,I,2.6,.02,.18),N>8))for(let ne of[-1,1])t.box("ground",Mt.lane,z,0,I+ne*4.5,2.6,.02,.14);for(let[I,N]of a)for(let[z,ne]of o)for(let fe of[-1,1]){for(let $=-N+1;$<N;$+=1.1)t.box("ground",Mt.lane,I+$,0,z+fe*(ne+2),.5,.022,2.4);for(let $=-ne+1;$<ne;$+=1.1)t.box("ground",Mt.lane,I+fe*(N+2),0,z+$,2.4,.022,.5)}for(let{x:I,half:N}of Le.BRIDGES){let z=(h[0]+h[1])/2,ne=h[1]-h[0];t.box("ground",Mt.asphalt,I,-.6,z,N*2+1,.65,ne+2);for(let fe=-9;fe<=9;fe+=6)t.box("ground",Mt.lane,I,.05,z+fe,.18,.02,2.6);for(let fe of[-1,1]){t.box("wall",Mt.trim,I+fe*(N+.3),0,z,.6,1.1,ne+3),t.box("wall",Mt.concrete,I,-3,z+fe*5,N*2,2.5,1.6);for(let $ of h)t.box("wall",Mt.trim,I+fe*(N+.3),0,$,1.3,2.6,1.3),t.add("glow","ball",Mt.lamp,I+fe*(N+.3),3,$,.8,.8,.8),s.push({p:[I+fe*(N+.3),3,$],circ:xf(I+fe*3,$)})}}yield;function v(I,N,z,ne,fe,$={}){let me=fe*3.2,G=N-I,re=ne-z;G<6||re<6||(He&&p.push([I,N,z,ne]),t.push((I+N)/2,0,(z+ne)/2),th(t,Mt,n,G,re,fe,{...$,day:He,R2:g}),t.pop())}for(let I of Le.buildings)v(I.x0,I.x1,I.z0,I.z1,I.floors,I.kind==="hospital"?{col:He?"#d9d0bc":"#9a978c"}:{});yield;{let{x:I,z:N,r:z}=Le.helipad;t.add("ground","cyl","#55585a",I,.2,N,z*2,.06,z*2);for(let[ne,fe,$]of[[-3,1,8],[3,1,8],[0,6,1]])t.box("ground",Mt.lane,I+ne,.27,N,fe,.02,$)}{let I=Le.park;for(let N=0;N<30;N++){let z=n.range(I.x0+5,I.x1-5),ne=n.range(I.z0+5,I.z1-5);He?N%3?Hs(t,n,z,ne,n.range(.9,1.2)):xo(t,n,z,ne,n.range(1,1.7)):ro(t,Mt,n,z,ne,n.range(1,1.6))}}for(let I of Le.lots)for(let N=0;N*3+3<I.x1-I.x0;N++)n()<.8&&r.push({x:I.x0+2+N*3,z:(I.z0+I.z1)/2+(N%2?5:-5),ry:N%2?0:Math.PI});let b=[[-400,-330],[-320,-270],[-260,-211],...l.map(([I,N])=>[I+5,N-5]),[211,260],[270,320],[330,400]],_=[[-400,-340],[-330,-275],[-265,-211],...c.slice(0,4).map(([I,N])=>[I+5,N-5]),[84,111],[152,205],[215,270],[280,340]];for(let[I,N]of b)for(let[z,ne]of _){if(I>-u-1&&N<u+1&&z>-u-1&&ne<116)continue;let fe=Math.abs((I+N)/2)>u&&z>-200&&z<116;for(let $=ah(I);$<N-9;){let me=12+Math.floor(n()*6)*3;N-$-me<12&&(me=gf(N)-$);let G=ne-z>42&&n()<.7?ah(z+(ne-z)*n.range(.35,.65)):0;for(let[re,se]of G?[[ah(z),G-3],[G+3,gf(ne)]]:[[ah(z),gf(ne)]])if(n()<.9){let _e=Math.floor(n()*3)*3,Ce=He?1+(n()<.3):z>140?1+Math.floor(n()*2):fe?1+Math.floor(n()*3):2+Math.floor(n()*n()*7);v($,$+me,re+(n()<.5?_e:0),se,Ce,{plain:!0,roof:n.pick(["#1c2024","#23262a","#171b1f","#282725"])})}$+=me+(n()<.35?6:3)}}yield,nh(t,Mt,d);let E=[d.x,40.6,d.z];for(let I=0;I<18;I++){let N=I/18*6.283;Math.abs(Math.cos(N))>.94||Math.abs(Math.sin(N))>.94||(He?Hs(t,n,d.x+Math.cos(N)*27,d.z+Math.sin(N)*27,1.1):ro(t,Mt,n,d.x+Math.cos(N)*27,d.z+Math.sin(N)*27,1))}let T=(I,N,z)=>{let ne=[];Bc(t,Mt,I,N,z,!0,ne),s.push({p:ne[0],circ:xf(I,N),foot:[I,N]})};for(let[I,N]of a)for(let z=-178,ne=0;z<112;z+=27,ne++)if(!zr(z,o,3)){let fe=ne%2?1:-1;T(I+fe*(N+.8),z,-fe*Math.PI/2)}for(let[I,N]of o)for(let z=-178,ne=0;z<182;z+=27,ne++)if(!zr(z,a,3)){let fe=ne%2?1:-1;T(z,I+fe*(N+.8),fe>0?Math.PI:0)}for(let I=-178;I<182;I+=22)zr(I,a,2)||T(I,115,Math.PI);for(let I=0;I<150&&r.length<100;I++){let N=n()<.5,[z,ne]=n.pick(N?a:o),fe=n.range(-176,N?106:176),$=n.pick([-1,1])*(ne-1.2);if(zr(fe,N?o:a,7)||f.some(re=>Math.hypot((N?z:fe)-re.x,(N?fe:z)-re.z)<34))continue;let me=N?z+$:fe,G=N?fe:z+$;Math.hypot(me-d.x,G-d.z)<30||r.some(re=>Math.hypot(re.x-me,re.z-G)<6)||r.push({x:me,z:G,ry:(N?0:Math.PI/2)+n.range(-.1,.1)})}for(let[I,N,z]of Le.BLOCKED)ih(t,n,I,N,z);for(let[I,N,z,ne]of Le.fences)sh(t,Mt,n,I,N,z,ne);let y=(I,N)=>Math.abs(I)<u+1&&N>-u-1&&N<146;yield;let S=He?M0(t,s):null;He&&(S0(t),E0(p)),yield;let R=dM(i,t,(I,N,z,ne)=>I==="tower"?so:Math.hypot(N-d.x,ne-d.z)<8&&z>30?so:y(N,ne)?xf(N,ne):Gu),C=s.map(({p:I,circ:N})=>({p:I,circ:N,c:"#ff9d45",k:I[1]>5?290:90,r:34,...I[1]>5?{to:[I[0],0,I[2]],ang:1.2,pen:.7}:{}}));f.forEach((I,N)=>{let[z,ne]=I.d;for(let fe of[-1,1]){let $=I.half+3.5,me=I.x-ne*fe*$+z*1.5,G=I.z+z*fe*$+ne*1.5;C.push({p:[me,6,G],circ:Vm+N,c:"#dfeaff",k:900,r:62,to:[me+z*20+ne*fe*6,0,G+ne*20-z*fe*6],ang:.8,pen:.65})}});for(let[I,N]of[[0,13],[0,-13],[14,0],[-14,0]])C.push({p:[d.x+I,14,d.z+N],circ:so,c:"#ffd9a0",k:420,r:60});yield;let L=He?{power:new Float32Array(kr).fill(1),set(I,N){this.power[I]=N},flush(){}}:Ym(C,Le.zoneAt),P=Zm(s.filter(I=>I.p[1]>5));He||i.add(P);let H=$m([...s.map(({p:I,circ:N})=>({p:I,circ:N,c:"#ff9d45",k:.55,w:.9,l:3.6})),...s.filter(I=>I.p[2]>112).map(({p:I,circ:N})=>({p:[I[0],I[1]+3,I[2]],circ:N,c:"#ff9d45",k:.9,w:1.2,l:7})),{p:E,circ:so,c:"#fff0c8",k:1.1,w:3,l:12}]);He||i.add(H),yield;{let N=new Uint8Array(409600).fill(0);for(let ne=0;ne<640;ne++)for(let fe=0;fe<640;fe++){let $=Le.cellOf(fe-320,ne-320);N[ne*640+fe]=Le.grid.walk[$]||Math.hypot(fe-320-d.x,ne-320-d.z)<d.r+2?255:0}for(let ne of Le.buildings)for(let fe=Math.max(0,Math.floor(ne.z0+320));fe<ne.z1+320;fe++)N.fill(0,fe*640+Math.floor(ne.x0+320),fe*640+Math.floor(ne.x1+320));let z=new qt(N,640,640,ki);z.magFilter=z.minFilter=_t,z.unpackAlignment=1,z.needsUpdate=!0,It.tWalk.value=z}let D=f.map(I=>{let N=fo(I.half*2+8),z=N.userData;for(let ne of["broken","hurt","ok"])z.setState(ne);return N.position.set(I.x+I.d[0]*.7,0,I.z+I.d[1]*.7),N.rotation.y=Math.atan2(I.d[0],I.d[1]),i.add(N),N.traverse(ne=>{ne.castShadow=He&&!!ne.isMesh&&!ne.material.transparent}),N}),B=Le.zones.map(I=>{let N=po();return N.position.set(I.relay[0],Gs(...I.relay),I.relay[1]),i.add(N),N.traverse(z=>{z.castShadow=He&&!!z.isMesh&&!z.material.transparent}),N}),q=mo(15.5,.2);q.position.set(d.x,0,d.z),q.traverse(I=>{I.castShadow=!1}),i.add(q);let Y=mM(i,r,n);return{market:He?w0(i,S):null,power:L,gates:D,relays:B,mark:q,beacon:E,cones:P,wetLights:H,fleet:Y,tris:R,lamps:s}}function mM(i,e,t){let n=new zn({cyl:"cyl6"});rh(n);let s=e.length,r=Object.keys(n.parts).map(u=>{let f=new Ii(n.geometry(u),vn[u],s);return f.receiveShadow=!0,f.castShadow=He,f.frustumCulled=!1,i.add(f),[u,f]}),a=new ve,o=new ut,l=u=>{let f=e[u];o.position.set(f.x,f.y,f.z),o.rotation.set(0,f.ry,f.tilt),o.scale.set(1,f.flat,1),o.updateMatrix();for(let[,d]of r)d.setMatrixAt(u,o.matrix),d.instanceMatrix.needsUpdate=!0};e.forEach((u,f)=>{u.y=Gs(u.x,u.z),u.tilt=0,u.flat=1,r.find(d=>d[0]==="metal")[1].setColorAt(f,a.set(t.pick(Mt.cars))),l(f)});let c=null,h=()=>{if(c)return c;c=new Map;for(let u of e)for(let f=Math.floor((u.x-3)/8);f<=Math.floor((u.x+3)/8);f++)for(let d=Math.floor((u.z-3)/8);d<=Math.floor((u.z+3)/8);d++){let m=f*1e3+d;c.has(m)?c.get(m).push(u):c.set(m,[u])}return c};return{list:e,shove(u,f,d){let m=!1;for(let g=0;g<s;g++){let p=e[g],x=p.x-u,v=p.z-f,b=d+1.5,_=x*x+v*v;if(_>b*b||p.flat<1)continue;let E=Math.sqrt(_)||.01,T=b-E,y=p.x+x/E*T,S=p.z+v/E*T;Le.unitFree(y,S,1.2)&&!p.stuck?(p.x=y,p.z=S,p.ry+=(x*Math.cos(p.ry)-v*Math.sin(p.ry)>0?1:-1)*T*.18,p.y=Gs(y,S)):(p.stuck=!0,p.flat=.42,p.tilt=.07,m=!0),c=null,l(g)}return m},solid(u,f){let d=h().get(Math.floor(u/8)*1e3+Math.floor(f/8));if(d)for(let m of d){let g=u-m.x,p=f-m.z,x=Math.sin(m.ry),v=Math.cos(m.ry);if(Math.abs(g*v-p*x)<1.1&&Math.abs(g*x+p*v)<2.4)return!0}return!1}}}var vf={high:{px:37e5,aa:4,bloom:!0,dust:1,shadow:4096,cast:!0,moon:!0,sunGap:.3},mid:{px:21e5,aa:2,bloom:!0,dust:.6,shadow:4096,cast:!0,moon:!0,sunGap:.3},pad:{px:15e5,aa:2,bloom:!1,dust:.3,shadow:1024,cast:!1,moon:!1,sunGap:2},low:{px:1e6,aa:0,bloom:!1,dust:.3,shadow:1024,cast:!1,moon:!1,sunGap:2}},C0=30,vo=Math.tan(C0*Math.PI/360),_f=55*Math.PI/180,gM=64*Math.PI/180;function P0(i){let e=vf[i],t=1,n=1,s=1,r=new Ya({antialias:!1,powerPreference:"high-performance"});r.shadowMap.enabled=!0,r.shadowMap.type=cs,r.domElement.id="view",document.body.prepend(r.domElement),r.info.autoReset=!1;let a=new ui,o=new tn(C0,1,20,900);o.layers.enable(1);let l=new Ic(r,new Tt(4,4,{type:Ct,samples:e.aa}));l.addPass(new Dc(a,o));let c=new Ur(new Ue(4,4),.2,.6,1.15),h=c.setSize.bind(c);c.setSize=(R,C)=>h(R/2,C/2),c.enabled=e.bloom,l.addPass(c);let u={ex:{value:1.5},vg:{value:.85},hurt:{value:0},day:{value:0},sat:{value:.92},tDiffuse:{value:null}},f=new Nr(new et({uniforms:u,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float ex,vg,hurt,day,sat;varying vec2 vUv;float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec2 q=vUv-.5;vec3 c=texture2D(tDiffuse,vUv).rgb*ex;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c+=vec3(-.004,.002,.012)*(1.-l)*(1.-day);c*=1.-dot(q,q)*vg;c=mix(c,vec3(.42,.02,.01)*(l+.12),hurt*smoothstep(.12,.55,dot(q,q)*1.6));c=clamp(c,0.,1.);
      c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));c+=(hash(vUv*991.)-.5)*.022;gl_FragColor=vec4(c,1.);}`}));f.uniforms=f.material.uniforms=u,l.addPass(f);function d(){n=innerWidth,s=innerHeight;let R=Math.min(devicePixelRatio,Math.sqrt(e.px/(n*s)))*t;r.setPixelRatio(R),r.setSize(n,s),l.setPixelRatio(R),l.setSize(n,s),o.aspect=n/s,o.updateProjectionMatrix(),m.fit()}let m={x:0,z:0,d:200,zoom:1,map:0,wantMap:!1,base:190,shake:0,pitch:_f,focus:new k,radius:60,fit(){let R=10.4*Math.pow(s/1080,.4)*(e.dprHint??1);this.base=s/(2*vo*R),this.whole=Math.max(430/(2*vo),470/(2*vo*(n/s)))*.99},update(R,C,L,P){let H=P?1:1-Math.exp(-R*5.5);this.x+=(C-this.x)*H,this.z+=(L-this.z)*H;let D=P?1:1-Math.exp(-R*5);this.map+=((this.wantMap?1:0)-this.map)*D,this.map<.002&&(this.map=0);let B=this.map*this.map*(3-2*this.map),q=this.base*this.zoom,Y=q*Math.pow(this.whole/q,B),ue=_f+(gM-_f)*B,I=this.x*(1-B),N=this.z*(1-B)+-24*B;this.d+=(Y-this.d)*(P?1:1-Math.exp(-R*10)),this.map>0&&(this.d=Y),this.shake=Math.max(0,this.shake-R*2.2);let z=this.shake*this.shake*.9,ne=performance.now()*.05;this.focus.set(I,0,N),o.position.set(I+Math.sin(ne*1.3)*z,Math.sin(ue)*this.d+Math.cos(ne)*z,N+Math.cos(ue)*this.d),o.lookAt(I,0,N),o.near=Math.max(8,this.d-170-200*B),o.far=this.d+420+500*B,o.updateProjectionMatrix(),o.updateMatrixWorld(),o.userData.px=2*vo/r.domElement.height,this.radius=this.d*vo*1.3}},g=[],p=new ut,x=[],v=new di,b=new Oe,_=new cn;p.matrixAutoUpdate=!1,p.name="still",a.add(p),p.updateMatrixWorld=()=>{for(let R of p.children)R.isGroup&&E.has(R)&&R.updateMatrixWorld()};let E=new Set;function T(R,C=0,L=!1){R.updateWorldMatrix(!0,!0),!C&&!R.geometry.boundingSphere&&R.geometry.computeBoundingSphere();let P=C?new k().setFromMatrixPosition(R.matrixWorld):R.geometry.boundingSphere.center.clone().applyMatrix4(R.matrixWorld);g.push({o:R,x:P.x,y:P.y,z:P.z,r:C||R.geometry.boundingSphere.radius*R.matrixWorld.getMaxScaleOnAxis()}),a.remove(R),R.parent=p,L?E.add(R):R.traverse(H=>{H.isSkinnedMesh&&!H.skeleton.fixed&&(H.skeleton.update(),H.skeleton.fixed=!0,H.skeleton.update=()=>{})})}function y(){let R=r.shadowMap.needsUpdate,C=l.passes[0].camera;v.setFromProjectionMatrix(b.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse));let L=0;for(let P of g)_.center.set(P.x,P.y,P.z),_.radius=P.r,(R||v.intersectsSphere(_))&&(x[L++]=P.o);x.length=L,p.children=x}let S=new k;return{renderer:r,scene:a,camera:o,composer:l,look:u,rig:m,resize:d,tiers:vf,get W(){return n},get H(){return s},get tier(){return e},bloom:c,setScale(R){t=R,d()},get scale(){return t},setTier(R){e=vf[R],c.enabled=e.bloom,this.setSamples(e.aa),d()},setSamples(R){for(let C of[l.renderTarget1,l.renderTarget2])C.samples!==R&&(C.samples=R,C.dispose())},get samples(){return l.renderTarget1.samples},ground(R,C,L){S.set(R/n*2-1,1-C/s*2,.5).unproject(o).sub(o.position);let P=(.3-o.position.y)/Math.min(-.05,S.y);return L.x=o.position.x+S.x*P,L.z=o.position.z+S.z*P,L},keep:T,render(){r.info.reset(),y(),l.render(),r.shadowMap.needsUpdate=!1},census(){let R={},C={},L=B=>{for(let q=B;q;q=q.parent)if(q.name)return q.name;return""},P=r.renderBufferDirect;r.renderBufferDirect=function(B,q,Y,ue,I,N){let z=r.info.render,ne=z.calls,fe=z.triangles;P.call(r,B,q,Y,ue,I,N);let $=[B===o?"scene":B.isOrthographicCamera?"pass":"other",L(I),I.isInstancedMesh?"Instanced"+I.count:I.type,ue.name||ue.type+ue.id,Y.type==="InstancedBufferGeometry"?"inst":""].join(" "),me=R[$]??={calls:0,tris:0,objs:new Set};me.calls+=z.calls-ne,me.tris+=z.triangles-fe,me.objs.add(I.id)},this.render(),r.renderBufferDirect=P;let H=0,D=0;for(let B of a.children){let q=0,Y=0;B.traverse(()=>q++),B.traverseVisible(()=>Y++),H+=q,D+=Y;let ue=`${B.name||B.type}${B.children.length?"+"+B.children.length:""}`,I=C[ue]??={of:0,nodes:0,visited:0};I.of++,I.nodes+=q,I.visited+=Y}return{calls:Object.entries(R).map(([B,q])=>({k:B,calls:q.calls,tris:q.tris,objs:q.objs.size})).sort((B,q)=>q.calls-B.calls),nodes:H,visited:D,graph:Object.entries(C).sort((B,q)=>q[1].nodes-B[1].nodes).slice(0,14),particles:(()=>{let B=0;return a.traverse(q=>{let Y=q.geometry?.attributes,ue=Y?.a0?.data;if(!Y?.a3||ue?.stride!==16)return;let I=q.material.uniforms.uT.value,N=ue.array;for(let z=0;z<N.length;z+=16)N[z+3]>=0&&I>=N[z+3]&&I<N[z+3]+N[z+7]&&B++}),B})(),programs:r.info.programs.length,textures:r.info.memory.textures,geometries:r.info.memory.geometries}}}}var Hr=ks.time!=="day",I0=i=>i.map(e=>e.toFixed(1)).join(),_o=Hr?`uniform vec3 uAmb;uniform sampler3D tVC;uniform sampler2D tLamp,tDyn;uniform vec4 uLB,uDB;
  vec3 air(vec3 p){vec2 pw=texture(tLamp,(p.xz-uLB.xy)*uLB.zw).rg*2.;vec3 L=uAmb*mix(.4,1.,min(pw.g,1.)),q=(p-vec3(${I0(Vt.min)}))/vec3(${I0(Vt.size)});
  if(q.x>0.&&q.z>0.&&q.x<1.&&q.z<1.)L+=texture(tVC,vec3(q.x,clamp(q.y,.03,.97),q.z)).rgb*pw.r*.6*(1.-smoothstep(.9,1.6,q.y));
  return L+min(texture(tDyn,(p.xz-uDB.xy)*uDB.zw).rgb*.6*exp(-max(p.y,0.)*.07),vec3(2.6));}`:"uniform vec3 uAmb;vec3 air(vec3 p){return uAmb;}",yf={value:new ve},D0={value:null},Vs=null,Wi=null,yo=()=>Hr?{uAmb:yf,tVC:D0,tLamp:It.tLamp,tDyn:It.tDyn,uLB:It.uLB,uDB:It.uDB}:{uAmb:yf};function L0(i){if(Hr&&(D0.value=Fr.tVC?.value??null),!Vs)for(let a of i.children)a.isHemisphereLight&&(Vs=a),a.isDirectionalLight&&(Wi=a);if(!Vs)return;let e=Hr?2.2:1,t=Vs.intensity*.8*e,n=Wi?Wi.intensity*.5*e:0,s=yf.value;s.setRGB(Vs.color.r*t+(Wi?Wi.color.r*n:0),Vs.color.g*t+(Wi?Wi.color.g*n:0),Vs.color.b*t+(Wi?Wi.color.b*n:0));let r=(s.r+s.g+s.b)/3;s.setRGB((s.r+r)/2,(s.g+r)/2,(s.b+r)/2)}var xM=[-1,-1,0,1,-1,0,1,1,0,-1,1,0],Vr=()=>{let i=new Mn;return i.setAttribute("position",new Je(xM,3)),i.setIndex([0,1,2,0,2,3]),i},_s={transparent:!0,side:bt,depthWrite:!1,blending:pi,blendSrc:si,blendDst:Oi},N0=[.5,.72,.9,1],Gr=class{constructor(e,t){this.max=this.cap=e,this.n=t,this.a=new Float32Array(e*t);for(let n=3;n<this.a.length;n+=t)this.a[n]=-1e6;this.b=new ii(this.a,t),this.b.setUsage(Hi),this.ends=new Float64Array(e),this.rank=new Uint8Array(e),this.at=0,this.live=0,this.peak=0,this.lo=e,this.hi=-1,this.dropped=0,this.used=0}attrs(e,...t){let n=0;return t.forEach((s,r)=>{e.setAttribute("a"+r,new ei(this.b,s,n)),n+=s}),this.g=e,e.instanceCount=0,e}room(e){return this.live<this.cap*N0[e]}take(e,t,n=1){let s=this.at;if(this.live>=this.cap*N0[n]){if(n<3)return this.dropped++,-1;let r=-1,a=3;for(let o=0;o<64;o++){let l=(this.at+o*7)%this.cap;this.rank[l]<a&&(a=this.rank[l],r=l)}if(r<0)return-1;s=r,this.at=(r+1)%this.cap}else{for(;s<this.max&&this.ends[s]>e;)s++;if(s>=this.max){for(s=0;s<this.max&&this.ends[s]>e;)s++;if(s>=this.max)return-1}this.at=s+1,this.live++}return this.ends[s]=t,this.rank[s]=n,s<this.lo&&(this.lo=s),s>this.hi&&(this.hi=s),s>=this.used&&(this.used=s+1),s*this.n}flush(e){let t=0,n=0,s=this.ends;for(let r=0,a=this.used;r<a;r++)s[r]>e&&(t++,n=r+1);if(this.live=t,t>this.peak&&(this.peak=t),this.used=n,this.at=0,this.g.instanceCount=n,this.hi>=this.lo){let r=this.lo*this.n,a=(this.hi+1)*this.n;for(let o of this.b.updateRanges)r=Math.min(r,o.start),a=Math.max(a,o.start+o.count);this.b.clearUpdateRanges(),this.b.addUpdateRange(r,a-r),this.b.needsUpdate=!0,this.lo=this.max,this.hi=-1}}clear(){this.ends.fill(0),this.live=this.used=0}};var Ws=Pt(311),Sf=Math.PI*2,vM=0,_M=2,U0=4,F0=5,O0=6,bf={high:400,mid:250,low:120},yM=.22,Mf=2.5;function bM(){let e=document.createElement("canvas");e.width=256*4,e.height=256*2;let t=e.getContext("2d"),n=t.createImageData(256*4,256*2),s=n.data,r=(u,f)=>{let d=Math.sin(u*127.1+f*311.7)*43758.5453;return d-Math.floor(d)},a=(u,f)=>{let d=Math.floor(u),m=Math.floor(f),g=u-d,p=f-m,x=g*g*(3-2*g),v=p*p*(3-2*p);return(r(d,m)*(1-x)+r(d+1,m)*x)*(1-v)+(r(d,m+1)*(1-x)+r(d+1,m+1)*x)*v},o=(u,f)=>a(u,f)*.5+a(u*2.1,f*2.1)*.27+a(u*4.3,f*4.3)*.15+a(u*9,f*9)*.08,l=(u,f,d)=>{let m=Math.min(1,Math.max(0,(d-u)/(f-u)));return m*m*(3-2*m)},c=Array.from({length:11},(u,f)=>[-.86+f*.172+(r(f,3)-.5)*.08,(r(f,9)-.5)*.7,.05+r(f,5)*.045]);for(let u=0;u<2;u++)for(let f=0;f<4;f++){let d=f+u*4,m=d*13.7;for(let g=0;g<256;g++)for(let p=0;p<256;p++){let x=(p+.5)/256*2-1,v=(g+.5)/256*2-1,b=Math.hypot(x,v),_=Math.atan2(v,x),E=o(x*3+m,v*3+m),T=o(x*13+m,v*13),y=o(Math.cos(_)*5+m,Math.sin(_)*5+3),S=1-l(.88,1,Math.max(Math.abs(x),Math.abs(v))),R=.03,C=0;if(d<2)C=l(1.02,.18,b+(E-.5)*.7+(y-.5)*.7)*.93,R=.018+.05*l(.3,.9,b)+.035*T;else if(d<4){let P=b+(E-.5)*.24+(y-.5)*.12,H=l(.5,.4,P),D=l(.36,.5,P)*l(.74,.56,P),B=(x*.55-v*.83)/Math.max(b,.05),q=l(.62,.7,T)*l(1,.55,b);R=.02+H*(.05*Math.max(0,-B)+.02*E)+D*(.075+.075*B+.09*(T-.5))+q*.06,C=Math.max(H,D*.95,q*.8,l(.95,.4,P)*.5)}else if(d===U0){let P=.16+.1*(E-.5)+.05*Math.sin(x*9),H=Math.abs(v+(o(x*2,1)-.5)*.2),D=l(1,.75,Math.abs(x));C=Math.max(l(P*2.2,P*.9,H)*.9,l(.9,.2,H+(E-.5)*.8)*.6)*D,R=.02+.09*l(P*.8,P*1.3,H)*l(P*2.4,P*1.4,H)*(.5+T)}else if(d===F0)for(let P of c){let H=Math.hypot(x-P[0],v-P[1])/P[2]+(T-.5)*.7,D=l(1,.7,H),B=l(.8,1.1,H)*l(1.9,1.3,H);D>C&&(C=D,R=.02),B*.75>C&&(C=B*.75,R=.11)}let L=((u*256+g)*256*4+f*256+p)*4;s[L]=s[L+1]=s[L+2]=255*Math.sqrt(Math.min(1,Math.max(0,R))),s[L+3]=255*Math.min(1,Math.max(0,C*S))}}t.putImageData(n,0,0);for(let u=O0;u<8;u++)for(let f=0;f<22;f++){let d=(u-4)*256+128+(r(f,u)+r(f,u+9)-1)*256*.42,m=256*1.5+(r(f,u+4)+r(f,u+5)-1)*256*.42;t.save(),t.translate(d,m),t.rotate(r(f,7+u)*Sf),t.fillStyle="#b4b4b4",t.fillRect(-9,-2.6,18,5.2),t.fillStyle="#ffffff",t.fillRect(-9,-2.6,14,1.8),t.fillStyle="#4a4a4a",t.fillRect(7,-2.6,3,5.2),t.restore()}let h=new Di(e);return h.premultiplyAlpha=!1,h.anisotropy=4,h}function B0(i){let e=bf.high,t=new Float32Array(e*12),n=new ii(t,12),s=new Mn;n.setUsage(Hi),s.setAttribute("position",new Je([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),s.setIndex([0,2,1,0,3,2]),["a0","a1","a2"].forEach((m,g)=>s.setAttribute(m,new ei(n,4,g*4)));let r={value:0},a=new it(s,new et({..._s,uniforms:{uT:r,map:{value:bM()},...yo()},vertexShader:`attribute vec4 a0,a1,a2;uniform float uT;varying vec2 q,uv2;varying vec3 L;varying vec4 k;${_o}
      void main(){float age=uT-a1.w,out_=clamp((a2.y-uT)/${Mf.toFixed(1)},0.,1.);if(age<0.||out_<=0.||a1.x<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
      float s=sin(a0.w),c=cos(a0.w);vec2 p=position.xz*a1.xy;vec3 w=vec3(a0.x+p.x*c+p.y*s,a0.y+.03,a0.z-p.x*s+p.y*c);L=air(w)*.3183;q=position.xz;uv2=(vec2(mod(a1.z,4.),floor(a1.z/4.))+vec2(q.x*.5+.5,q.y*.5+.5))*vec2(.25,.5);uv2.y=1.-uv2.y;
      k=vec4(a2.x*out_*smoothstep(0.,.08,age),a2.z*exp(-age*.75),a2.w,0.);vec4 m=viewMatrix*vec4(w,1.);m.xyz+=normalize(-m.xyz)*.3;gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec2 q,uv2;varying vec3 L;varying vec4 k;uniform sampler2D map;void main(){vec4 t=texture2D(map,uv2);float l=t.r*t.r,a=t.a*k.x;vec3 c=mix(vec3(1.,.97,.92),vec3(.95,.62,.22)*1.6,k.z)*l*L*${He?"1.6":"2.2"};float e=k.y*t.a*smoothstep(.05,.012,l)*(1.-dot(q,q));gl_FragColor=vec4(c*a+vec3(1.5,.34,.05)*e*e,a);}`}));a.frustumCulled=!1,a.layers.set(1),a.renderOrder=1,a.name="fx",a.visible=!1,i.add(a);let o=e,l=0,c=0,h=!1,u=[0,0],f=m=>{let g=Math.round(o*yM);return m?[o-g,g]:[0,o-g]};function d(m,g,p,x,v,b,_,E,T=0,y=0){let[S,R]=f(m),C=S+u[m]%R,L=C*12;u[m]=(u[m]+1)%R,t[L]=g,t[L+1]=Gs(g,p),t[L+2]=p,t[L+3]=x,t[L+4]=v,t[L+5]=b,t[L+6]=_,t[L+7]=l,t[L+8]=E,t[L+9]=1e9,t[L+10]=T,t[L+11]=y;let P=S+(u[m]+5)%R,H=P*12;t[H+4]>0&&t[H+9]>l+Mf&&(t[H+9]=l+Mf),h=!0}return{mesh:a,scorch:(m,g,p)=>d(0,m,g,Ws()*Sf,p,p*(.85+Ws()*.3),vM+(Ws()<.5?0:1),.9,p>3?.9:.4),crater:(m,g,p)=>d(0,m,g,(Ws()-.5)*.9,p,p,_M+(Ws()<.5?0:1),1,1.1),gouge:(m,g,p,x,v,b)=>d(0,m,g,Math.atan2(-x,p),v/2,b,U0,.95,.7),pits:(m,g,p,x,v,b=.9)=>d(0,m,g,Math.atan2(-x,p),v/2,b,F0,.95,.5),casings:(m,g,p=1.3)=>d(1,m,g,Ws()*Sf,p,p,O0+(Ws()<.5?0:1),1,0,1),quality(m){let g=bf[m]??bf.low;if(g!==o){o=g;for(let p=g;p<e;p++)t[p*12+4]=0;u[0]=u[1]=0,h=!0}},update(m){if(l=r.value=m,!h)return;h=!1,n.needsUpdate=!0,c=0;let g=0;for(let p=0;p<o;p++)t[p*12+4]>0&&(g=p+1,t[p*12+9]>m&&c++);s.instanceCount=g,a.visible=g>0},count:()=>c,clear(){t.fill(0),u[0]=u[1]=0,h=!0}}}var MM=0;var SM=3,wM=4,oh=72,lh=40,bo=120,ch=16;function k0(i,e,t){let n=[],s=[];for(let p=0;p<=oh;p++)if(n.push(p/oh,-1,0,p/oh,1,0),p<oh){let x=p*2;s.push(x,x+2,x+1,x+1,x+2,x+3)}let r=new Mn;r.setAttribute("position",new Je(n,3)),r.setIndex(s);let a=new Float32Array(bo*ch),o=new ii(a,ch);o.setUsage(Hi),["a0","a1","a2","a3"].forEach((p,x)=>r.setAttribute(p,new ei(o,4,x*4)));let l=new it(r,new et({..._s,side:bt,uniforms:{uT:e,uPx:t},vertexShader:`attribute vec4 a0,a1,a2,a3;uniform float uT,uPx;varying vec4 c;varying vec2 q;varying vec4 k;
      void main(){float t=uT-a2.x,u=clamp(t/a2.y,0.,1.);if(a1.w<=0.||t<0.||t>a2.y){gl_Position=vec4(2.,2.,2.,1.);return;}
      float R=mix(a2.w,a0.z,u),v=position.y;vec3 w=vec3(a0.x,a3.w,a0.y);vec4 o=viewMatrix*vec4(w,1.);float px=-o.z*uPx,W=max(a2.z,px*1.1);c=a1;k=vec4(a0.w,u,0.,0.);
      if(a0.w<1.5){float an=a0.w<.5?position.x*6.28319:a3.x+(position.x*2.-1.)*a3.y;vec2 d=vec2(sin(an),cos(an));w.xz+=d*(R+v*W);q=vec2(position.x,v);if(a0.w>.5)c.a*=smoothstep(0.,.12,min(position.x,1.-position.x));}
      else if(a0.w<2.5){vec2 d=vec2(sin(a3.x),cos(a3.x));w.xz+=d*R*position.x+vec2(d.y,-d.x)*v*W;q=vec2(R*position.x,v);k.z=a3.y;}
      else{float an=position.x*6.28319,r=v*.5+.5;vec2 d=vec2(sin(an),cos(an));w.xz+=d*R*r;q=d*r;k.w=a0.x+a0.y;}
      vec4 m=viewMatrix*vec4(w,1.);m.xyz+=normalize(-m.xyz)*.35;gl_Position=projectionMatrix*m;if(a3.z>.5)gl_Position.z=-gl_Position.w*.98;}`,fragmentShader:`varying vec4 c;varying vec2 q;varying vec4 k;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
      void main(){float a=c.a;vec3 l=c.rgb;
      if(k.x<2.5){a*=1.-smoothstep(.55,1.,abs(q.y));if(k.z>0.)a*=step(.42,fract(q.x/k.z));gl_FragColor=vec4(l*a,a*${He?".95":".6"});return;}
      float r=length(q);if(k.x<3.5){a*=1.-smoothstep(.97,1.,r);gl_FragColor=vec4(l*a,a*${He?".8":".35"});return;}
      float e=r+(n(q*3.+k.w)-.5)*.5+(n(q*9.+k.w)-.5)*.16,s=smoothstep(0.,.07,k.y)*(1.-smoothstep(.75,1.,k.y)),b=n(q*7.+vec2(0.,k.y*9.));a*=(1.-smoothstep(.78,.86,e))*s;float rim=smoothstep(.62,.8,e);gl_FragColor=vec4(l*(.42+.55*rim+.9*smoothstep(.72,.8,b))*a,a*.86);}`}));l.frustumCulled=!1,l.layers.set(1),l.renderOrder=4,l.name="fx",i.add(l);let c=0,h=0,u=0,f=!0,d=new Float64Array(bo);function m(p,x,v,b,_,E,T,{life:y=1,k:S=1,from:R=_,dir:C=0,half:L=0,over:P=!1,y:H=.2,delay:D=0}={}){let B=p*ch;a[B]=v,a[B+1]=b,a[B+2]=_,a[B+3]=x,a[B+4]=T[0],a[B+5]=T[1],a[B+6]=T[2],a[B+7]=S,a[B+8]=c+D,a[B+9]=y,a[B+10]=E,a[B+11]=R,a[B+12]=C,a[B+13]=L,a[B+14]=P?1:0,a[B+15]=H,d[p]=c+D+y,f=!0}let g=(...p)=>{let x=lh,v=lh;for(;x<bo&&d[x]>c;x++)d[x]<d[v]&&(v=x);m(x<bo?x:v,...p)};return{mesh:l,ring:(p,x,v,b,_,E)=>g(MM,p,x,v,b,_,E),pool:(p,x,v,b,_)=>g(wM,p,x,v,0,b,_),disc:(p,x,v,b,_)=>g(SM,p,x,v,0,b,_),show(p,x,v,b,_,E,T){h<lh&&(m(h,p,x,v,b,_,E,{...T,life:1e6}),h++)},update(p){c=p;for(let v=h;v<u;v++)a[v*ch+7]=0,d[v]=0,f=!0;u=h,h=0;let x=u;for(let v=lh;v<bo;v++)d[v]>p&&(x=v+1);r.instanceCount=x,l.visible=x>0,f&&(o.needsUpdate=!0,f=!1)},clear(){a.fill(0),d.fill(0),f=!0}}}var z0=256,ft=Pt(77),Mo=Math.PI*2,{sin:qi,cos:Xi,sqrt:H0,max:So,min:jT,round:G0,hypot:EM}=Math;function Rf(){let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d"),t=e.createImageData(256,256),n=(o,l)=>{let c=Math.sin(o*127.1+l*311.7)*43758.5453;return c-Math.floor(c)},s=(o,l)=>{let c=Math.floor(o),h=Math.floor(l),u=o-c,f=l-h,d=u*u*(3-2*u),m=f*f*(3-2*f);return(n(c,h)*(1-d)+n(c+1,h)*d)*(1-m)+(n(c,h+1)*(1-d)+n(c+1,h+1)*d)*m},r=(o,l)=>s(o,l)*.5+s(o*2.1,l*2.1)*.27+s(o*4.3,l*4.3)*.15+s(o*8.7,l*8.7)*.08;for(let o=0;o<256;o++)for(let l=0;l<256;l++){let c=(l>>7)+(o>>7)*2,h=((l&127)-63.5)/63.5,u=((o&127)-63.5)/63.5,f=r(h*2+c*9,u*2),d=r(h*2+5,u*2+c*7),m=Math.hypot(h,u)+(f-.5)*.75,g=Math.min(1,Math.max(0,(.86-m)/.7)),p=(l+o*256)*4;t.data[p]=t.data[p+1]=t.data[p+2]=255,t.data[p+3]=255*g*g*(3-2*g)*Math.min(1,.45+1.1*r(h*3.4+d*2.4+c*5,u*3.4+f*2.4))*Math.min(1,Math.max(0,(1-Math.hypot(h,u))*6))}e.putImageData(t,0,0);let a=new Di(i);return a.premultiplyAlpha=!1,a}var TM=0,AM=1,Wr=2,RM=3,V0=5;var qs=9,W0=10,CM=11;var q0=13,wf={high:{parts:1500,trac:256,trail:600,cols:6,k:1,seg:12,bits:300},mid:{parts:900,trac:160,trail:350,cols:4,k:.62,seg:9,bits:160},low:{parts:400,trac:96,trail:160,cols:2,k:.34,seg:5,bits:60}},X0=[1.5,-.7],Y0="vec2(1.5,-.7)",PM="float hi=max(max(c.r,c.g),max(c.b,.001)),pa=clamp(hi*2.6,.3,1.);",[Ef,Tf,Af]=He?[.46,.37,.26]:[.34,.33,.33];function Z0(i,{dust:e=1}={}){let t={value:0},n={value:.001},s=B0(i),r=k0(i,t,n),a=wf.high,o="",l=0,c=0,h=new Gr(1500,16),u=h.attrs(Vr(),4,4,4,4),f=new it(u,new et({..._s,uniforms:{uT:t,uPx:n,map:{value:Rf()},...yo()},vertexShader:`attribute vec4 a0,a1,a2,a3;uniform float uT,uPx;varying vec2 q,uv2;varying vec3 c,L;varying float u,T;${_o}
      float h(float x){return fract(sin(x*78.233)*43758.5453);}
      void main(){float t=uT-a0.w,life=a1.w;T=a2.z;if(t<0.||t>life){gl_Position=vec4(2.,2.,2.,1.);return;}
      u=t/life;c=a3.rgb;q=position.xy;L=vec3(0.);float drag=a3.w;vec3 v=a1.xyz,p=a0.xyz+v*(drag>0.?(1.-exp(-drag*t))/drag:t);p.y+=.5*a2.w*t*t;
      float s=mix(a2.x,a2.y,1.-(1.-u)*(1.-u)),sd=h(a0.x+a0.z*1.7+a0.w);uv2=(position.xy*.5+.5)*.5+vec2(floor(sd*2.),floor(h(sd)*2.))*.5;
      if(T>.5&&T<1.5||T>8.5&&T<11.5||T>12.5){if(T<11.5||T>12.5)p.xz+=${Y0}*t*u;p.y=max(p.y,.1);L=air(p)*.3183;L/=1.+.22*max(L.r,max(L.g,L.b));}
      if(T>4.5&&T<5.5||T>9.5&&T<10.5){s=mix(a2.x,a2.y,1.-pow(1.-u,2.5));vec2 k=position.xy*s;gl_Position=projectionMatrix*viewMatrix*vec4(p.x+k.x,a0.y,p.z+k.y,1.);return;}
      vec4 m=viewMatrix*vec4(p,1.);
      if(T>10.5&&T<11.5){vec4 b=viewMatrix*vec4(mix(a0.xyz,p,smoothstep(.15,1.,u)*.8),1.);vec2 d=m.xy-b.xy;float l=length(d);d=l>.05?d/l:vec2(0.,1.);float e=position.y*.5+.5,W=a2.x*mix(.45,1.,e)+a2.y*u*e;m=mix(b,m,e);m.xy+=d*position.y*W*.8+vec2(-d.y,d.x)*position.x*W;}
      else if(T>2.5&&T<3.5){vec3 w=v*exp(-drag*t);w.y+=a2.w*t;vec2 d=(viewMatrix*vec4(w,0.)).xy;float l=length(d);d=l>.001?d/l:vec2(0.,1.);float W=max(a2.x,-m.z*uPx*.9);m.xy+=d*position.y*(W+l*.022)+vec2(-d.y,d.x)*position.x*W;}
      else if(T>11.5&&T<12.5)m.xy+=position.xy*max(s,-m.z*uPx*11.);
      else{float a=sd*6.28+(sd-.5)*u*1.5,k=cos(a),n=sin(a);s=max(s,T>5.5&&T<7.5?-m.z*uPx*2.:0.);m.xyz+=normalize(-m.xyz)*min(s*.6,3.);m.xy+=mat2(k,n,-n,k)*position.xy*s;q=T>12.5||T<1.5||T>8.5?mat2(k,n,-n,k)*position.xy:position.xy;}
      gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec2 q,uv2;varying vec3 c,L;varying float u,T;uniform sampler2D map;
      vec3 heat(float t){vec3 k=mix(vec3(.11,.008,.0),vec3(1.7,.42,.06),smoothstep(0.,.5,t));return mix(k,vec3(2.5,1.25,.36),smoothstep(.55,1.,t));}
      float lit(float d){return .52+.62*smoothstep(-.9,.9,q.y-q.x*.4)+.8*(d-.42);}
      void main(){float r=dot(q,q),f=max(1.-u,0.);
      if(T<.5){float d=texture2D(map,uv2).a,ht=clamp(d*1.5+f*.8-.62,0.,1.),a=smoothstep(u*.62,u*.62+.34,d)*smoothstep(0.,.3,f)*min(1.,u*14.+.2);gl_FragColor=vec4(heat(ht)*c*a,a*.45);return;}
      if(T<1.5){float d=texture2D(map,uv2).a,a=d*smoothstep(0.,.10,u)*f*sqrt(f);vec3 s=L*${He?".17":".085"}*lit(d);gl_FragColor=vec4((s+c*(1.-smoothstep(0.,.35,u)))*a,a*.9);return;}
      if(T>12.5){float d=texture2D(map,uv2).a,h1=clamp(1.-u/max(c.r,.001),0.,1.),ht=clamp(d*1.15+h1*1.5-1.05,0.,1.),k=smoothstep(.0,.22,ht);
        float a=smoothstep(.02+u*.26,.34+u*.42,d)*min(1.,.35+u*30.)*(1.-smoothstep(.45,1.,u));gl_FragColor=vec4(mix(L*c.g*lit(d),heat(ht)*c.b,k)*a,a*mix(.94,.6,k));return;}
      if(T<2.5){float k=max(1.-r,0.);k*=k;gl_FragColor=vec4(c*k*k*f*f,0.);return;}
      if(T<3.5){gl_FragColor=vec4(c*max(1.-q.x*q.x,0.)*f,0.);return;}
      if(T<5.5){float s=sqrt(r);float k=smoothstep(.72,.96,s)*(1.-smoothstep(.96,1.,s));${He?PM+"k*=f*f*pa*.8;gl_FragColor=vec4(c/hi*k,k*.8);return;":"gl_FragColor=vec4(c*k*f*f,0.);return;"}}
      if(T<6.5){float s=sqrt(r);if(s>1.)discard;gl_FragColor=vec4(c*(pow(1.-s,2.)+1.6*exp(-r*18.)),0.);return;}
      if(T<8.5){float k=max(1.-r,0.);gl_FragColor=vec4(c*k*k*k*sin(min(u*8.,1.)*1.57)*f,0.);return;}
      if(T<9.5){float d=texture2D(map,uv2).a,a=d*smoothstep(0.,.14,u)*f*.5;gl_FragColor=vec4(${Hr?"c*L*lit(d)*.62":"c*(.66+.5*smoothstep(-.7,.8,q.y-q.x*.4))"}*a,a);return;}
      if(T<10.5){float s=sqrt(r),an=atan(q.y,q.x),n=texture2D(map,vec2(an*.32,s*.5+.1)).a*.6+texture2D(map,q*.42+.5).a*.7;float k=smoothstep(.30,.92,s)*(1.-smoothstep(.88,1.,s+(n-.5)*.16))*smoothstep(.34,.80,n)*f*sqrt(f);k=min(k,.55);gl_FragColor=vec4(c*L*${He?"1.":"1.3"}*k,k*.9);return;}
      if(T<11.5){float y=q.y*.5+.5,n=texture2D(map,vec2(q.x*.22+.25,y*.42-u*.25)+floor(uv2*2.)*.5).a,w=1.-smoothstep(.25,1.,abs(q.x)),a=smoothstep(.10+u*.35,.55+u*.3,n*w*(.6+.6*y)*(1.-smoothstep(.55,1.,y)))*(1.-smoothstep(.55,1.,u));
        vec3 k=c*L*(.7+.7*n)+vec3(1.9,.55,.09)*max(0.,1.-u*4.5)*(1.-y*.6);gl_FragColor=vec4(k*a,a*.92);return;}
      vec2 p=q*vec2(1.,1.);vec2 b=abs(p-vec2(0.,-.12))-vec2(.17,.40);float o=length(max(b,0.))+min(max(b.x,b.y),0.),tip=length(p-vec2(0.,.30))-.17;o=min(o,tip)-.05;float sl=max(abs(dot(p,vec2(.7071,-.7071)))-.055,abs(dot(p,vec2(.7071)))-.86),gap=abs(dot(p,vec2(.7071,-.7071)))-.13;
      float w=fwidth(q.y)*1.2,k=max((1.-smoothstep(0.,w,abs(o)-.05))*smoothstep(0.,w,gap),1.-smoothstep(0.,w,sl)),e=1.-smoothstep(0.,w*2.,min(abs(o)-.13,sl-.09));gl_FragColor=vec4(c*k*1.15,max(k,e*.75));}`}));f.frustumCulled=!1,f.layers.set(1),f.renderOrder=6,f.name="fx",i.add(f);let d=1;function m(V,O,ie,Q,j,w,M,F,K,Z,de,ge,ae,he=0,xe=0,U=0){let oe=l+U,J=h.take(l,oe+F,d);if(J<0)return;let pe=h.a;pe[J]=O,pe[J+1]=ie,pe[J+2]=Q,pe[J+3]=oe,pe[J+4]=j,pe[J+5]=w,pe[J+6]=M,pe[J+7]=F,pe[J+8]=K,pe[J+9]=Z,pe[J+10]=V,pe[J+11]=he,pe[J+12]=de,pe[J+13]=ge,pe[J+14]=ae,pe[J+15]=xe}let g=new Gr(256,16),p=new it(g.attrs(Vr(),4,4,4,4),new et({..._s,uniforms:{uT:t,uPx:n},vertexShader:`attribute vec4 a0,a1,a2,a3;uniform float uT,uPx;varying vec2 q;varying vec3 c;varying float w0;
      void main(){float t=uT-a0.w,D=distance(a0.xyz,a1.xyz),h=(t+.004)*a1.w,L=min(a3.x,D*.7),wk=a3.y;if(t<0.||wk<=0.&&h-L>D||wk>0.&&t>D/a1.w+wk){gl_Position=vec4(2.,2.,2.,1.);return;}
      vec3 d=(a1.xyz-a0.xyz)/D;vec3 a=wk>0.?a0.xyz:a0.xyz+d*max(h-L,0.),b=a0.xyz+d*min(h,D);w0=wk;vec4 A=viewMatrix*vec4(a,1.),B=viewMatrix*vec4(b,1.);vec2 e=B.xy-A.xy;e=length(e)>1e-4?normalize(e):vec2(0.,1.);vec4 m=mix(A,B,position.y*.5+.5);
      float f=wk>0.?max(0.,1.-(t-distance(a0.xyz,mix(a,b,position.y*.5+.5))/a1.w)/wk):1.;float w=max(a2.w*(wk>0.?1.6-.6*f:1.),-m.z*uPx*.85);m.xy+=vec2(-e.y,e.x)*position.x*w+e*position.y*w*.5;q=position.xy;c=a2.rgb*f*f;gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec2 q;varying vec3 c;varying float w0;void main(){float k=1.-q.x*q.x,y=q.y*.5+.5;if(w0>0.){k*=k;gl_FragColor=vec4(c*k,0.);return;}k*=(.18+.82*y*y);gl_FragColor=vec4(c*(k+k*k*k*y*.8),${He?"k*.55":"0."});}`}));p.frustumCulled=!1,p.layers.set(1),p.renderOrder=7,p.name="fx",i.add(p);function x(V,O,ie,Q,j,w,M,F,K,Z,de,ge=0,ae=0,he=0){let xe=l+ge,U=g.take(l,xe+EM(Q-V,j-O,w-ie)/M+.02+(ae||6)/M+he,d);if(U<0)return;let oe=g.a;oe[U]=V,oe[U+1]=O,oe[U+2]=ie,oe[U+3]=xe,oe[U+4]=Q,oe[U+5]=j,oe[U+6]=w,oe[U+7]=M,oe[U+8]=K,oe[U+9]=Z,oe[U+10]=de,oe[U+11]=F,oe[U+12]=ae||M*.035,oe[U+13]=he}let v=new Gr(600,16),b=new it(v.attrs(Vr(),4,4,4,4),new et({..._s,uniforms:{uT:t,uPx:n,map:f.material.uniforms.map,...yo()},vertexShader:`attribute vec4 a0,a1,a2,a3;uniform float uT,uPx;varying vec2 q;varying vec3 c;varying vec4 k;${_o}
      vec3 at(float s){return a0.xyz+a1.xyz*s+vec3(0.,.5*a1.w*s*s,0.);}
      void main(){float t=uT-a0.w;if(t<a2.x||t>a2.y+a2.w){gl_Position=vec4(2.,2.,2.,1.);return;}
      float e=min(mix(a2.x,a2.y,position.y*.5+.5),t),age=t-e,u=clamp(age/a2.w,0.,1.);vec3 p=at(e),v=a1.xyz+vec3(0.,a1.w*e,0.);
      float sp=length(v),n=e*sp*.05+a0.w*3.;p.xz+=${Y0}*age*.9+vec2(sin(n*2.3),cos(n*1.9))*u*1.3;p.y+=age*.5;c=a3.rgb*air(p)*.3183;
      vec4 m=viewMatrix*vec4(p,1.);vec2 d=(viewMatrix*vec4(v,0.)).xy;float l=length(d);d=l>.01?d/l:vec2(0.,1.);float w=max(a2.z*(.6+3.4*sqrt(u)),-m.z*uPx);m.xy+=vec2(-d.y,d.x)*position.x*w;q=vec2(position.x,e*sp/9.);k=vec4(age,u,a3.w,0.);gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec2 q;varying vec3 c;varying vec4 k;uniform sampler2D map;void main(){float n=texture2D(map,vec2(q.x*.24+.25,fract(q.y*.13)*.44+.03)).a+.35*texture2D(map,vec2(q.x*.2+.75,fract(q.y*.31)*.44+.03)).a,r=1.-q.x*q.x;
      float a=smoothstep(.10+k.y*.42,.75+k.y*.35,n*r*sqrt(r))*abs(k.z)*pow(max(1.-k.y,0.),.8)*smoothstep(0.,.03,k.x);float g=k.z>0.?exp(-k.x*20.):0.;vec3 fl=mix(vec3(2.1,.62,.10),vec3(3.6,2.5,1.3),g*g)*g*r*r;gl_FragColor=vec4(c*(.75+.5*n)*a*(1.-g)+fl,a*(1.-g));}`}));b.frustumCulled=!1,b.layers.set(1),b.renderOrder=5,b.name="fx",i.add(b);function _(V,O,ie,Q,j,w,M,F,K,Z,de,ge=.75,ae=He?.62:.52,he=0){for(let xe=0;xe<de;xe++){let U=xe/de*F,oe=(xe+1)/de*F,J=v.take(l,l+he+oe+Z,d);if(J<0)return;let pe=v.a;pe[J]=V,pe[J+1]=O,pe[J+2]=ie,pe[J+3]=l+he,pe[J+4]=Q,pe[J+5]=j,pe[J+6]=w,pe[J+7]=M,pe[J+8]=U,pe[J+9]=oe,pe[J+10]=K,pe[J+11]=Z,pe[J+12]=ae,pe[J+13]=ae*.98,pe[J+14]=ae*.95,pe[J+15]=ge}}let E=16,T=112,y=new Float32Array(T*12),S=new ii(y,12),R=Vr();S.setUsage(Hi),["a0","a1","a2"].forEach((V,O)=>R.setAttribute(V,new ei(S,4,O*4))),R.instanceCount=T;let C=E,L=new ui,P=new ni(-1,1,1,-1,0,1),H=new Tt(z0,z0,{count:2,type:Ct,depthBuffer:!1});for(let V of H.textures)V.generateMipmaps=!1;{let V=new it(R,new et({glslVersion:Va,transparent:!0,depthTest:!1,depthWrite:!1,blending:pi,blendSrc:si,blendDst:si,uniforms:{uT:t,box:It.uDB},vertexShader:"in vec4 a0,a1,a2;uniform float uT;uniform vec4 box;out vec2 q;out vec3 c;out float h,r;void main(){float t=uT-a2.x,u=t/a2.y;if(a2.x<0.||u<0.||u>1.||a0.w<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}r=a0.w;h=a0.y;float k=(1.-u);c=a1.rgb*mix(k*k*k,1.,a2.z)*min(1.,t*60.+.3);q=position.xy*r;gl_Position=vec4(((a0.xz+q-box.xy)*box.zw)*2.-1.,0.,1.);}",fragmentShader:"in vec2 q;in vec3 c;in float h,r;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;void main(){float d2=dot(q,q)+h*h,s=sqrt(d2)/length(vec2(r,h));float e=max(1.-dot(q,q)/(r*r),0.);float k=e*e/max(d2,3.);vec3 l=c*k;float w=dot(l,vec3(.4,.5,.1));o0=vec4(l,1.);o1=vec4(vec3(-q.x,h,-q.y)/sqrt(d2)*w,w);}"}));V.frustumCulled=!1,L.add(V)}It.tDyn.value=H.textures[0],It.tDynD.value=H.textures[1],It.uDB.value.set(Vt.min[0],Vt.min[2],1/Vt.size[0],1/Vt.size[2]);let D=1,B=0;function q(V,O,ie,Q,j,w,M,F,K){let Z=C*12,de=y;++C===T&&(C=E),de[Z]=V,de[Z+1]=O,de[Z+2]=ie,de[Z+3]=Q,de[Z+4]=w*j,de[Z+5]=M*j,de[Z+6]=F*j,de[Z+7]=0,de[Z+8]=l,de[Z+9]=K,de[Z+10]=0,de[Z+11]=0,D=So(D,l+K+.1)}function Y(V,O,ie,Q,j,w,M,F){if(B>=E)return;let K=B++*12,Z=y;Z[K]=V,Z[K+1]=O,Z[K+2]=ie,Z[K+3]=Q,Z[K+4]=w*j,Z[K+5]=M*j,Z[K+6]=F*j,Z[K+8]=So(0,l-1),Z[K+9]=1e9,Z[K+10]=1}let ue={uT:t,c:{value:new k},box:{value:new k(120,60,90)},k:{value:.2},len:{value:1.6},uPx:n},I=Math.round(7e3*e),N=new Float32Array(I*8);for(let V=0;V<I;V++){let O=ft(),ie=ft(),Q=ft(),j=ft();N.set([O,ie,Q,j,O,ie,Q,j+2],V*8)}let z=new yt;z.setAttribute("position",new vt(new Float32Array(I*6),3)),z.setAttribute("a",new vt(N,4));let ne=new br(z,new et({transparent:!0,depthWrite:!1,blending:An,uniforms:ue,vertexShader:"attribute vec4 a;uniform vec3 c,box;uniform float uT,len;varying float o;void main(){float e=step(1.5,a.w),s=a.w-2.*e;float y=fract(a.y-uT*(.75+.35*s)*26./box.y);vec3 p=vec3(fract(a.x-c.x/(2.*box.x)-uT*.02)-.5,y,fract(a.z-c.z/(2.*box.z))-.5);p=vec3(c.x+p.x*2.*box.x,p.y*box.y,c.z+p.z*2.*box.z);p+=vec3(.16,1.,0.)*e*len*(.5+.8*s);o=mix(.35,1.,e)*(.5+.5*s);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"uniform float k;varying float o;void main(){gl_FragColor=vec4(vec3(.50,.62,.78)*k*o,1.);}"}));ne.frustumCulled=!1,ne.layers.set(1),ne.renderOrder=8,ne.name="weather",He||i.add(ne);let fe=Math.round(1600*e),$=Vr(),me=new Float32Array(fe*4);for(let V=0;V<fe*4;V++)me[V]=ft();$.setAttribute("a",new Un(me,4)),$.instanceCount=fe;let G=new it($,new et({transparent:!0,depthWrite:!1,blending:An,uniforms:ue,vertexShader:"attribute vec4 a;uniform vec3 c,box;uniform float uT;varying vec2 q;varying float u;void main(){float t=uT*2.6+a.w,n=floor(t);u=fract(t);vec2 r=fract(a.xy+n*vec2(.754,.569));vec3 p=vec3(c.x+(fract(r.x-c.x/(2.*box.x))-.5)*2.*box.x,.06,c.z+(fract(r.y-c.z/(2.*box.z))-.5)*2.*box.z);q=position.xy;p.xz+=q*(.08+.34*u);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 q;varying float u;uniform float k;void main(){float s=length(q);gl_FragColor=vec4(vec3(.5,.62,.78)*k*2.2*(1.-u)*smoothstep(.45,.8,s)*(1.-smoothstep(.8,1.,s)),1.);}"}));G.frustumCulled=!1,G.layers.set(1),G.renderOrder=1,G.name="weather",He||i.add(G);let re=new nn,se=250,_e=new Tn(.5,13,se,48,1,!0).translate(0,-se/2,0),Ce={k:{value:1},c:{value:new ve("#ffeec4").multiplyScalar(.3)}},Se=new et({transparent:!0,depthWrite:!1,blending:An,side:bt,uniforms:Ce,vertexShader:`varying float t;varying vec3 n,v;void main(){t=-position.y/${se}.;vec4 q=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-q.xyz;gl_Position=projectionMatrix*q;}`,fragmentShader:"varying float t;varying vec3 n,v;uniform vec3 c;uniform float k;void main(){float e=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c*k*pow(clamp(e,0.,1.),2.2)*pow(clamp(1.-t,0.,1.),1.5)*smoothstep(0.,.03,t),1.);}"});He&&(Ce.tDust=un.tDust,Ce.uDBox=un.uDBox,Ce.c.value.set("#ffe9bd").multiplyScalar(.62),Se.vertexShader=`varying float t;varying vec3 n,v,w;void main(){t=-position.y/${se}.;vec4 o=modelMatrix*vec4(position,1.),q=viewMatrix*o;w=o.xyz;n=normalMatrix*normal;v=-q.xyz;gl_Position=projectionMatrix*q;}`,Se.fragmentShader="varying float t;varying vec3 n,v,w;uniform vec3 c;uniform float k;uniform sampler2D tDust;uniform vec4 uDBox;void main(){float e=abs(dot(normalize(n),normalize(v))),d=texture2D(tDust,(w.xz-uDBox.xy)*uDBox.zw).r;gl_FragColor=vec4(c*k*mix(.34,1.,d)*pow(clamp(e,0.,1.),2.)*pow(clamp(1.-t,0.,1.),1.2)*smoothstep(0.,.03,t),1.);}");for(let V of[1,-1]){let O=new it(_e,Se);O.quaternion.setFromUnitVectors(new k(0,-1,0),new k(0,-.13,V).normalize()),O.layers.set(1),O.frustumCulled=!1,O.renderOrder=5,re.add(O)}i.add(re);let Ye={d:200},We=new Float64Array(6),Ge=()=>Ye.d>420,je=V=>{let O=V*a.k;return Math.floor(O)+(ft()<O%1?1:0)};function ct(V,O,ie,Q,j,w,M=1){for(let F=0;F<j;F++){let K=F/j*Mo+ft(),Z=H0((F+.5)/j),de=Q*(1.9-Z*.7);m(q0,V+Xi(K)*Z*Q*.3,O+ft()*Q*.25,ie+qi(K)*Z*Q*.3,Xi(K)*Z*de*1.7,Q*(.7+(1-Z)*2.2+ft()*.7),qi(K)*Z*de*1.7,w*(.75+ft()*.5),Q*(.42+ft()*.16),Q*(.86+ft()*.36),.3+ft()*.14,He?.1:.055,M,Q*.12,2.7,F?ft()*.05:0)}}function mt(V,O,ie,Q,j,w,M=1){for(let F=0;F<ie;F++){let K=F/ie*Mo+ft()*1.4,Z=w*(.35+ft()*.75),de=Q*(.6+ft()*.55);m(CM,V+Xi(K)*j,.2,O+qi(K)*j,Xi(K)*de*Z,de,qi(K)*de*Z,M*(.8+ft()*.4),j*(.55+ft()*.5),j*1.1,He?.24:.1,He?.18:.08,He?.12:.065,-20,.5)}}function Be(V,O,ie,Q,j,w,M=1){for(let F=0;F<ie;F++){let K=F/ie*Mo+ft()*.5,Z=Q*(.75+ft()*.4);m(qs,V+Xi(K)*j,j*.5,O+qi(K)*j,Xi(K)*Z,.6+ft(),qi(K)*Z,w*(.7+ft()*.6),j*.75,j*(2.4+ft()*.9),Ef*M,Tf*M,Af*M,0,2.6)}}function wt(V,O,ie,Q,j,w,M){for(let F=0;F<Q;F++){let K=ft()*Mo,Z=j*(.35+ft()*.8);m(RM,V,O,ie,Xi(K)*Z,w*(.4+ft()*.8),qi(K)*Z,M*(.5+ft()*.6),.055,.05,3,1.35,.35,-20,.5)}}function At(V,O,ie){let Q=0;for(let w=0;w<a.cols;w++)We[w]<We[Q]&&(Q=w);if(We[Q]>l&&d<3||We[Q]>l+3)return;We[Q]=l+6.5;let j=G0(5+13*a.k);for(let w=0;w<j;w++){let M=w/j,F=ft()*Mo;m(AM,V+Xi(F)*ie*.3,1+ft()*2,O+qi(F)*ie*.3,X0[0]*.4+Xi(F)*.5,5.6-M*1.6+ft(),X0[1]*.4+qi(F)*.5,3.2+ft()*1.8-M,ie*.3,ie*(.62+ft()*.35),M<.35?.1:.02,M<.35?.018:.003,0,-.35,.12,.25+M*2.6)}}function $t(V,O,ie,Q,j=0){if(Ge()){let F=Q*.55;m(Wr,O,F,ie,0,0,0,.3,F*1.6,F*2.6,3,1.7,.6),m(q0,O,F*.6,ie,0,F*.4,0,1.3,F*.8,F*1.5,.45,.12,1,0,2),q(O,8,ie,60,2600,1,.5,.16,.5),s.scorch(O,ie,Q*.8);return}if(V==="s"){m(Wr,O,j+.6,ie,0,0,0,.1,1.6,2.4,3,1.9,.8),ct(O,j+.4,ie,1.1,je(3),.6),mt(O,ie,je(3),9,.4,.5,.6),Be(O,ie,je(4),7,.6,.8),q(O,2,ie,16,200,1,.55,.2,.2),s.scorch(O,ie,Q);return}let w=V==="l",M=w?Q*.7:Q*.75;m(Wr,O,M*.7,ie,0,0,0,w?.13:.1,M*1.7,M*2.5,w?3:2.6,w?1.7:1.5,.55),m(Wr,O,M*.5,ie,0,0,0,w?.5:.3,M*2.1,M*2.4,.45,.14,.025),w?(m(W0,O,.35,ie,0,0,0,.62,2,Q*1.45,Ef,Tf,Af),m(V0,O,.45,ie,0,0,0,.26,1.5,Q*1.35,1.5,.95,.5)):m(W0,O,.35,ie,0,0,0,.42,1,Q*1.35,Ef,Tf,Af),Be(O,ie,je(w?12:8),w?25:15,M*.32,w?2:1.4),mt(O,ie,je(w?13:8),w?23:15,w?1.15:.7,.62,w?1.35:.95),ct(O,M*.42,ie,M,So(3,je(w?13:8)),w?2.3:1.5),wt(O,1,ie,je(w?16:10),w?24:16,w?20:13,w?1.1:.8),q(O,w?7:4,ie,w?72:44,w?5200:2200,1,.52,.17,w?.5:.36),w&&q(O,3,ie,26,420,1,.36,.08,1.8),w&&At(O,ie,Q*.62),s.scorch(O,ie,Q*(w?.95:.85)),(w||V==="m")&&s.crater(O,ie,Q*(w?.36:.32))}let Kt=(V,O,ie,Q,j,w=1)=>{let M=Ge(),F=So(3,G0(j*.5*(M?.35:So(.4,a.k)))),K=M?1.9:1;m(Wr,V,O+Q,ie,0,0,0,.16,3.2*Q*K,5.5*Q*K,3*w,2*w,1*w),ct(V,O+.6*Q,ie,2.3*Q*K,F,1.3,w),M||(wt(V,O+.6,ie,je(j*.6),18*H0(Q),13,.7),O<2&&Be(V,ie,je(j*.4),11*Q,Q*.8,1.4)),q(V,O+3*Q,ie,30+14*Q,1900*Q*w,1,.5,.16,.42)},zt={uT:t,uPx:n,put:m,fireball:ct,tracer:x,trail:_,light:q,hold:Y,far:Ye,beams:re,beamK:Ce.k,rain:ue,boom:Kt,explode:$t,column:At,marks:s,guides:r,whole:Ge,some:je,skirt:Be,jets:mt,sparks:wt,fling:null,ranked(V,O){let ie=d;d=V;try{O()}finally{d=ie}},get rank(){return d},set rank(V){d=V},quality(V){V!==o&&(o=V,a=wf[V]??wf.low,h.cap=a.parts,g.cap=a.trac,v.cap=a.trail,s.quality(V))},get limit(){return a},blast(V,O,ie){$t("m",V,O,ie),s.casings(V,O,1),r.ring(V,O,3,.1,[1,.5,.1],{life:.2}),_(V,1,O,1,1,0,0,.1,.3,.2,1)},muzzle(V,O,ie,Q,j,w){m(Wr,V+Q*w,O,ie+j*w,0,0,0,.07,1.5*w,1.9*w,3.4,2.3,1.1),m(TM,V+Q*w*.7,O,ie+j*w*.7,Q*9*w,.5,j*9*w,.13,.7*w,1.2*w,1.3,1.3,1.3),q(V+Q*2,O+1.5,ie+j*2,16+w*7,210*w*w,1,.62,.26,.11)},wave:(V,O,ie,Q,j,w,M)=>m(V0,V,.3,O,0,0,0,Q,1,ie,j,w,M),ring:(V,O,ie,Q,j,w,M)=>r.ring(V,O,ie,.16,[j,w,M],{life:Q}),scorch:(V,O,ie)=>s.scorch(V,O,ie),update(V,O,ie){let Q=performance.now();for(l=V,t.value=V,n.value=2*Math.tan(O.fov*Math.PI/360)/ie;X.length&&X[0].t<=V;)X.shift().f();L0(i),h.flush(V),g.flush(V),v.flush(V),f.visible=h.live>0,p.visible=g.live>0,b.visible=v.live>0,s.update(V),r.update(V),d=1;for(let M=B;M<E;M++)y[M*12+3]=0;let j=B>0||D>V,w=j||xt;return w&&(S.needsUpdate=!0),xt=j,B=0,c=performance.now()-Q,w},paint(V){let O=V.getRenderTarget(),ie=V.getClearAlpha();V.getClearColor(Jt),V.setClearColor(0,0),V.setRenderTarget(H),V.clear(),V.render(L,P),V.setRenderTarget(O),V.setClearColor(Jt,ie)},stats:()=>({particles:h.live,tracers:g.live,trails:v.live,marks:s.count(),peak:{particles:h.peak,tracers:g.peak,trails:v.peak},dropped:{particles:h.dropped,tracers:g.dropped,trails:v.dropped},columns:We.reduce((V,O)=>V+(O>l),0),calls:[f,p,b,s.mesh,r.mesh].filter(V=>V.visible).length,ms:c}),resetStats(){for(let V of[h,g,v])V.peak=V.dropped=0},clear(){s.clear(),r.clear(),X.length=0,We.fill(0)}},X=[],Jt=new ve,xt=!0;return zt.later=(V,O)=>{let ie=d;X.push({t:l+V,f:()=>{d=ie,O(),d=1}}),X.sort((Q,j)=>Q.t-j.t)},zt.quality("high"),window.__fx=zt,zt}var Cf=(i,e,t)=>Math.min(t,Math.max(e,i)),Yi=(i,e,t)=>i+(e-i)*t,Pf=i=>i*i*(3-2*i),hh=Math.PI*2;ks.time==="day"&&(Hc.fragmentShader=Hc.fragmentShader.replace("gl_FragColor=vec4(vC*r*r*r*wetN,0.);return;","gl_FragColor=vec4(vC*r*r*r*step(.4,vC.r)*.5,0.);return;").replace("gl_FragColor=vec4(vC*e*e*pow(max(1.-q.y,0.),1.6)*smoothstep(0.,.05,q.y),0.);return;","discard;").replace(/if\(k<3\.5\)\{[^\n]*\n/,`if(k<3.5)discard;
`).replace("gl_FragColor=vec4(vC*(pow(1.-r,3.)+.9*exp(-r*r*60.)),0.);return;","gl_FragColor=vec4(vC*(.10*pow(1.-r,3.)+.8*exp(-r*r*70.)),0.);return;").replace("gl_FragColor=vec4(vC*wetN,0.);}","gl_FragColor=vec4(vec3(.95,.62,.22)*.8,.75*clamp(vC.r*2.2,0.,1.));}"));function $0({scene:i,stage:e,fx:t,world:n,sun:s,hemi:r}){let{renderer:a,rig:o}=e,l=t.uT,c=Pt(17);e.bloom.strength=.1,e.bloom.threshold=1.7;let h=Hn.clone().multiplyScalar(420),u=new k(0,0,-30),f=!0,d=9;function m(){s.position.copy(u).add(h),s.target.position.copy(u),s.target.updateMatrixWorld()}i.add(s.target),m(),Object.assign(s.shadow.camera,{left:-262,right:262,top:190,bottom:-170,near:60,far:800}),s.shadow.camera.updateProjectionMatrix(),s.shadow.mapSize.set(e.tier.shadow,e.tier.shadow*.75),s.shadow.bias=-4e-4,s.shadow.normalBias=.16,s.shadow.radius=1.4;let g=132,p=[[0,0],[5,0],[-5,0],[0,5],[0,-5]],x=new Uint8Array(g*g*5),v=new Float32Array(g*g*5),b=new Uint8Array(g*g),_=new qt(b,g,g,ki);_.unpackAlignment=1,_.minFilter=_.magFilter=_t,_.needsUpdate=!0,un.tDust.value=_;let E=Le.zones.map(V=>Math.max(...[[0,1],[2,1],[0,3],[2,3]].map(([O,ie])=>Math.hypot(V.rect[O]-V.relay[0],V.rect[ie]-V.relay[1])))+8);for(let V=0;V<g;V++)for(let O=0;O<g;O++)p.forEach(([ie,Q],j)=>{let w=-264+(O+.5)*4+ie,M=-264+(V+.5)*4+Q,F=Le.zoneAt(w,M),K=(V*g+O)*5+j;x[K]=F,v[K]=F===255?0:Math.hypot(w-Le.zones[F].relay[0],M-Le.zones[F].relay[1])/E[F]});let T=new Float32Array(27),y=new Float32Array(27),S=new Uint8Array(27).fill(1),R=!0,C=0;function L(){R=!1;for(let V=0,O=0;V<g*g;V++){let ie=0;for(let Q=0;Q<5;Q++,O++){let j=x[O];if(j===255)continue;let w=T[j];ie+=S[j]?w:Cf((v[O]-(1-w)*1.35)/.35+1,0,1)}b[V]=ie*51}_.needsUpdate=!0}let P=[],H=Math.round(5+9*e.tier.dust);for(let V of Le.zones){let[O,ie,Q,j]=V.rect,w=Math.round(H*(Q-O)*(j-ie)/3400);for(let M=0;M<w;M++)P.push([c.range(O-3,Q+3),c.range(4,12),c.range(ie-3,j+3),c.range(13,23),0,c(),0,c()])}for(let[V,O,ie]of mf)for(let Q=0,j=Math.round(12+16*e.tier.dust);Q<j;Q++)P.push([V+c.range(-1,1),1,O+c.range(-1,1),ie,1,(Q+c()*.5)/j,46*ie,c()]);let D=new Mn;D.setAttribute("position",new Je([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),D.setIndex([0,1,2,0,2,3]),D.setAttribute("a0",new Un(new Float32Array(P.flatMap(V=>V.slice(0,4))),4)),D.setAttribute("a1",new Un(new Float32Array(P.flatMap(V=>V.slice(4))),4)),D.instanceCount=P.length;let B={uT:l,map:{value:Rf()},tDust:un.tDust,uDBox:un.uDBox,uK:{value:1}},q=new it(D,new et({transparent:!0,depthWrite:!1,depthTest:!1,blending:pi,blendSrc:si,blendDst:Oi,uniforms:B,vertexShader:`attribute vec4 a0,a1;uniform float uT,uK;uniform sampler2D tDust;uniform vec4 uDBox;varying vec2 q,uv2;varying vec4 c;
      void main(){vec3 p=a0.xyz;float s,a;vec3 k;
      if(a1.x<.5){float d=texture2D(tDust,(p.xz-uDBox.xy)*uDBox.zw).r;if(d<.03){gl_Position=vec4(2.,2.,2.,1.);return;}
        float t=fract(uT*(.030+.02*a1.w)+a1.y);p.xz+=vec2(.86,-.5)*(t-.5)*26.;s=a0.w*(.8+.4*t);a=d*sin(t*3.1416)*.30*uK;k=mix(vec3(.118,.074,.040),vec3(.205,.135,.078),a1.w);}
      else{float t=fract(uT*.034+a1.y);p.y+=a1.z*pow(t,.8);p.xz+=vec2(17.,-9.)*t*t*a0.w+vec2(sin(t*9.+a1.w*6.),cos(t*8.+a1.w*4.))*1.3*t;s=mix(1.6,10.5,pow(t,.75))*a0.w;a=smoothstep(0.,.05,t)*pow(1.-t,1.2)*.86;k=mix(vec3(.022,.018,.016),vec3(.115,.092,.076),smoothstep(.0,.8,t));}
      float r=a1.w*6.283+uT*(a1.w-.5)*.1,n=sin(r),o=cos(r);vec4 m=viewMatrix*vec4(p,1.);m.xy+=mat2(o,n,-n,o)*position.xy*s;q=mat2(o,n,-n,o)*position.xy;c=vec4(k,a);uv2=(position.xy*.5+.5)*.5+vec2(floor(a1.w*2.),floor(fract(a1.w*7.3)*2.))*.5;gl_Position=projectionMatrix*m;}`,fragmentShader:"varying vec2 q,uv2;varying vec4 c;uniform sampler2D map;void main(){float a=texture2D(map,uv2).a*c.a;gl_FragColor=vec4(c.rgb*(.70+.62*smoothstep(-.8,.8,q.y*.6-q.x*.8))*a,a);}"}));q.frustumCulled=!1,q.layers.set(1),q.renderOrder=2,i.add(q);let Y=new ni(-1,1,1,-1,1,420),ue=new ui,I=new an({side:bt}),N=e.tier.cast?2048:4,z=e.tier.cast?1536:4;ue.matrixWorldAutoUpdate=!0,Y.up.set(0,1,0);let ne=new Tt(N,z,{depthBuffer:!0,generateMipmaps:!1});ne.depthTexture=new ti(N,z,Bn),ne.depthTexture.compareFunction=Ga,ne.depthTexture.minFilter=ne.depthTexture.magFilter=_t,a.setRenderTarget(ne),a.clear(),a.setRenderTarget(null),un.tSh.value=ne.depthTexture;let fe=new k().crossVectors(new k(0,1,0),Hn).normalize(),$=new k().crossVectors(Hn,fe),me=new Oe().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5-4e-4,0,0,0,1),G=new k,re=new WeakSet,se=!1;function _e(V,O){let ie=e.tier.cast&&o.map<.35;if(un.uShK.value=ie?1-Pf(o.map/.35):0,!ie||e.tier===e.tiers.mid&&(se=!se))return;let Q=o.d*.268*e.W/e.H*1.16,j=o.d*.268*1.42,w=Math.abs(fe.x)*Q+Math.abs(fe.z)*j,M=Math.abs($.x)*Q+Math.abs($.z)*j+2;G.copy(o.focus),G.z-=o.d*.05;let F=2*w/N,K=2*M/z,Z=G.dot(fe),de=G.dot($);G.addScaledVector(fe,Math.round(Z/F)*F-Z).addScaledVector($,Math.round(de/K)*K-de),Y.left=-w,Y.right=w,Y.top=M,Y.bottom=-M,Y.position.copy(G).addScaledVector(Hn,230),Y.lookAt(G),Y.updateProjectionMatrix(),Y.updateMatrixWorld(),un.uShM.value.multiplyMatrices(me,Y.projectionMatrix).multiply(Y.matrixWorldInverse);for(let U of V)for(let oe of U.children)re.has(oe)||(re.add(oe),oe.traverse(J=>{J.isMesh&&!J.material.transparent&&J.layers.enable(3)}));let ge=a.getRenderTarget(),ae=a.shadowMap.autoUpdate,he=a.shadowMap.needsUpdate;a.shadowMap.needsUpdate=!1,a.setRenderTarget(ne),a.clear(),ue.children=V,ue.overrideMaterial=I,Y.layers.set(3),a.render(ue,Y);let xe=a.autoClear;a.autoClear=!1,ue.children=[O.group],ue.overrideMaterial=null,Y.layers.set(4),a.render(ue,Y),a.autoClear=xe,ue.children=[],a.setRenderTarget(ge),a.shadowMap.needsUpdate=he,a.shadowMap.autoUpdate=ae}let Ce=320,Se=new Uint8Array(Ce*Ce),Ye=new qt(Se,Ce,Ce,ki);Ye.minFilter=Ye.magFilter=_t,Ye.needsUpdate=!0,un.tStain.value=Ye;let We=0;function Ge(V,O,ie,Q){let j=Math.max(1.6,Math.min(4,ie))/2,w=(V+320)/2,M=(O+320)/2;for(let F=Math.max(0,Math.floor(M-j));F<=Math.min(Ce-1,M+j);F++)for(let K=Math.max(0,Math.floor(w-j));K<=Math.min(Ce-1,w+j);K++){let Z=Math.hypot(K+.5-w,F+.5-M)/j;if(Z<1){let de=F*Ce+K;Se[de]=Math.min(235,Se[de]+Q*3.2*(1-Z))}}We=1}let je=84,ct=IM(),mt=Le.GATES.map(()=>new Ii(ct,vn.soft,je)),Be=[],wt=new ut,At=new ve,$t=new Uint16Array(10),Kt=new Float32Array(10);for(let[V,O]of mt.entries())O.receiveShadow=!0,O.count=0,O.visible=!1,O.boundingSphere=new cn(new k(Le.GATES[V].x+Le.GATES[V].d[0]*9,0,Le.GATES[V].z+Le.GATES[V].d[1]*9),Le.GATES[V].half+14),i.add(O);Le.GATES.forEach((V,O)=>{let ie=V.half+2.5,Q=[];for(let j=0;j<je;j++){let w=c.range(-1,1)*ie,M=2.6+Math.pow(c(),1.7)*13;Q.push([V.x+V.d[0]*M+Math.abs(V.d[1])*w,Cf(.42-M*.05,0,.4)*c(),V.z+V.d[1]*M+Math.abs(V.d[0])*w,c()*hh,c.range(-.25,.25),c.range(.9,1.12),M+c()*5])}Q.sort((j,w)=>j[6]-w[6]),Be.push(Q);for(let j=0;j<je;j++)mt[O].setColorAt(j,At.set(["#6d4a3c","#4d4238","#5b3228","#6a5b48","#43413c","#74604c"][Math.floor(c()*6)]))});function zt(){for(let V=0;V<10;V++){let O=Math.floor(je*(1-Math.exp(-Kt[V]/650)));O!==$t[V]&&(mt[V].count=$t[V]=O,mt[V].visible=O>0)}}for(let V=0;V<10;V++)for(let O=0;O<je;O++){let ie=Be[V][O];wt.position.set(ie[0],ie[1]+.02,ie[2]),wt.rotation.set(ie[4],ie[3],ie[4]*.6),wt.scale.setScalar(ie[5]),wt.updateMatrix(),mt[V].setMatrixAt(O,wt.matrix)}let X=0,Jt=0;return{sky(V,O,ie){let Q=Pf(V),j=Pf(O),w=(de,ge,ae,he,xe)=>{de.set(ge).lerp(At.set(ae),he),xe&&de.lerp(At.set(xe),j)},M=Pn.won,F=Pn.lost,K=ie*(1-Q);w(i.background,Pn.bg,M.haze,Q,F.haze),w(i.fog.color,Pn.haze,M.haze,Q,F.haze),i.fog.color.multiplyScalar(1-.3*K*(1-j)),un.uHaze.value.copy(i.fog.color),un.uPall.value.setRGB(.128,.081,.044).multiplyScalar(1-.32*o.map),w(s.color,Pn.sun,M.sun,Q),r.color.set(Pn.sky),r.groundColor.set(Pn.soil),s.intensity=Yi(Yi(Pn.sunK,M.sunK,Q),F.sunK,j)*(1-.2*K),r.intensity=Yi(Pn.hemi,F.hemi,j);let Z=e.look;Z.ex.value=Yi(Yi(Pn.ex,M.ex,Q),F.ex,j),Z.day.value=1,Z.sat.value=Yi(Pn.sat,M.sat,Q)*(1-.25*j)*(1-.08*K),i.fog.density=Yi(Yi(Pn.fogK,M.fogK,Q),F.fogK,j)*(1+.2*K)*190/o.d},zones(V,O,ie,Q){for(let j=0;j<27;j++){let w=Le.zones[j],[M,F,K,Z]=w.rect,de=Math.hypot((M+K)/2-Le.TOWER.x,(F+Z)/2-Le.TOWER.z),ge=V[j].dark?1:V[j].light<.75?Math.round((.75-V[j].light)*.55*12)/12:0;if(ie==="dawn"&&(ge=Q>.6+de/60?0:ge),ie==="lost"&&(ge=Q>.6+de/90?1:ge),y[j]=ge,ge===T[j])continue;let ae=ge>T[j],he=T[j]<.5;ae?S[j]=1:T[j]>.95&&(S[j]=0);let xe=O/(ae?ge===1?2.6:5:ie==="dawn"?3.4:2.1);T[j]=ae?Math.min(ge,T[j]+xe):Math.max(ge,T[j]-xe),R=!0}R&&(C^=1)&&L()},level:V=>T[V],jump(V){V.forEach((O,ie)=>{T[ie]=O.dark?1:0,S[ie]=1}),L()},kick(V,O,ie,Q,j){let[w,M,F]=ks.dustColor;for(let K of O)if(K.shown&&K.kind!=="wick"&&(K.kind==="owl"?K.y-(K.floor??0)<17:K.speed>2)&&Math.random()<V*(K.kind==="owl"?7:5+K.speed))if(K.kind==="owl"){let Z=Math.random()*hh;t.put(qs,K.x+Math.cos(Z)*3.5,(K.floor??0)+.4,K.z+Math.sin(Z)*3.5,Math.cos(Z)*6,.5,Math.sin(Z)*6,1.1,1,3.2,w,M,F,0,2)}else{let Z=Math.random()<.5?-1.4:1.4;t.put(qs,K.x-Math.sin(K.ry)*3+Math.cos(K.ry)*Z,.5,K.z-Math.cos(K.ry)*3-Math.sin(K.ry)*Z,Math.random()-.5,.9,Math.random()-.5,1.5,.9,3.1,w,M,F,0,1)}if(!((Jt+=V)<.05||o.map>.4)){Jt=0;for(let K=0;K<9;K++){let Z=o.focus.x+(Math.random()*2-1)*o.radius*1.7,de=o.focus.z+(Math.random()*2-1)*o.radius*1.3,ge=Le.cellOf(Z,de);if(ge<0)continue;let ae=ie.walkers[ge]+ie.runners[ge];ae>4&&Math.random()<ae/13&&t.put(qs,Z,.6,de,.9,.7,-.5,2.2,1.4,4.4,w*.9,M*.88,F*.84,0,.4)}}},kill(V){Ge(V.x,V.z,V.r??2,V.n);for(let O=0;O<10;O++){let ie=Le.GATES[O],Q=(V.x-ie.x)*ie.d[0]+(V.z-ie.z)*ie.d[1];if(Q>0&&Q<26&&Math.abs((V.x-ie.x)*ie.d[1])+Math.abs((V.z-ie.z)*ie.d[0])<ie.half+6){Kt[O]+=V.n;break}}},past(V){Se.fill(0),Kt.fill(V/14);for(let O of Le.GATES)for(let ie=0;ie<70*Cf(V/9e3,0,1);ie++){let Q=2+Math.pow(Math.random(),1.6)*22,j=(Math.random()*2-1)*(O.half+2);Ge(O.x+O.d[0]*Q+Math.abs(O.d[1])*j,O.z+O.d[1]*Q+Math.abs(O.d[0])*j,3+Math.random()*2,14)}zt()},cleared(V,O){let[ie,Q,j]=ks.dustColor;for(let w=0;w<3;w++)for(let M=0,F=26;M<F;M++){let K=(M+Math.random())/F*hh,Z=16+w*9+Math.random()*6;t.put(qs,V+Math.cos(K)*3,.8+Math.random()*2,O+Math.sin(K)*3,Math.cos(K)*Z,.8+Math.random()*1.4,Math.sin(K)*Z,1.5+Math.random()*.9,1.6,6.5,ie,Q,j,0,1,w*.12)}},crushed(V){let[O,ie,Q]=ks.dustColor;for(let j=0;j<9;j++){let w=Math.random()*hh;t.put(qs,V.x+Math.cos(w),.6,V.z+Math.sin(w),Math.cos(w)*4,1.2,Math.sin(w)*4,1,.8,2.4,O,ie,Q,0,2)}f=!0},moved(){f=!0},frame(V){X+=V,d+=V,X>.4&&(X=0,zt(),We&&(We=0,Ye.needsUpdate=!0)),f&&d>e.tier.sunGap&&(f=!1,d=0,a.shadowMap.needsUpdate=!0),B.uK.value=Yi(1,.8,o.map)},castShadows:_e,placeSun:m}}function IM(){let i=new zn,e="#d6b89a",t="#ffffff",n="#8a8078";return i.box("soft",t,0,0,0,.5,.26,.72),i.box("soft",e,.05,.02,.52,.24,.24,.28,.3),i.box("soft",n,-.16,0,-.72,.19,.18,.86,.16),i.box("soft",n,.2,0,-.68,.19,.18,.84,-.3),i.box("soft",e,-.52,0,.3,.66,.12,.14,.4),i.box("soft",t,.5,0,.12,.62,.13,.15,-.7),i.geometry("soft")}var DM=[...new Set(Le.GATES.map(i=>i.half*2+8))],LM=[0,1,2],En=i=>(e,t,n=5)=>{let s=new zn(i.swap);return i(s,e,Pt(n),t),s},NM=i=>Object.assign(i,{swap:{cyl:"cyl6"}}),wo=(i,e,t,n={})=>En((s,r,a,o)=>{th(s,r,a,i,e,t,{...n,col:n.hospital?o?ce.hospitalDay:ce.hospitalNight:n.col,day:o,R2:Pt(41)})}),UM=i=>En((e,t,n)=>go[i](e,n,0,0,0,t.plaster[0])),FM=i=>En((e,t,n)=>Kc[i](e,n)),K0=[{id:"unit.anvil",kind:"unit",name:"\u94C1\u7827",en:"Anvil",from:"live",file:"anvil",team:!0,params:!0,budget:{tris:1500,bytes:4e4},size:8,mid:1.2,rules:"ls-unit-design"},{id:"unit.rain",kind:"unit",name:"\u8FDE\u67B7",en:"Flail",from:"live",file:"rain",team:!0,params:!0,budget:{tris:1500,bytes:4e4},size:9,mid:1.2,rules:"ls-unit-design"},{id:"unit.wick",kind:"unit",name:"\u706F\u82AF",en:"Wick",from:"live",file:"wick",team:!0,params:!0,budget:{tris:1800,bytes:4e4},size:6.5,mid:.9,rules:"ls-unit-design",note:"\u73B0\u5728\u662F\u516D\u4E2A\u4EBA\uFF1B\u7528\u6237\u5DF2\u5B9A\u6539\u6210\u4E09\u4EBA\u4E00\u7EC4\uFF08\u6BCF\u4EBA \u2264 300\uFF09\uFF0C\u6539\u5B8C\u628A\u9884\u7B97\u964D\u5230 900"},{id:"unit.owl",kind:"unit",name:"\u6E38\u96BC",en:"Falcon",from:"live",file:"owl",team:!0,params:!0,budget:{tris:1500,bytes:4e4},size:10,mid:0,fly:12,rules:"ls-unit-design"},{id:"foe.walker",kind:"foe",name:"\u884C\u5C38\u3001\u5954\u88AD\u8005",from:"note",budget:{tris:120},rules:"ls-unit-design",note:"\u5C38\u7FA4\u7531 src/game/walker.js \u548C horde.js \u73B0\u573A\u751F\u6210\u3001\u5B9E\u4F8B\u5316\u7ED8\u5236\uFF0C\u4E0D\u70D8\u7119\uFF1B\u8FD9\u91CC\u53EA\u7559\u4E00\u884C"},{id:"foe.brute",kind:"foe",name:"\u5DE8\u6C49",en:"Brute",from:"live",file:"brute",budget:{tris:600,bytes:2e4},size:4,mid:1.4,rules:"ls-unit-design"},{id:"foe.spitter",kind:"foe",name:"\u55B7\u5410\u8005",en:"Spitter",from:"live",file:"spitter",budget:{tris:500,bytes:2e4},size:4,mid:1.3,rules:"ls-unit-design"},{id:"foe.boss",kind:"foe",name:"\u566C\u706F\u8005",en:"The Lamp Eater",from:"live",file:"boss",params:!0,budget:{tris:6e3,bytes:9e4},size:17,mid:4,rules:"ls-unit-design",note:"\u8BC4\u5BA1\u51B3\u5B9A\u653E\u5927\u91CD\u505A\uFF08\u80A9\u9AD8\u7EA6 14 \u7C73\uFF09\uFF0C\u8FD8\u6CA1\u505A"},{id:"prop.barricade",kind:"prop",name:"\u5173\u53E3\u8DEF\u969C",from:"live",file:"barricade",variants:DM.flatMap(i=>LM.map(e=>({w:i,st:e}))),names:i=>`${i.w} \u7C73 \xB7 ${["\u5B8C\u597D","\u53D7\u635F","\u7834\u53E3"][i.st]}`,budget:{tris:5500,bytes:215e3},size:17,mid:1.6,turn:0,rules:"ls-scene-design",note:"\u6BCF\u4E2A\u8DEF\u5BBD\u4E09\u79CD\u72B6\u6001\uFF1B\u4E09\u89D2\u5F62\u9884\u7B97\u6309\u6700\u5927\u7684\u4E00\u4E2A\u7B97\uFF0C\u5927\u5C0F\u662F\u516D\u4E2A\u52A0\u8D77\u6765\uFF08\u5360\u6574\u4E2A\u6A21\u578B\u5305\u7684\u5927\u534A\uFF0C\u4EE5\u540E\u91CD\u505A\u65F6\u5E94\u5F53\u7626\u4E0B\u6765\uFF09"},{id:"prop.relay",kind:"prop",name:"\u914D\u7535\u7BB1",from:"live",file:"relay",budget:{tris:500,bytes:15e3},size:6.5,mid:2.6,turn:.4,rules:"ls-scene-design"},{id:"landmark.respawn",kind:"landmark",name:"\u91CD\u751F\u70B9\u5149\u5708",from:"live",file:"respawn",variants:[{r:15.5,y:.2}],budget:{tris:700,bytes:15e3},size:38,mid:0,site:"lighthouse",rules:"ls-scene-design"},{id:"landmark.lighthouse",kind:"landmark",name:"\u706F\u5854",from:"parts",make:En((i,e)=>nh(i,e,{x:0,z:0,r:13})),budget:{tris:1800},size:48,mid:20,site:"lighthouse",rules:"ls-scene-design"},{id:"landmark.hospital",kind:"landmark",name:"\u533B\u9662\u4E3B\u697C",from:"parts",make:wo(36,24,5,{hospital:!0}),budget:{tris:4e3},size:44,mid:7,site:"hospital",rules:"ls-scene-design",note:"\u73B0\u5728\u53EA\u662F\u4E00\u680B\u989C\u8272\u4E0D\u540C\u7684\u697C\uFF0C\u7279\u5F81\u5F85\u505A"},{id:"building.low",kind:"building",name:"\u77EE\u697C",from:"parts",make:wo(18,15,3),budget:{tris:2500},size:28,mid:5,site:"floors:3",rules:"ls-scene-design",note:"\u8857\u533A\u91CC\u7684\u697C\u90FD\u662F\u540C\u4E00\u4E2A\u751F\u6210\u51FD\u6570\uFF0C\u5DEE\u522B\u53EA\u5728\u5360\u5730\u3001\u5C42\u6570\u548C\u968F\u673A\u6570\uFF1B\u516B\u79CD\u697C\u578B\u5F85\u505A"},{id:"building.mid",kind:"building",name:"\u516D\u5C42\u697C",from:"parts",make:wo(24,18,6),budget:{tris:3500},size:40,mid:9,site:"floors:6",rules:"ls-scene-design"},{id:"building.tower",kind:"building",name:"\u9AD8\u697C\uFF08\u5E26\u8BBE\u5907\u5C42\u548C\u822A\u7A7A\u706F\uFF09",from:"parts",make:wo(21,21,10),budget:{tris:4500},size:64,mid:16,site:"floors:10",rules:"ls-scene-design"},{id:"building.far",kind:"building",name:"\u8857\u533A\u5916\u7684\u65B9\u5757",from:"parts",make:wo(21,15,4,{plain:!0,roof:ce.roofFarA}),budget:{tris:400},size:32,mid:6,site:"far",rules:"ls-scene-design",note:"\u8BC4\u5BA1\u8BA4\u4E3A\u50CF\u683C\u5B50\uFF0C\u5F85\u91CD\u505A"},{id:"prop.lamp",kind:"prop",name:"\u8DEF\u706F",from:"parts",make:En((i,e)=>Bc(i,e,0,0,0,!0,[])),budget:{tris:150},size:10,mid:3.8,rules:"ls-scene-design"},{id:"prop.car",kind:"prop",name:"\u505C\u7740\u7684\u8F66",from:"parts",make:En(NM(i=>rh(i))),budget:{tris:300},size:6,mid:.8,rules:"ls-scene-design",note:"\u5B9E\u4F8B\u5316\u7ED8\u5236\uFF0C\u8F66\u8EAB\u989C\u8272\u7531\u6BCF\u8F86\u8F66\u7ED9"},{id:"prop.containers",kind:"prop",name:"\u5C01\u8DEF\u7684\u96C6\u88C5\u7BB1",from:"parts",make:En((i,e,t)=>ih(i,t,0,0,0)),budget:{tris:150},size:22,mid:2.5,rules:"ls-scene-design"},{id:"prop.fence",kind:"prop",name:"\u94C1\u76AE\u56F4\u680F",from:"parts",make:En((i,e,t)=>sh(i,e,t,-9,0,9,0)),budget:{tris:250},size:19,mid:1.3,rules:"ls-scene-design"},{id:"prop.tree",kind:"prop",name:"\u6811",look:"night",from:"parts",make:En((i,e,t)=>ro(i,e,t,0,0,1.2)),budget:{tris:800},size:8,mid:2.6,rules:"ls-scene-design"},{id:"prop.stall",kind:"prop",name:"\u644A\u4F4D",look:"day",from:"parts",make:En((i,e)=>eh(i,Pt(99))),budget:{tris:480},size:4.5,mid:1.2,rules:"ls-scene-design",note:"\u5B9E\u4F8B\u5316\u7ED8\u5236\uFF0C\u6761\u7EB9\u989C\u8272\u7531\u6BCF\u4E2A\u644A\u4F4D\u7ED9\uFF1B\u8F66\u8F86\u80FD\u538B\u6241"},{id:"prop.palm",kind:"prop",name:"\u68D5\u6988",look:"day",from:"parts",make:En((i,e,t)=>Hs(i,t,0,0,1)),budget:{tris:450},size:13,mid:4.5,rules:"ls-scene-design"},{id:"prop.shrub",kind:"prop",name:"\u704C\u6728",look:"day",from:"parts",make:En((i,e,t)=>xo(i,t,0,0,1.3)),budget:{tris:400},size:4,mid:.6,rules:"ls-scene-design"},{id:"prop.gatebags",kind:"prop",name:"\u5173\u53E3\u6C99\u888B\u5899",look:"day",from:"parts",make:En((i,e,t)=>Jc(i,t)),budget:{tris:1400},size:5.5,mid:.5,rules:"ls-scene-design"},{id:"prop.pennant",kind:"prop",name:"\u8857\u574A\u65D7",look:"day",from:"parts",make:En(i=>jc(i,0,0)),budget:{tris:80},size:9,mid:3.8,rules:"ls-scene-design"},{id:"prop.pyre",kind:"prop",name:"\u70E7\u6BC1\u7684\u6B8B\u9AB8",look:"day",from:"parts",make:En((i,e,t)=>Qc(i,t)),budget:{tris:150},size:8,mid:.6,rules:"ls-scene-design"},...[["crates","\u8857\u8FB9\u6728\u7BB1",100],["drums","\u8857\u8FB9\u6CB9\u6876",200],["bags","\u8857\u8FB9\u6C99\u888B",520],["rubble","\u8857\u8FB9\u788E\u7816",60]].map(([i,e,t])=>({id:"prop.kerb-"+i,kind:"prop",name:e,look:"day",from:"parts",make:FM(i),budget:{tris:t},size:4.5,mid:.4,rules:"ls-scene-design"})),...[["tank","\u5C4B\u9876\u6C34\u7BB1",350],["ac","\u5C4B\u9876\u7A7A\u8C03",260],["hut","\u5C4B\u9876\u697C\u68AF\u95F4",160],["solar","\u5C4B\u9876\u592A\u9633\u80FD\u677F",80],["dish","\u5C4B\u9876\u536B\u661F\u9505",100],["wash","\u5C4B\u9876\u667E\u8863\u7EF3",150],["shade","\u5C4B\u9876\u906E\u9633\u68DA",180],["junk","\u5C4B\u9876\u6742\u7269",80],["mat","\u5C4B\u9876\u5730\u6BEF",12],["mast","\u5C4B\u9876\u5929\u7EBF",80]].map(([i,e,t])=>({id:"prop.roof-"+i,kind:"prop",name:e,look:"day",from:"parts",make:UM(i),budget:{tris:t},size:5,mid:1,rules:"ls-scene-design"}))];var uh=i=>K0.find(e=>e.id===i);var $i={bg:"#0a1018",fog:"#101a26",sky:"#6f8fb5",soil:"#1b1a1c",hemi:.95,sun:"#8fb2e0",sunK:.95,ex:1.5,fogK:.0018},qr=Math.tan(15*Math.PI/180),Df=55*Math.PI/180,fh=10.4,Xr=600,Lf=i=>i*Math.PI/180,OM=He?$e:Or.A.pal,kt=P0("high"),{scene:Vn,renderer:Ms,camera:If,look:yi,rig:Zs,composer:J0}=kt;kt.resize();var Zi=new Ia($i.sky,$i.soil,$i.hemi),on=new wr($i.sun,$i.sunK),ys=new wr("#ffffff",0);Vn.background=new ve($i.bg);Vn.fog=new ma($i.fog,$i.fogK);Vn.add(Zi,on,ys,ys.target);on.position.set(170,230,-120);on.castShadow=!0;Object.assign(on.shadow.camera,{left:-300,right:300,top:300,bottom:-300,near:10,far:700});on.shadow.mapSize.setScalar(4096);on.shadow.bias=-5e-4;on.shadow.normalBias=.12;Ms.shadowMap.autoUpdate=!1;var Eo=new nn,Dt=new tn(30,1,1,2e3),j0=new an({color:"#000",fog:!1});Vn.add(Eo);Dt.layers.enable(1);var Xs,bs,Yr=null,Xe={id:"unit.anvil",v:null,light:He?"day":"night",size:"near",team:"me",yaw:35,pitch:27,zoom:1,live:!1,patch:null},Zt=null,Nf=3,Zr=.6,Uf=[0,0],bi=null,BM=(i,e)=>{for(let t=2;t<60;t+=2)if(A0(i+Hn.x*t,e+Hn.z*t)>Hn.y*t+.5)return!0;return!1};function kM(){let i=null,e=-1e9;for(let t of bs.lamps)if(t.p[1]>5)for(let[n,s]of[[7,0],[-7,0],[0,7],[0,-7]]){let r=t.foot[0]+n,a=t.foot[1]+s;if(!Le.unitFree(r,a,5)||Math.hypot(r,a)<45||a>60)continue;let o=Math.min(...bs.fleet.list.map(c=>Math.hypot(c.x-r,c.z-a))),l=Math.min(o,16)-(He&&BM(r,a)?30:0)-Math.abs(Math.hypot(n,s)-7)-Math.abs(a+60)*.02;l>e&&(e=l,i=[r,a])}return i??[0,-60]}function zM(i){if(i.site==="lighthouse")return{x:Le.TOWER.x,z:Le.TOWER.z,there:!0};let e=t=>({x:(t.x0+t.x1)/2,z:(t.z0+t.z1)/2,there:!0});if(i.site==="hospital")return e(Le.buildings.find(t=>t.kind==="hospital"));if(i.site==="far")return{x:-236,z:-120,there:!0};if(i.site?.startsWith("floors:")){let t=+i.site.slice(7);return e([...Le.buildings].filter(n=>n.kind!=="hospital").sort((n,s)=>Math.abs(n.floors-t)-Math.abs(s.floors-t)||Math.hypot(n.x0,n.z0)-Math.hypot(s.x0,s.z0))[0])}return{x:Uf[0],z:Uf[1],there:!1}}function Q0(i,e){let t=xs[e.team],n=e.v??i.variants?.[0]??{},s;if(i.from==="live"){let r=i.id.split(".")[1];s=r==="barricade"?fo(n.w):r==="relay"?po():r==="respawn"?mo(n.r,n.y):$c[r](t),r==="barricade"&&s.userData.setState(["ok","hurt","broken"][n.st]),s.userData.move=a=>{let o=s.userData;r==="owl"?o.spin(a):r==="relay"?o.tick(a):o.pose?.(a,r==="wick"?e.state??"aim":e.state??"walk")}}else{s=new nn;let r=i.make(OM,He);for(let a of Object.keys(r.parts)){let o=r.geometry(a);(a==="glow"||a==="facade"||a==="tower")&&o.setAttribute("aZ",new vt(new Uint8Array(o.attributes.position.count),1)),s.add(new it(o,vn[a]??vn.soft))}s.userData.solidAll=!0}return s.traverse(r=>{r.isMesh&&(r.frustumCulled=!1,r.castShadow=!r.material.transparent,r.receiveShadow=!0)}),s}function Ff(){Zt&&(Eo.remove(Zt),Zt=null)}function $r(i){let e=Xe;Xe={...Xe,...i},i.id&&i.id!==e.id&&(cf(e.id,null),"patch"in i||(Xe.patch=null),"v"in i||(Xe.v=null),Xe.state=i.state);let t=uh(Xe.id);if(!t||t.from==="note")return Ff();("patch"in i||i.id!==void 0)&&cf(t.id,Xe.patch),Ff(),Zt=Q0(t,Xe);let n=Xe.light==="studio"||Xe.light==="black"||Xe.light==="card",s=zM(t),r=Lf(Xe.yaw),a=kt.H;if(bi={a:t,air:n,at:s},n?Zt.position.set(0,Xr+(t.fly,0),0):Zt.position.set(s.x,t.fly??Gs(s.x,s.z),s.z),t.fly&&(Zt.userData.setAltitude(n?.9:t.fly),n)){let p=Zt.userData.fx;p&&(p.visible=!1)}Zt.visible=n||!s.there,Zt.rotation.y=n||!Xe.fixed?r:0,Eo.add(Zt),Xe.light==="black"&&Zt.traverse(p=>{(p.isMesh||p.isPoints||p.isSprite)&&(p.isMesh&&(Zt.userData.solidAll?!p.material.transparent:p===Zt.userData.body||p.userData.solid)?p.material=j0:p.visible=!1)});let o=(t.size??8)*(Xe.size==="map",1),l=Xe.size==="game"&&!n?0:t.mid??1,c,h;Xe.size==="game"?(c=a/(2*qr*fh)/Xe.zoom,h=Df):Xe.size==="map"?(c=Math.max(430/(2*qr),470/(2*qr*kt.W/a))*.99/Xe.zoom,h=64*Math.PI/180):(c=o/(2*qr)*1.12/Math.min(1,kt.W/a/1.2)/Xe.zoom,h=Lf(Xe.pitch));let u=n||Xe.size==="map"?0:s.x,f=n?0:Xe.size==="map"?-24:s.z,d=Zt.position.y*(Xe.size==="map"?0:1)-(t.fly&&!n&&Xe.size==="game"?t.fly*0:0),m=s.there&&!n&&Xe.size==="near"?r:0,g=d+(Xe.size==="map"?0:l);Dt.fov=30,Dt.aspect=kt.W/a,Dt.near=Math.max(.5,c-170),Dt.far=c+420,Dt.position.set(u+Math.sin(m)*Math.cos(h)*c,g+Math.sin(h)*c,f+Math.cos(m)*Math.cos(h)*c),Dt.lookAt(u,g,f),Xe.shift?Dt.setViewOffset(kt.W,kt.H,Xe.shift[0]*kt.W,Xe.shift[1]*kt.H,kt.W,kt.H):Dt.clearViewOffset(),Dt.updateProjectionMatrix(),Dt.updateMatrixWorld(),Dt.userData.px=2*qr/Ms.domElement.height,If.position.copy(Dt.position),If.quaternion.copy(Dt.quaternion),If.updateMatrixWorld(),Zs.d=c,Zs.focus.set(u,0,f),Zs.map=Xe.size==="map"?1:0,J0.passes[0].camera=Dt,eg(n),Nf=3,Of()}function eg(i){let e=$i;if(ys.intensity=0,yi.hurt.value=0,yi.sat.value=1,bs.cones&&(bs.cones.visible=!i),i){let t=Xe.light==="card";Vn.background=new ve(Xe.bg??(Xe.light==="black"?"#8a8f94":"#23272c")),Vn.fog.density=0,yi.vg.value=0,yi.day.value=0,yi.ex.value=1.5,Zi.color.set("#cfd6de"),Zi.groundColor.set("#3a3836"),Zi.intensity=1.9,on.color.set(t?"#fff6ea":"#ffffff"),on.intensity=t?3.9:3.3,on.position.set(-120,230,160),on.target.position.set(0,0,0),on.target.updateMatrixWorld(),t&&(ys.color.set("#9fc4ff"),ys.intensity=6,ys.position.set(90,Xr+60,-120),ys.target.position.set(0,Xr,0),ys.target.updateMatrixWorld()),It.uXr.value.set(0,0,1,0);return}He?(Yr.placeSun(),Zi.color.set("#ffffff"),Yr.sky(0,0,0),Vn.background?.isColor!==!0&&(Vn.background=new ve("#cbb796")),yi.vg.value=.42):(Vn.background=new ve(e.bg),Vn.fog.density=e.fogK*190/Zs.d,Zi.color.set(e.sky),Zi.groundColor.set(e.soil),Zi.intensity=e.hemi,on.color.set(e.sun),on.intensity=e.sunK,on.position.set(170,230,-120),on.target.position.set(0,0,0),on.target.updateMatrixWorld(),yi.ex.value=e.ex,yi.day.value=0,yi.vg.value=.85,yi.sat.value=.92),It.uXr.value.set(bi.at.x,bi.at.z,62,Xe.size==="game"&&bi.a.from==="live"&&!bi.at.there?1:0),Ms.shadowMap.needsUpdate=!0}function Of(){let i=Zt?.userData??{},e=i.tris??0;i.tris||Zt?.traverse(n=>{n.isMesh&&(e+=n.geometry.attributes.position.count/3)});let t={ready:!0,id:Xe.id,day:He,tris:Math.round(e),light:Xe.light,size:Xe.size};return parent!==window&&parent.postMessage(t,"*"),t}function To(i){hf(i),It.uClk.value=i,Zt?.userData.move?.(i),Xs.far.d=Zs.d,!bi?.air&&He&&(Yr.zones(HM,.016,"",0),Yr.frame(.5),Yr.castShadows([Eo],GM)),Xs.update(i,Dt,Ms.domElement.height),Xs.rain.k.value=bi?.air||He?0:.1*(Xe.size==="map"?.2:1),Xs.rain.c.value.copy(Zs.focus),Xs.beams.visible=!1,kt.render()}var HM=Le.zones.map(()=>({dark:!1,light:1})),GM={group:new nn};window.__show=i=>{$r(i);for(let e=0;e<3;e++)To(Zr);return Of()};window.__png=(i="image/png",e)=>(To(Zr),Ms.domElement.toDataURL(i,e));window.__cut=async(i,e,t,n="image/webp",s=.92)=>{let r=b=>{window.__show({...i,bg:b}),To(Zr);let _=document.createElement("canvas");_.width=e,_.height=t;let E=_.getContext("2d",{willReadFrequently:!0});return E.imageSmoothingQuality="high",E.drawImage(Ms.domElement,0,0,e,t),[_,E,E.getImageData(0,0,e,t)]},a=kt.bloom.enabled;kt.bloom.enabled=!i.sharp;let[o,l,c]=r("#000000"),h=r("#ffffff")[2],u=c.data,f=h.data,d=[u[0],u[1],u[2]],m=[f[0],f[1],f[2]];kt.bloom.enabled=a;let g=e,p=0,x=t,v=0;for(let b=0;b<u.length;b+=4){let _=0;for(let R=0;R<3;R++)_+=(f[b+R]-u[b+R])/Math.max(1,m[R]-d[R])/3;let E=1-_;E=E<.02?0:E>.985?1:E;let T=Math.max(u[b]-d[0],u[b+1]-d[1],u[b+2]-d[2],0)/255;E=Math.max(E,T>.03?Math.min(1,T):0);for(let R=0;R<3;R++)u[b+R]=E?Math.min(255,Math.max(0,u[b+R]-d[R]*(1-E))/E):0;u[b+3]=E*255;let y=b/4%e,S=b/4/e|0;if(E<.98){let R=Math.min(y,S,e-1-y,t-1-S)/(Math.min(e,t)*.14);R<1&&(u[b+3]*=R*R*(3-2*R))}else g=Math.min(g,y),p=Math.max(p,y),x=Math.min(x,S),v=Math.max(v,S)}return l.putImageData(c,0,0),{url:o.toDataURL(n,s),box:[g,x,p,v]}};window.__row=(i,e=1,t=3)=>{Ff(),Xe={...Xe,light:"black",size:"game",id:i[0],patch:null},bi={a:uh(i[0]),air:!0,at:{x:0,z:0}};let n=new nn,s=[],r=0;for(let o of i){let l=uh(o),c=Q0(l,{...Xe,v:null,state:void 0});c.rotation.y=Lf(35),l.fly&&c.userData.setAltitude(.9),c.userData.move?.(.6),c.updateMatrixWorld(!0);let h=c.userData.body,u=new Nn().setFromObject(h,!0),f=u.max.x-u.min.x;c.position.x=r-u.min.x,c.position.z=-(u.max.z+u.min.z)/2,s.push([o,r+f/2,f]),r+=f+t,c.traverse(d=>{d.isMesh&&(d===h||d.userData.solid?d.material=j0:d.visible=!1)}),n.add(c)}n.position.set(-(r-t)/2,Xr,0),Eo.add(n),Zt=n;let a=kt.H/(2*qr*fh*e);Dt.aspect=kt.W/kt.H,Dt.near=Math.max(.5,a-170),Dt.far=a+420,Dt.position.set(0,Xr+Math.sin(Df)*a,Math.cos(Df)*a),Dt.lookAt(0,Xr,0),Dt.updateProjectionMatrix(),Dt.updateMatrixWorld(),J0.passes[0].camera=Dt,Zs.d=a,eg(!0);for(let o=0;o<3;o++)To(Zr);return s.map(([o,l,c])=>({id:o,x:kt.W/2+(l-(r-t)/2)*fh*e,w:c*fh*e}))};var Kr=Ms.domElement,Ys=null;Kr.style.touchAction="none";Kr.addEventListener("pointerdown",i=>{Ys=[i.clientX,i.clientY,Xe.yaw,Xe.pitch],Kr.setPointerCapture(i.pointerId)});Kr.addEventListener("pointerup",()=>{Ys=null});Kr.addEventListener("pointermove",i=>{if(!Ys)return;let e=bi?.at.there&&!bi.air?-1:1;$r({yaw:Ys[2]+(i.clientX-Ys[0])*.5*e,pitch:Math.min(88,Math.max(2,Ys[3]+(i.clientY-Ys[1])*.3))})});Kr.addEventListener("wheel",i=>{i.preventDefault(),$r({zoom:Math.min(8,Math.max(.3,Xe.zoom*Math.exp(-i.deltaY*.0012)))})},{passive:!1});addEventListener("message",i=>{i.data?.show&&$r(i.data.show),i.data?.row&&window.__row(i.data.row,i.data.k)});(async()=>{if(await _0(),Xs=Z0(Vn),bs=R0(Vn,Ms),He)Yr=$0({scene:Vn,stage:kt,fx:Xs,world:bs,sun:on,hemi:Zi});else{for(let t=0;t<38;t++)bs.power.set(t,1);bs.power.flush()}Uf=kM(),addEventListener("resize",()=>{kt.resize(),$r({})});let i=new URLSearchParams(location.search);i.has("id")&&(Xe.id=i.get("id")),$r({}),window.__ready=Of();let e=performance.now();requestAnimationFrame(function t(){requestAnimationFrame(t),!window.__still&&(Xe.live&&(Zr=(performance.now()-e)/1e3),(Xe.live||Nf>0)&&(Nf--,To(Zr)))})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
