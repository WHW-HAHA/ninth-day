(()=>{var oe={bg:"#030609",fog:"#060b11",sky:"#6486b0",soil:"#141416",hemi:.24,sun:"#86abdc",sunK:.17,ex:1.32,fogK:.0018};var r0=0,_f=1,s0=2;var hs=1,o0=2,Io=3,$i=0,Rn=1,Fe=2,Ir=0,us=1,ci=2,bf=3,Mf=4,ar=5;var Us=100,a0=101,l0=102,c0=103,h0=104,u0=200,Zi=201,f0=202,d0=203,wf=204,Dr=205,p0=206,m0=207,g0=208,x0=209,v0=210,y0=211,_0=212,b0=213,M0=214,wc=0,Sc=1,Ec=2,xo=3,Tc=4,Ac=5,Rc=6,Cc=7,th=0,w0=1,S0=2,lr=0,Sf=1,Ef=2,Tf=3,Af=4,Rf=5,Cf=6,Pf=7,cf="attached",E0="detached",If=300,Fs=301,Do=302,eh=303,nh=304,ns=1e3,ir=1001,Pc=1002,An=1003,T0=1004;var Xa=1005;var Be=1006,ih=1007;var ni=1008;var Bn=1009,Df=1010,Lf=1011,Lo=1012,rh=1013,wi=1014,ii=1015,en=1016,sh=1017,oh=1018,zs=1020,Nf=35902,Uf=35899,Ff=1021,zf=1022,Hn=1023,Rr=1026,Lr=1027,cr=1028,ah=1029,Ni=1030,lh=1031;var ch=1033,Ya=33776,$a=33777,Za=33778,Ka=33779,hh=35840,uh=35841,fh=35842,dh=35843,ph=36196,mh=37492,gh=37496,xh=37488,vh=37489,Ja=37490,yh=37491,_h=37808,bh=37809,Mh=37810,wh=37811,Sh=37812,Eh=37813,Th=37814,Ah=37815,Rh=37816,Ch=37817,Ph=37818,Ih=37819,Dh=37820,Lh=37821,Nh=36492,Uh=36494,Fh=36495,zh=36283,Oh=36284,ja=36285,kh=36286;var ba=2300,Ic=2301,bc=2302,hf=2303,uf=2400,ff=2401,df=2402;var A0=3200;var Qa=0,R0=1,Nr="",xi="srgb",Ma="srgb-linear",wa="linear",Ve="srgb";var Mc=7680;var C0=519,P0=512,I0=513,D0=514,tl=515,L0=516,N0=517,Of=518,kf=519,Bf=35044,Ki=35048;var el="300 es",Ii=2e3,vo=2001;function Rx(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Cx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function U0(){let i=Sa("canvas");return i.style.display="block",i}var _p={},yo=null;function Ea(...i){let t="THREE."+i.shift();yo?yo("log",t,...i):console.log(t,...i)}function F0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function he(...i){i=F0(i);let t="THREE."+i.shift();if(yo)yo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function xe(...i){i=F0(i);let t="THREE."+i.shift();if(yo)yo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function _a(...i){let t=i.join(" ");t in _p||(_p[t]=!0,he(...i))}function z0(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var O0={[wc]:wc,[Ec]:Rc,[Tc]:Tc,[xo]:Ac,[Sc]:Sc,[Rc]:Ec,[Cc]:Cc,[Ac]:xo},rr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zu=Math.PI/180,Dc=180/Math.PI;function fs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]+"-"+Vn[t&255]+Vn[t>>8&255]+"-"+Vn[t>>16&15|64]+Vn[t>>24&255]+"-"+Vn[e&63|128]+Vn[e>>8&255]+"-"+Vn[e>>16&255]+Vn[e>>24&255]+Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]).toLowerCase()}function Le(i,t,e){return Math.max(t,Math.min(e,i))}function Px(i,t){return(i%t+t)%t}function Ou(i,t,e){return(1-e)*i+e*t}function k0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Bh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function B0(i,t){if(t.constructor===Float32Array)return i;let e=Bh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function H0(i,t){if(t.constructor===Float32Array)return i;let e=Bh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var se=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],f=s[o+0],m=s[o+1],x=s[o+2],p=s[o+3];if(u!==p||l!==f||c!==m||h!==x){let d=l*f+c*m+h*x+u*p;d<0&&(f=-f,m=-m,x=-x,p=-p,d=-d);let g=1-a;if(d<.9995){let y=Math.acos(d),b=Math.sin(y);g=Math.sin(g*y)/b,a=Math.sin(a*y)/b,l=l*g+f*a,c=c*g+m*a,h=h*g+x*a,u=u*g+p*a}else{l=l*g+f*a,c=c*g+m*a,h=h*g+x*a,u=u*g+p*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[o],f=s[o+1],m=s[o+2],x=s[o+3];return t[e]=a*x+h*u+l*m-c*f,t[e+1]=l*x+h*f+c*u-a*m,t[e+2]=c*x+h*m+a*f-l*u,t[e+3]=h*x-a*u-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),u=a(s/2),f=l(n/2),m=l(r/2),x=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*m*x,this._y=c*m*u-f*h*x,this._z=c*h*x+f*m*u,this._w=c*h*u-f*m*x;break;case"YXZ":this._x=f*h*u+c*m*x,this._y=c*m*u-f*h*x,this._z=c*h*x-f*m*u,this._w=c*h*u+f*m*x;break;case"ZXY":this._x=f*h*u-c*m*x,this._y=c*m*u+f*h*x,this._z=c*h*x+f*m*u,this._w=c*h*u-f*m*x;break;case"ZYX":this._x=f*h*u-c*m*x,this._y=c*m*u+f*h*x,this._z=c*h*x-f*m*u,this._w=c*h*u+f*m*x;break;case"YZX":this._x=f*h*u+c*m*x,this._y=c*m*u+f*h*x,this._z=c*h*x-f*m*u,this._w=c*h*u-f*m*x;break;case"XZY":this._x=f*h*u-c*m*x,this._y=c*m*u-f*h*x,this._z=c*h*x+f*m*u,this._w=c*h*u+f*m*x;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(h-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*n),h=2*(a*e-s*r),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this.z=Le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this.z=Le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ku.copy(this).projectOnVector(t),this.sub(ku)}reflect(t){return this.sub(ku.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ku=new q,bp=new En,de=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c)}set(t,e,n,r,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],m=n[5],x=n[8],p=r[0],d=r[3],g=r[6],y=r[1],b=r[4],v=r[7],E=r[2],w=r[5],_=r[8];return s[0]=o*p+a*y+l*E,s[3]=o*d+a*b+l*w,s[6]=o*g+a*v+l*_,s[1]=c*p+h*y+u*E,s[4]=c*d+h*b+u*w,s[7]=c*g+h*v+u*_,s[2]=f*p+m*y+x*E,s[5]=f*d+m*b+x*w,s[8]=f*g+m*v+x*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,m=c*s-o*l,x=e*u+n*f+r*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/x;return t[0]=u*p,t[1]=(r*c-h*n)*p,t[2]=(a*n-r*o)*p,t[3]=f*p,t[4]=(h*e-r*l)*p,t[5]=(r*s-a*e)*p,t[6]=m*p,t[7]=(n*l-c*e)*p,t[8]=(o*e-n*s)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return _a("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bu.makeScale(t,e)),this}rotate(t){return _a("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bu.makeRotation(-t)),this}translate(t,e){return _a("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bu=new de,Mp=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wp=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ix(){let i={enabled:!0,workingColorSpace:Ma,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ve&&(r.r=Ar(r.r),r.g=Ar(r.g),r.b=Ar(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ve&&(r.r=go(r.r),r.g=go(r.g),r.b=go(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Nr?wa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ma]:{primaries:t,whitePoint:n,transfer:wa,toXYZ:Mp,fromXYZ:wp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xi},outputColorSpaceConfig:{drawingBufferColorSpace:xi}},[xi]:{primaries:t,whitePoint:n,transfer:Ve,toXYZ:Mp,fromXYZ:wp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xi}}}),i}var De=Ix();function Ar(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function go(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var eo,Lc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{eo===void 0&&(eo=Sa("canvas")),eo.width=t.width,eo.height=t.height;let r=eo.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=eo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Sa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ar(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ar(e[n]/255)*255):e[n]=Ar(e[n]);return{data:e,width:t.width,height:t.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dx=0,_o=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Hu(r[o].image)):s.push(Hu(r[o]))}else s=Hu(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function Hu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}var Lx=0,Gu=new q,ei=class i extends rr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ir,r=ir,s=Be,o=ni,a=Hn,l=Bn,c=i.DEFAULT_ANISOTROPY,h=Nr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=fs(),this.name="",this.source=new _o(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gu).x}get height(){return this.source.getSize(Gu).y}get depth(){return this.source.getSize(Gu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){he(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){he(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==If)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ns:t.x=t.x-Math.floor(t.x);break;case ir:t.x=t.x<0?0:1;break;case Pc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ns:t.y=t.y-Math.floor(t.y);break;case ir:t.y=t.y<0?0:1;break;case Pc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=If;ei.DEFAULT_ANISOTROPY=1;var Ne=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],m=l[5],x=l[9],p=l[2],d=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-p)<.01&&Math.abs(x-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+p)<.1&&Math.abs(x+d)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(m+1)/2,E=(g+1)/2,w=(h+f)/4,_=(u+p)/4,M=(x+d)/4;return b>v&&b>E?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=w/n,s=_/n):v>E?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=w/r,s=M/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=_/s,r=M/s),this.set(n,r,s,e),this}let y=Math.sqrt((d-x)*(d-x)+(u-p)*(u-p)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(d-x)/y,this.y=(u-p)/y,this.z=(f-h)/y,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this.z=Le(this.z,t.z,e.z),this.w=Le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this.z=Le(this.z,t,e),this.w=Le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nc=class extends rr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new ei({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new _o(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends Nc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ta=class extends ei{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var is=class extends ei{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ae=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,r,s,o,a,l,c,h,u,f,m,x,p,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c,h,u,f,m,x,p,d)}set(t,e,n,r,s,o,a,l,c,h,u,f,m,x,p,d){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=m,g[7]=x,g[11]=p,g[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/no.setFromMatrixColumn(t,0).length(),s=1/no.setFromMatrixColumn(t,1).length(),o=1/no.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,m=o*u,x=a*h,p=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+x*c,e[5]=f-p*c,e[9]=-a*l,e[2]=p-f*c,e[6]=x+m*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,m=l*u,x=c*h,p=c*u;e[0]=f+p*a,e[4]=x*a-m,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=m*a-x,e[6]=p+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,m=l*u,x=c*h,p=c*u;e[0]=f-p*a,e[4]=-o*u,e[8]=x+m*a,e[1]=m+x*a,e[5]=o*h,e[9]=p-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,m=o*u,x=a*h,p=a*u;e[0]=l*h,e[4]=x*c-m,e[8]=f*c+p,e[1]=l*u,e[5]=p*c+f,e[9]=m*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,m=o*c,x=a*l,p=a*c;e[0]=l*h,e[4]=p-f*u,e[8]=x*u+m,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*u+x,e[10]=f-p*u}else if(t.order==="XZY"){let f=o*l,m=o*c,x=a*l,p=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+p,e[5]=o*h,e[9]=m*u-x,e[2]=x*u-m,e[6]=a*h,e[10]=p*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nx,t,Ux)}lookAt(t,e,n){let r=this.elements;return mi.subVectors(t,e),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),Kr.crossVectors(n,mi),Kr.lengthSq()===0&&(Math.abs(n.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),Kr.crossVectors(n,mi)),Kr.normalize(),Zl.crossVectors(mi,Kr),r[0]=Kr.x,r[4]=Zl.x,r[8]=mi.x,r[1]=Kr.y,r[5]=Zl.y,r[9]=mi.y,r[2]=Kr.z,r[6]=Zl.z,r[10]=mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],m=n[13],x=n[2],p=n[6],d=n[10],g=n[14],y=n[3],b=n[7],v=n[11],E=n[15],w=r[0],_=r[4],M=r[8],C=r[12],P=r[1],R=r[5],A=r[9],z=r[13],I=r[2],D=r[6],B=r[10],O=r[14],st=r[3],L=r[7],F=r[11],G=r[15];return s[0]=o*w+a*P+l*I+c*st,s[4]=o*_+a*R+l*D+c*L,s[8]=o*M+a*A+l*B+c*F,s[12]=o*C+a*z+l*O+c*G,s[1]=h*w+u*P+f*I+m*st,s[5]=h*_+u*R+f*D+m*L,s[9]=h*M+u*A+f*B+m*F,s[13]=h*C+u*z+f*O+m*G,s[2]=x*w+p*P+d*I+g*st,s[6]=x*_+p*R+d*D+g*L,s[10]=x*M+p*A+d*B+g*F,s[14]=x*C+p*z+d*O+g*G,s[3]=y*w+b*P+v*I+E*st,s[7]=y*_+b*R+v*D+E*L,s[11]=y*M+b*A+v*B+E*F,s[15]=y*C+b*z+v*O+E*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],m=t[14],x=t[3],p=t[7],d=t[11],g=t[15],y=l*m-c*f,b=a*m-c*u,v=a*f-l*u,E=o*m-c*h,w=o*f-l*h,_=o*u-a*h;return e*(p*y-d*b+g*v)-n*(x*y-d*E+g*w)+r*(x*b-p*E+g*_)-s*(x*v-p*w+d*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(s*h-a*l)+r*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],m=t[11],x=t[12],p=t[13],d=t[14],g=t[15],y=e*a-n*o,b=e*l-r*o,v=e*c-s*o,E=n*l-r*a,w=n*c-s*a,_=r*c-s*l,M=h*p-u*x,C=h*d-f*x,P=h*g-m*x,R=u*d-f*p,A=u*g-m*p,z=f*g-m*d,I=y*z-b*A+v*R+E*P-w*C+_*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/I;return t[0]=(a*z-l*A+c*R)*D,t[1]=(r*A-n*z-s*R)*D,t[2]=(p*_-d*w+g*E)*D,t[3]=(f*w-u*_-m*E)*D,t[4]=(l*P-o*z-c*C)*D,t[5]=(e*z-r*P+s*C)*D,t[6]=(d*v-x*_-g*b)*D,t[7]=(h*_-f*v+m*b)*D,t[8]=(o*A-a*P+c*M)*D,t[9]=(n*P-e*A-s*M)*D,t[10]=(x*w-p*v+g*y)*D,t[11]=(u*v-h*w-m*y)*D,t[12]=(a*C-o*R-l*M)*D,t[13]=(e*R-n*C+r*M)*D,t[14]=(p*b-x*E-d*y)*D,t[15]=(h*E-u*b+f*y)*D,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,m=s*h,x=s*u,p=o*h,d=o*u,g=a*u,y=l*c,b=l*h,v=l*u,E=n.x,w=n.y,_=n.z;return r[0]=(1-(p+g))*E,r[1]=(m+v)*E,r[2]=(x-b)*E,r[3]=0,r[4]=(m-v)*w,r[5]=(1-(f+g))*w,r[6]=(d+y)*w,r[7]=0,r[8]=(x+b)*_,r[9]=(d-y)*_,r[10]=(1-(f+p))*_,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=no.set(r[0],r[1],r[2]).length(),a=no.set(r[4],r[5],r[6]).length(),l=no.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Hi.copy(this);let c=1/o,h=1/a,u=1/l;return Hi.elements[0]*=c,Hi.elements[1]*=c,Hi.elements[2]*=c,Hi.elements[4]*=h,Hi.elements[5]*=h,Hi.elements[6]*=h,Hi.elements[8]*=u,Hi.elements[9]*=u,Hi.elements[10]*=u,e.setFromRotationMatrix(Hi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,r,s,o,a=Ii,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-r),f=(e+t)/(e-t),m=(n+r)/(n-r),x,p;if(l)x=s/(o-s),p=o*s/(o-s);else if(a===Ii)x=-(o+s)/(o-s),p=-2*o*s/(o-s);else if(a===vo)x=-o/(o-s),p=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=Ii,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-r),f=-(e+t)/(e-t),m=-(n+r)/(n-r),x,p;if(l)x=1/(o-s),p=o/(o-s);else if(a===Ii)x=-2/(o-s),p=-(o+s)/(o-s);else if(a===vo)x=-1/(o-s),p=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=x,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},no=new q,Hi=new ae,Nx=new q(0,0,0),Ux=new q(1,1,1),Kr=new q,Zl=new q,mi=new q,Sp=new ae,Ep=new En,On=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(Le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ep.setFromEuler(this),this.setFromQuaternion(Ep,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Aa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fx=0,Tp=new q,io=new En,br=new ae,Kl=new q,ua=new q,zx=new q,Ox=new En,Ap=new q(1,0,0),Rp=new q(0,1,0),Cp=new q(0,0,1),Pp={type:"added"},kx={type:"removed"},ro={type:"childadded",child:null},Vu={type:"childremoved",child:null},tn=class i extends rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new On,n=new En,r=new q(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ae},normalMatrix:{value:new de}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return io.setFromAxisAngle(t,e),this.quaternion.multiply(io),this}rotateOnWorldAxis(t,e){return io.setFromAxisAngle(t,e),this.quaternion.premultiply(io),this}rotateX(t){return this.rotateOnAxis(Ap,t)}rotateY(t){return this.rotateOnAxis(Rp,t)}rotateZ(t){return this.rotateOnAxis(Cp,t)}translateOnAxis(t,e){return Tp.copy(t).applyQuaternion(this.quaternion),this.position.add(Tp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ap,t)}translateY(t){return this.translateOnAxis(Rp,t)}translateZ(t){return this.translateOnAxis(Cp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(br.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Kl.copy(t):Kl.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?br.lookAt(ua,Kl,this.up):br.lookAt(Kl,ua,this.up),this.quaternion.setFromRotationMatrix(br),r&&(br.extractRotation(r.matrixWorld),io.setFromRotationMatrix(br),this.quaternion.premultiply(io.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(xe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pp),ro.child=t,this.dispatchEvent(ro),ro.child=null):xe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kx),Vu.child=t,this.dispatchEvent(Vu),Vu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),br.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),br.multiply(t.parent.matrixWorld)),t.applyMatrix4(br),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pp),ro.child=t,this.dispatchEvent(ro),ro.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,t,zx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,Ox,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),m=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};tn.DEFAULT_UP=new q(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bx={type:"move"},bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let p of t.hand.values()){let d=e.getJointPose(p,n),g=this._getHandJoint(c,p);d!==null&&(g.matrix.fromArray(d.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=d.radius),g.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,x=.005;c.inputState.pinching&&f>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bx)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ti;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},G0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jr={h:0,s:0,l:0},Jl={h:0,s:0,l:0};function Wu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=De.workingColorSpace){return this.r=t,this.g=e,this.b=n,De.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=De.workingColorSpace){if(t=Px(t,1),e=Le(e,0,1),n=Le(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Wu(o,s,t+1/3),this.g=Wu(o,s,t),this.b=Wu(o,s,t-1/3)}return De.colorSpaceToWorking(this,r),this}setStyle(t,e=xi){function n(s){s!==void 0&&parseFloat(s)<1&&he("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:he("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);he("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xi){let n=G0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):he("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}copyLinearToSRGB(t){return this.r=go(t.r),this.g=go(t.g),this.b=go(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xi){return De.workingToColorSpace(Wn.copy(this),t),Math.round(Le(Wn.r*255,0,255))*65536+Math.round(Le(Wn.g*255,0,255))*256+Math.round(Le(Wn.b*255,0,255))}getHexString(t=xi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(Wn.copy(this),e);let n=Wn.r,r=Wn.g,s=Wn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(Wn.copy(this),e),t.r=Wn.r,t.g=Wn.g,t.b=Wn.b,t}getStyle(t=xi){De.workingToColorSpace(Wn.copy(this),t);let e=Wn.r,n=Wn.g,r=Wn.b;return t!==xi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Jr),this.setHSL(Jr.h+t,Jr.s+e,Jr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Jr),t.getHSL(Jl);let n=Ou(Jr.h,Jl.h,e),r=Ou(Jr.s,Jl.s,e),s=Ou(Jr.l,Jl.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new Pt;Pt.NAMES=G0;var Ra=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Di=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gi=new q,Mr=new q,qu=new q,wr=new q,so=new q,oo=new q,Ip=new q,Xu=new q,Yu=new q,$u=new q,Zu=new Ne,Ku=new Ne,Ju=new Ne,es=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Gi.subVectors(t,e),r.cross(Gi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Gi.subVectors(r,e),Mr.subVectors(n,e),qu.subVectors(t,e);let o=Gi.dot(Gi),a=Gi.dot(Mr),l=Gi.dot(qu),c=Mr.dot(Mr),h=Mr.dot(qu),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,m=(c*l-a*h)*f,x=(o*h-a*l)*f;return s.set(1-m-x,x,m)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,wr)===null?!1:wr.x>=0&&wr.y>=0&&wr.x+wr.y<=1}static getInterpolation(t,e,n,r,s,o,a,l){return this.getBarycoord(t,e,n,r,wr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,wr.x),l.addScaledVector(o,wr.y),l.addScaledVector(a,wr.z),l)}static getInterpolatedAttribute(t,e,n,r,s,o){return Zu.setScalar(0),Ku.setScalar(0),Ju.setScalar(0),Zu.fromBufferAttribute(t,e),Ku.fromBufferAttribute(t,n),Ju.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Zu,s.x),o.addScaledVector(Ku,s.y),o.addScaledVector(Ju,s.z),o}static isFrontFacing(t,e,n,r){return Gi.subVectors(n,e),Mr.subVectors(t,e),Gi.cross(Mr).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gi.subVectors(this.c,this.b),Mr.subVectors(this.a,this.b),Gi.cross(Mr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,a;so.subVectors(r,n),oo.subVectors(s,n),Xu.subVectors(t,n);let l=so.dot(Xu),c=oo.dot(Xu);if(l<=0&&c<=0)return e.copy(n);Yu.subVectors(t,r);let h=so.dot(Yu),u=oo.dot(Yu);if(h>=0&&u<=h)return e.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(so,o);$u.subVectors(t,s);let m=so.dot($u),x=oo.dot($u);if(x>=0&&m<=x)return e.copy(s);let p=m*c-l*x;if(p<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(oo,a);let d=h*x-m*u;if(d<=0&&u-h>=0&&m-x>=0)return Ip.subVectors(s,r),a=(u-h)/(u-h+(m-x)),e.copy(r).addScaledVector(Ip,a);let g=1/(d+p+f);return o=p*g,a=f*g,e.copy(n).addScaledVector(so,o).addScaledVector(oo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qi=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vi):Vi.fromBufferAttribute(s,o),Vi.applyMatrix4(t.matrixWorld),this.expandByPoint(Vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jl.copy(n.boundingBox)),jl.applyMatrix4(t.matrixWorld),this.union(jl)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vi),Vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fa),Ql.subVectors(this.max,fa),ao.subVectors(t.a,fa),lo.subVectors(t.b,fa),co.subVectors(t.c,fa),jr.subVectors(lo,ao),Qr.subVectors(co,lo),Rs.subVectors(ao,co);let e=[0,-jr.z,jr.y,0,-Qr.z,Qr.y,0,-Rs.z,Rs.y,jr.z,0,-jr.x,Qr.z,0,-Qr.x,Rs.z,0,-Rs.x,-jr.y,jr.x,0,-Qr.y,Qr.x,0,-Rs.y,Rs.x,0];return!ju(e,ao,lo,co,Ql)||(e=[1,0,0,0,1,0,0,0,1],!ju(e,ao,lo,co,Ql))?!1:(tc.crossVectors(jr,Qr),e=[tc.x,tc.y,tc.z],ju(e,ao,lo,co,Ql))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Sr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Sr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Sr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Sr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Sr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Sr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Sr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Sr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Sr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Sr=[new q,new q,new q,new q,new q,new q,new q,new q],Vi=new q,jl=new qi,ao=new q,lo=new q,co=new q,jr=new q,Qr=new q,Rs=new q,fa=new q,Ql=new q,tc=new q,Cs=new q;function ju(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Cs.fromArray(i,s);let a=r.x*Math.abs(Cs.x)+r.y*Math.abs(Cs.y)+r.z*Math.abs(Cs.z),l=t.dot(Cs),c=e.dot(Cs),h=n.dot(Cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Tr=Hx();function Hx(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function Gx(i){Math.abs(i)>65504&&he("DataUtils.toHalfFloat(): Value out of range."),i=Le(i,-65504,65504),Tr.floatView[0]=i;let t=Tr.uint32View[0],e=t>>23&511;return Tr.baseTable[e]+((t&8388607)>>Tr.shiftTable[e])}function Vx(i){let t=i>>10;return Tr.uint32View[0]=Tr.mantissaTable[Tr.offsetTable[t]+(i&1023)]+Tr.exponentTable[t],Tr.floatView[0]}var rs=class{static toHalfFloat(t){return Gx(t)}static fromHalfFloat(t){return Vx(t)}},Tn=new q,ec=new se,Wx=0,Ke=class extends rr{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bf,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=t!==void 0?Bh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ec.fromBufferAttribute(this,e),ec.applyMatrix3(t),this.setXY(e,ec.x,ec.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix3(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):B0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):H0(t,this.array)}};var Mo=class extends Ke{constructor(t,e,n){super(new Uint8Array(t),e,n)}};var Ca=class extends Ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Pa=class extends Ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends Ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},qx=new qi,da=new q,Qu=new q,kn=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):qx.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;da.subVectors(t,this.center);let e=da.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(da,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(da.copy(t.center).add(Qu)),this.expandByPoint(da.copy(t.center).sub(Qu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xx=0,Pi=new ae,tf=new tn,ho=new q,gi=new qi,pa=new qi,zn=new q,We=class i extends rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rx(t)?Pa:Ca)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new de().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pi.makeRotationFromQuaternion(t),this.applyMatrix4(Pi),this}rotateX(t){return Pi.makeRotationX(t),this.applyMatrix4(Pi),this}rotateY(t){return Pi.makeRotationY(t),this.applyMatrix4(Pi),this}rotateZ(t){return Pi.makeRotationZ(t),this.applyMatrix4(Pi),this}translate(t,e,n){return Pi.makeTranslation(t,e,n),this.applyMatrix4(Pi),this}scale(t,e,n){return Pi.makeScale(t,e,n),this.applyMatrix4(Pi),this}lookAt(t){return tf.lookAt(t),tf.updateMatrix(),this.applyMatrix4(tf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ho).negate(),this.translate(ho.x,ho.y,ho.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ue(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];gi.setFromBufferAttribute(s),this.morphTargetsRelative?(zn.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(zn),zn.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(zn)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(gi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];pa.setFromBufferAttribute(a),this.morphTargetsRelative?(zn.addVectors(gi.min,pa.min),gi.expandByPoint(zn),zn.addVectors(gi.max,pa.max),gi.expandByPoint(zn)):(gi.expandByPoint(pa.min),gi.expandByPoint(pa.max))}gi.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)zn.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(zn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)zn.fromBufferAttribute(a,c),l&&(ho.fromBufferAttribute(t,c),zn.add(ho)),r=Math.max(r,n.distanceToSquared(zn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ke(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new q,l[C]=new q;let h=new q,u=new q,f=new q,m=new se,x=new se,p=new se,d=new q,g=new q;function y(C,P,R){c[C]=c[P]=c[R]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,R),m.fromBufferAttribute(s,C),x.fromBufferAttribute(s,P),p.fromBufferAttribute(s,R),u.sub(h),f.sub(h),x.sub(m),p.sub(m);let A=1/(x.x*p.y-p.x*x.y);isFinite(A)&&(d.copy(u).multiplyScalar(p.y).addScaledVector(f,-x.y).multiplyScalar(A),g.copy(f).multiplyScalar(x.x).addScaledVector(u,-p.x).multiplyScalar(A),a[C].add(d),a[P].add(d),a[R].add(d),l[C].add(g),l[P].add(g),l[R].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,P=b.length;C<P;++C){let R=b[C],A=R.start,z=R.count;for(let I=A,D=A+z;I<D;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new q,E=new q,w=new q,_=new q;function M(C){w.fromBufferAttribute(r,C),_.copy(w);let P=a[C];v.copy(P),v.sub(w.multiplyScalar(w.dot(P))).normalize(),E.crossVectors(_,P);let A=E.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,A)}for(let C=0,P=n.count;C<P;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let r=new q,s=new q,o=new q,a=new q,l=new q,c=new q,h=new q,u=new q;if(t)for(let f=0,m=t.count;f<m;f+=3){let x=t.getX(f+0),p=t.getX(f+1),d=t.getX(f+2);r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,p),o.fromBufferAttribute(e,d),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,d),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)zn.fromBufferAttribute(t,e),zn.normalize(),t.setXYZ(e,zn.x,zn.y,zn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),m=0,x=0;for(let p=0,d=l.length;p<d;p++){a.isInterleavedBufferAttribute?m=l[p]*a.data.stride+a.offset:m=l[p]*h;for(let g=0;g<h;g++)f[x++]=c[m++]}return new Ke(f,h,u)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],m=t(f,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bf,this.updateRanges=[],this.version=0,this.uuid=fs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Dp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Dp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Dp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=fs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Qn=new q,vi=class i{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r,this._normalizationScale=t!==void 0?Bh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Qn.fromBufferAttribute(this,e),Qn.applyMatrix4(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qn.fromBufferAttribute(this,e),Qn.applyNormalMatrix(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qn.fromBufferAttribute(this,e),Qn.transformDirection(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new Ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):B0(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):H0(t,this.data.array)}},ef=new q,Yx=new q,$x=new de,Wi=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=ef.subVectors(n,e).cross(Yx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(ef),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(r,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$x.getNormalMatrix(t),r=this.coplanarPoint(ef).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zx=0,sr=class extends rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zx++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=us,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wf,this.blendDst=Dr,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=C0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mc,this.stencilZFail=Mc,this.stencilZPass=Mc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){he(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){he(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Wi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new se().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Er=new q,nf=new q,nc=new q,ic=new q,wo=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Er)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Er.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Er.copy(this.origin).addScaledVector(this.direction,e),Er.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){nf.copy(t).add(e).multiplyScalar(.5),nc.copy(e).sub(t).normalize(),ic.copy(this.origin).sub(nf);let s=t.distanceTo(e)*.5,o=-this.direction.dot(nc),a=ic.dot(this.direction),l=-ic.dot(nc),c=ic.lengthSq(),h=Math.abs(1-o*o),u,f,m,x;if(h>0)if(u=o*l-a,f=o*a-l,x=s*h,u>=0)if(f>=-x)if(f<=x){let p=1/h;u*=p,f*=p,m=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;else f<=-x?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),m=-u*u+f*(f+2*l)+c):f<=x?(u=0,f=Math.min(Math.max(-s,-l),s),m=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),m=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(nf).addScaledVector(nc,f),m}intersectSphere(t,e){if(t.radius<0)return null;Er.subVectors(t.center,this.origin);let n=Er.dot(this.direction),r=Er.dot(Er)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Er)!==null}intersectTriangle(t,e,n,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,m=t.z-o.z,x=e.x-o.x,p=e.y-o.y,d=e.z-o.z,g=n.x-o.x,y=n.y-o.y,b=n.z-o.z,v=Math.abs(l),E=Math.abs(c),w=Math.abs(h),_,M,C,P,R,A,z,I,D,B,O,st;if(v>=E&&v>=w?(C=l,A=u,D=x,st=g,l>=0?(_=c,M=h,P=f,R=m,z=p,I=d,B=y,O=b):(_=h,M=c,P=m,R=f,z=d,I=p,B=b,O=y)):E>=w?(C=c,A=f,D=p,st=y,c>=0?(_=h,M=l,P=m,R=u,z=d,I=x,B=b,O=g):(_=l,M=h,P=u,R=m,z=x,I=d,B=g,O=b)):(C=h,A=m,D=d,st=b,h>=0?(_=l,M=c,P=u,R=f,z=x,I=p,B=g,O=y):(_=c,M=l,P=f,R=u,z=p,I=x,B=y,O=g)),C===0)return null;let L=_/C,F=M/C,G=1/C,it=P-L*A,lt=R-F*A,K=z-L*D,vt=I-F*D,V=B-L*st,ut=O-F*st,ht=V*vt-ut*K,Mt=it*ut-lt*V,$t=K*lt-vt*it;if(r){if(ht<0||Mt<0||$t<0)return null}else if((ht<0||Mt<0||$t<0)&&(ht>0||Mt>0||$t>0))return null;let Rt=ht+Mt+$t;if(Rt===0)return null;let le=G*(ht*A+Mt*D+$t*st);return(Rt>0?le<0:le>0)?null:this.at(le/Rt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xn=class extends sr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Lp=new ae,Ps=new wo,rc=new kn,Np=new q,sc=new q,oc=new q,ac=new q,rf=new q,lc=new q,Up=new q,cc=new q,Ee=class extends tn{constructor(t=new We,e=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){lc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(rf.fromBufferAttribute(u,t),o?lc.addScaledVector(rf,h):lc.addScaledVector(rf.sub(e),h))}e.add(lc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rc.copy(n.boundingSphere),rc.applyMatrix4(s),Ps.copy(t.ray).recast(t.near),!(rc.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(rc,Np)===null||Ps.origin.distanceToSquared(Np)>(t.far-t.near)**2))&&(Lp.copy(s).invert(),Ps.copy(t.ray).applyMatrix4(Lp),!(n.boundingBox!==null&&Ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ps)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,p=f.length;x<p;x++){let d=f[x],g=o[d.materialIndex],y=Math.max(d.start,m.start),b=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let v=y,E=b;v<E;v+=3){let w=a.getX(v),_=a.getX(v+1),M=a.getX(v+2);r=hc(this,g,t,n,c,h,u,w,_,M),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{let x=Math.max(0,m.start),p=Math.min(a.count,m.start+m.count);for(let d=x,g=p;d<g;d+=3){let y=a.getX(d),b=a.getX(d+1),v=a.getX(d+2);r=hc(this,o,t,n,c,h,u,y,b,v),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,p=f.length;x<p;x++){let d=f[x],g=o[d.materialIndex],y=Math.max(d.start,m.start),b=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let v=y,E=b;v<E;v+=3){let w=v,_=v+1,M=v+2;r=hc(this,g,t,n,c,h,u,w,_,M),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{let x=Math.max(0,m.start),p=Math.min(l.count,m.start+m.count);for(let d=x,g=p;d<g;d+=3){let y=d,b=d+1,v=d+2;r=hc(this,o,t,n,c,h,u,y,b,v),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}}};function Kx(i,t,e,n,r,s,o,a){let l;if(t.side===Rn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,t.side===$i,a),l===null)return null;cc.copy(a),cc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(cc);return c<e.near||c>e.far?null:{distance:c,point:cc.clone(),object:i}}function hc(i,t,e,n,r,s,o,a,l,c){i.getVertexPosition(a,sc),i.getVertexPosition(l,oc),i.getVertexPosition(c,ac);let h=Kx(i,t,e,n,sc,oc,ac,Up);if(h){let u=new q;es.getBarycoord(Up,sc,oc,ac,u),r&&(h.uv=es.getInterpolatedAttribute(r,a,l,c,u,new se)),s&&(h.uv1=es.getInterpolatedAttribute(s,a,l,c,u,new se)),o&&(h.normal=es.getInterpolatedAttribute(o,a,l,c,u,new q),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new q,materialIndex:0};es.getNormal(sc,oc,ac,f.normal),h.face=f,h.barycoord=u}return h}var ma=new Ne,Fp=new Ne,zp=new Ne,Jx=new Ne,Op=new ae,uc=new q,sf=new kn,kp=new ae,of=new wo,Ds=class extends Ee{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=cf,this.bindMatrix=new ae,this.bindMatrixInverse=new ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new qi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,uc),this.boundingBox.expandByPoint(uc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,uc),this.boundingSphere.expandByPoint(uc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sf.copy(this.boundingSphere),sf.applyMatrix4(r),t.ray.intersectsSphere(sf)!==!1&&(kp.copy(r).invert(),of.copy(t.ray).applyMatrix4(kp),!(this.boundingBox!==null&&of.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,of)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ne,e=this.geometry.attributes.skinWeight;for(let n=0,r=e.count;n<r;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===cf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===E0?this.bindMatrixInverse.copy(this.bindMatrix).invert():he("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,r=this.geometry;Fp.fromBufferAttribute(r.attributes.skinIndex,t),zp.fromBufferAttribute(r.attributes.skinWeight,t),e.isVector4?(ma.copy(e),e.set(0,0,0,0)):(ma.set(e.x,e.y,e.z,1),e.set(0,0,0)),ma.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=zp.getComponent(s);if(o!==0){let a=Fp.getComponent(s);Op.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Jx.copy(ma).applyMatrix4(Op),o)}}return e.isVector4&&(e.w=ma.w),e.applyMatrix4(this.bindMatrixInverse)}},So=class extends tn{constructor(){super(),this.isBone=!0,this.type="Bone"}},an=class extends ei{constructor(t=null,e=1,n=1,r,s,o,a,l,c=An,h=An,u,f){super(null,o,a,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Bp=new ae,jx=new ae,Eo=class i{constructor(t=[],e=[]){this.uuid=fs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){he("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new ae)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ae;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=t.length;s<o;s++){let a=t[s]?t[s].matrixWorld:jx;Bp.multiplyMatrices(a,e[s]),Bp.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new an(e,t,t,Hn,ii);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let r=this.bones[e];if(r.name===t)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,r=t.bones.length;n<r;n++){let s=t.bones[n],o=e[s];o===void 0&&(he("Skeleton: No bone found with UUID:",s),o=new So),this.bones.push(o),this.boneInverses.push(new ae().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let r=0,s=e.length;r<s;r++){let o=e[r];t.bones.push(o.uuid);let a=n[r];t.boneInverses.push(a.toArray())}return t}},Yn=class extends Ke{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},uo=new ae,Hp=new ae,fc=[],Gp=new qi,Qx=new ae,ga=new Ee,xa=new kn,yi=class extends Ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Qx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,uo),Gp.copy(t.boundingBox).applyMatrix4(uo),this.boundingBox.union(Gp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,uo),xa.copy(t.boundingSphere).applyMatrix4(uo),this.boundingSphere.union(xa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(ga.geometry=this.geometry,ga.material=this.material,ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xa.copy(this.boundingSphere),xa.applyMatrix4(n),t.ray.intersectsSphere(xa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,uo),Hp.multiplyMatrices(n,uo),ga.matrixWorld=Hp,ga.raycast(t,fc);for(let o=0,a=fc.length;o<a;o++){let l=fc[o];l.instanceId=s,l.object=this,e.push(l)}fc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Yn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new an(new Float32Array(r*this.count),r,this.count,cr,ii));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Is=new kn,tv=new se(.5,.5),dc=new q,or=class{constructor(t=new Wi,e=new Wi,n=new Wi,r=new Wi,s=new Wi,o=new Wi){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ii,n=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],m=s[7],x=s[8],p=s[9],d=s[10],g=s[11],y=s[12],b=s[13],v=s[14],E=s[15];if(r[0].setComponents(c-o,m-h,g-x,E-y).normalize(),r[1].setComponents(c+o,m+h,g+x,E+y).normalize(),r[2].setComponents(c+a,m+u,g+p,E+b).normalize(),r[3].setComponents(c-a,m-u,g-p,E-b).normalize(),n)r[4].setComponents(l,f,d,v).normalize(),r[5].setComponents(c-l,m-f,g-d,E-v).normalize();else if(r[4].setComponents(c-l,m-f,g-d,E-v).normalize(),e===Ii)r[5].setComponents(c+l,m+f,g+d,E+v).normalize();else if(e===vo)r[5].setComponents(l,f,d,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){Is.center.set(0,0,0);let e=tv.distanceTo(t.center);return Is.radius=.7071067811865476+e,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(dc.x=r.normal.x>0?t.max.x:t.min.x,dc.y=r.normal.y>0?t.max.y:t.min.y,dc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(dc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vp=new ae,Fc=class i{constructor(){this.coordinateSystem=Ii,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Vp.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new or),n[r].setFromProjectionMatrix(Vp,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new or),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ls=class extends sr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},zc=new q,Oc=new q,Wp=new ae,va=new wo,pc=new kn,af=new q,qp=new q,To=class extends tn{constructor(t=new We,e=new Ls){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)zc.fromBufferAttribute(e,r-1),Oc.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=zc.distanceTo(Oc);t.setAttribute("lineDistance",new ue(n,1))}else he("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pc.copy(n.boundingSphere),pc.applyMatrix4(r),pc.radius+=s,t.ray.intersectsSphere(pc)===!1)return;Wp.copy(r).invert(),va.copy(t.ray).applyMatrix4(Wp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let p=m,d=x-1;p<d;p+=c){let g=h.getX(p),y=h.getX(p+1),b=mc(this,t,va,l,g,y,p);b&&e.push(b)}if(this.isLineLoop){let p=h.getX(x-1),d=h.getX(m),g=mc(this,t,va,l,p,d,x-1);g&&e.push(g)}}else{let m=Math.max(0,o.start),x=Math.min(f.count,o.start+o.count);for(let p=m,d=x-1;p<d;p+=c){let g=mc(this,t,va,l,p,p+1,p);g&&e.push(g)}if(this.isLineLoop){let p=mc(this,t,va,l,x-1,m,x-1);p&&e.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function mc(i,t,e,n,r,s,o){let a=i.geometry.attributes.position;if(zc.fromBufferAttribute(a,r),Oc.fromBufferAttribute(a,s),e.distanceSqToSegment(zc,Oc,af,qp)>n)return;af.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(af);if(!(c<t.near||c>t.far))return{distance:c,point:qp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Xp=new q,Yp=new q,Ao=class extends To{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)Xp.fromBufferAttribute(e,r),Yp.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Xp.distanceTo(Yp);t.setAttribute("lineDistance",new ue(n,1))}else he("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ia=class extends ei{constructor(t=[],e=Fs,n,r,s,o,a,l,c,h){super(t,e,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cr=class extends ei{constructor(t,e,n,r,s,o,a,l,c){super(t,e,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends ei{constructor(t,e,n=wi,r,s,o,a=An,l=An,c,h=Rr,u=1){if(h!==Rr&&h!==Lr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _o(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Da=class extends Xi{constructor(t,e=wi,n=Fs,r,s,o=An,a=An,l,c=Rr){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,r,s,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},La=class extends ei{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},_i=class i extends We{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,m=0;x("z","y","x",-1,-1,n,e,t,o,s,0),x("z","y","x",1,-1,n,e,-t,o,s,1),x("x","z","y",1,1,t,n,e,r,o,2),x("x","z","y",1,-1,t,n,-e,r,o,3),x("x","y","z",1,-1,t,e,n,r,s,4),x("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function x(p,d,g,y,b,v,E,w,_,M,C){let P=v/_,R=E/M,A=v/2,z=E/2,I=w/2,D=_+1,B=M+1,O=0,st=0,L=new q;for(let F=0;F<B;F++){let G=F*R-z;for(let it=0;it<D;it++){let lt=it*P-A;L[p]=lt*y,L[d]=G*b,L[g]=I,c.push(L.x,L.y,L.z),L[p]=0,L[d]=0,L[g]=w>0?1:-1,h.push(L.x,L.y,L.z),u.push(it/_),u.push(1-F/M),O+=1}}for(let F=0;F<M;F++)for(let G=0;G<_;G++){let it=f+G+D*F,lt=f+G+D*(F+1),K=f+(G+1)+D*(F+1),vt=f+(G+1)+D*F;l.push(it,lt,vt),l.push(lt,K,vt),st+=6}a.addGroup(m,st,C),m+=st,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var li=class i extends We{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],m=[],x=0,p=[],d=n/2,g=0;y(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(f,3)),this.setAttribute("uv",new ue(m,2));function y(){let v=new q,E=new q,w=0,_=(e-t)/n;for(let M=0;M<=s;M++){let C=[],P=M/s,R=P*(e-t)+t;for(let A=0;A<=r;A++){let z=A/r,I=z*l+a,D=Math.sin(I),B=Math.cos(I);E.x=R*D,E.y=-P*n+d,E.z=R*B,u.push(E.x,E.y,E.z),v.set(D,_,B).normalize(),f.push(v.x,v.y,v.z),m.push(z,1-P),C.push(x++)}p.push(C)}for(let M=0;M<r;M++)for(let C=0;C<s;C++){let P=p[C][M],R=p[C+1][M],A=p[C+1][M+1],z=p[C][M+1];(t>0||C!==0)&&(h.push(P,R,z),w+=3),(e>0||C!==s-1)&&(h.push(R,A,z),w+=3)}c.addGroup(g,w,0),g+=w}function b(v){let E=x,w=new se,_=new q,M=0,C=v===!0?t:e,P=v===!0?1:-1;for(let A=1;A<=r;A++)u.push(0,d*P,0),f.push(0,P,0),m.push(.5,.5),x++;let R=x;for(let A=0;A<=r;A++){let I=A/r*l+a,D=Math.cos(I),B=Math.sin(I);_.x=C*B,_.y=d*P,_.z=C*D,u.push(_.x,_.y,_.z),f.push(0,P,0),w.x=D*.5+.5,w.y=B*.5*P+.5,m.push(w.x,w.y),x++}for(let A=0;A<r;A++){let z=E+A,I=R+A;v===!0?h.push(I,I+1,z):h.push(I+1,I,z),M+=3}c.addGroup(g,M,v===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Na=class i extends li{constructor(t=1,e=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},kc=class i extends We{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let s=[],o=[];a(r),c(n),h(),this.setAttribute("position",new ue(s,3)),this.setAttribute("normal",new ue(s.slice(),3)),this.setAttribute("uv",new ue(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let b=new q,v=new q,E=new q;for(let w=0;w<e.length;w+=3)m(e[w+0],b),m(e[w+1],v),m(e[w+2],E),l(b,v,E,y)}function l(y,b,v,E){let w=E+1,_=[];for(let M=0;M<=w;M++){_[M]=[];let C=y.clone().lerp(v,M/w),P=b.clone().lerp(v,M/w),R=w-M;for(let A=0;A<=R;A++)A===0&&M===w?_[M][A]=C:_[M][A]=C.clone().lerp(P,A/R)}for(let M=0;M<w;M++)for(let C=0;C<2*(w-M)-1;C++){let P=Math.floor(C/2);C%2===0?(f(_[M][P+1]),f(_[M+1][P]),f(_[M][P])):(f(_[M][P+1]),f(_[M+1][P+1]),f(_[M+1][P]))}}function c(y){let b=new q;for(let v=0;v<s.length;v+=3)b.x=s[v+0],b.y=s[v+1],b.z=s[v+2],b.normalize().multiplyScalar(y),s[v+0]=b.x,s[v+1]=b.y,s[v+2]=b.z}function h(){let y=new q;for(let b=0;b<s.length;b+=3){y.x=s[b+0],y.y=s[b+1],y.z=s[b+2];let v=d(y)/2/Math.PI+.5,E=g(y)/Math.PI+.5;o.push(v,1-E)}x(),u()}function u(){for(let y=0;y<o.length;y+=6){let b=o[y+0],v=o[y+2],E=o[y+4],w=Math.max(b,v,E),_=Math.min(b,v,E);w>.9&&_<.1&&(b<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function m(y,b){let v=y*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function x(){let y=new q,b=new q,v=new q,E=new q,w=new se,_=new se,M=new se;for(let C=0,P=0;C<s.length;C+=9,P+=6){y.set(s[C+0],s[C+1],s[C+2]),b.set(s[C+3],s[C+4],s[C+5]),v.set(s[C+6],s[C+7],s[C+8]),w.set(o[P+0],o[P+1]),_.set(o[P+2],o[P+3]),M.set(o[P+4],o[P+5]),E.copy(y).add(b).add(v).divideScalar(3);let R=d(E);p(w,P+0,y,R),p(_,P+2,b,R),p(M,P+4,v,R)}}function p(y,b,v,E){E<0&&y.x===1&&(o[b]=y.x-1),v.x===0&&v.z===0&&(o[b]=E/2/Math.PI+.5)}function d(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};function ev(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=V0(i,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=ov(i,t,s,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let f=e;f<r;f+=e){let m=i[f],x=i[f+1];m<a&&(a=m),x<l&&(l=x),m>h&&(h=m),x>u&&(u=x)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ua(s,o,e,a,l,c,0),o}function V0(i,t,e,n,r){let s;if(r===xv(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=$p(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=$p(o/n|0,i[o],i[o+1],s);return s&&Ro(s,s.next)&&(za(s),s=s.next),s}function Ns(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ro(e,e.next)||gn(e.prev,e,e.next)===0)){if(za(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ua(i,t,e,n,r,s,o){if(!i)return;!o&&s&&uv(i,n,r,s);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?iv(i,n,r,s):nv(i)){t.push(l.i,i.i,c.i),za(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=rv(Ns(i),t),Ua(i,t,e,n,r,s,2)):o===2&&sv(i,t,e,n,r,s):Ua(Ns(i),t,e,n,r,s,1);break}}}function nv(i){let t=i.prev,e=i,n=i.next;if(gn(t,e,n)>=0)return!1;let r=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(r,s,o),u=Math.min(a,l,c),f=Math.max(r,s,o),m=Math.max(a,l,c),x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=f&&x.y>=u&&x.y<=m&&ya(r,a,s,l,o,c,x.x,x.y)&&gn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function iv(i,t,e,n){let r=i.prev,s=i,o=i.next;if(gn(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,u=s.y,f=o.y,m=Math.min(a,l,c),x=Math.min(h,u,f),p=Math.max(a,l,c),d=Math.max(h,u,f),g=pf(m,x,t,e,n),y=pf(p,d,t,e,n),b=i.prevZ,v=i.nextZ;for(;b&&b.z>=g&&v&&v.z<=y;){if(b.x>=m&&b.x<=p&&b.y>=x&&b.y<=d&&b!==r&&b!==o&&ya(a,h,l,u,c,f,b.x,b.y)&&gn(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=m&&v.x<=p&&v.y>=x&&v.y<=d&&v!==r&&v!==o&&ya(a,h,l,u,c,f,v.x,v.y)&&gn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=g;){if(b.x>=m&&b.x<=p&&b.y>=x&&b.y<=d&&b!==r&&b!==o&&ya(a,h,l,u,c,f,b.x,b.y)&&gn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=y;){if(v.x>=m&&v.x<=p&&v.y>=x&&v.y<=d&&v!==r&&v!==o&&ya(a,h,l,u,c,f,v.x,v.y)&&gn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function rv(i,t){let e=i;do{let n=e.prev,r=e.next.next;!Ro(n,r)&&q0(n,e,e.next,r)&&Fa(n,r)&&Fa(r,n)&&(t.push(n.i,e.i,r.i),za(e),za(e.next),e=i=r),e=e.next}while(e!==i);return Ns(e)}function sv(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&pv(o,a)){let l=X0(o,a);o=Ns(o,o.next),l=Ns(l,l.next),Ua(o,t,e,n,r,s,0),Ua(l,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function ov(i,t,e,n){let r=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*n,l=s<o-1?t[s+1]*n:i.length,c=V0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(dv(c))}r.sort(av);for(let s=0;s<r.length;s++)e=lv(r[s],e);return e}function av(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function lv(i,t){let e=cv(i,t);if(!e)return t;let n=X0(e,i);return Ns(n,n.next),Ns(e,e.next)}function cv(i,t){let e=t,n=i.x,r=i.y,s=-1/0,o;if(Ro(i,e))return e;do{if(Ro(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>s&&(s=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&W0(r<c?n:s,r,l,c,r<c?s:n,r,e.x,e.y)){let u=Math.abs(r-e.y)/(n-e.x);Fa(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&hv(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function hv(i,t){return gn(i.prev,i,t.prev)<0&&gn(t.next,i,i.next)<0}function uv(i,t,e,n){let r=i;do r.z===0&&(r.z=pf(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,fv(r)}function fv(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function pf(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function dv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function W0(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function ya(i,t,e,n,r,s,o,a){return!(i===o&&t===a)&&W0(i,t,e,n,r,s,o,a)}function pv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!mv(i,t)&&(Fa(i,t)&&Fa(t,i)&&gv(i,t)&&(gn(i.prev,i,t.prev)||gn(i,t.prev,t))||Ro(i,t)&&gn(i.prev,i,i.next)>0&&gn(t.prev,t,t.next)>0)}function gn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ro(i,t){return i.x===t.x&&i.y===t.y}function q0(i,t,e,n){let r=xc(gn(i,t,e)),s=xc(gn(i,t,n)),o=xc(gn(e,n,i)),a=xc(gn(e,n,t));return!!(r!==s&&o!==a||r===0&&gc(i,e,t)||s===0&&gc(i,n,t)||o===0&&gc(e,i,n)||a===0&&gc(e,t,n))}function gc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function xc(i){return i>0?1:i<0?-1:0}function mv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&q0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Fa(i,t){return gn(i.prev,i,i.next)<0?gn(i,t,i.next)>=0&&gn(i,i.prev,t)>=0:gn(i,t,i.prev)<0||gn(i,i.next,t)<0}function gv(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function X0(i,t){let e=mf(i.i,i.x,i.y),n=mf(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function $p(i,t,e,n){let r=mf(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function za(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mf(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xv(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var gf=class{static triangulate(t,e,n=2){return ev(t,e,n)}},Oa=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];Zp(t),Kp(n,t);let o=t.length;e.forEach(Zp);for(let l=0;l<e.length;l++)r.push(o),o+=e[l].length,Kp(n,e[l]);let a=gf.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Zp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Kp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Pr=class i extends kc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ka=class i extends We{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,u=t/a,f=e/l,m=[],x=[],p=[],d=[];for(let g=0;g<h;g++){let y=g*f-o;for(let b=0;b<c;b++){let v=b*u-s;x.push(v,-y,0),p.push(0,0,1),d.push(b/a),d.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let b=y+c*g,v=y+c*(g+1),E=y+1+c*(g+1),w=y+1+c*g;m.push(b,v,w),m.push(v,E,w)}this.setIndex(m),this.setAttribute("position",new ue(x,3)),this.setAttribute("normal",new ue(p,3)),this.setAttribute("uv",new ue(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Co=class i extends We{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],h=[],u=[],f=new q,m=new q,x=new q;for(let p=0;p<=n;p++){let d=o+p/n*a;for(let g=0;g<=r;g++){let y=g/r*s;m.x=(t+e*Math.cos(d))*Math.cos(y),m.y=(t+e*Math.cos(d))*Math.sin(y),m.z=e*Math.sin(d),c.push(m.x,m.y,m.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),x.subVectors(m,f).normalize(),h.push(x.x,x.y,x.z),u.push(g/r),u.push(p/n)}}for(let p=1;p<=n;p++)for(let d=1;d<=r;d++){let g=(r+1)*p+d-1,y=(r+1)*(p-1)+d-1,b=(r+1)*(p-1)+d,v=(r+1)*p+d;l.push(g,y,v),l.push(y,b,v)}this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(Jp(r))r.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(Jp(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function $n(i){let t={};for(let e=0;e<i.length;e++){let n=Os(i[e]);for(let r in n)t[r]=n[r]}return t}function Jp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vv(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}var ks={clone:Os,merge:$n},yv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_v=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends sr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yv,this.fragmentShader=_v,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=vv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new Pt().setHex(r.value);break;case"v2":this.uniforms[n].value=new se().fromArray(r.value);break;case"v3":this.uniforms[n].value=new q().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(r.value);break;case"m3":this.uniforms[n].value=new de().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ae().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Bc=class extends be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Li=class extends sr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qa,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ss=class extends sr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qa,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=th,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},os=class extends sr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=A0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hc=class extends sr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function vc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var as=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gc=class extends as{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uf,endingEnd:uf}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case ff:s=t,a=2*e-n;break;case df:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ff:o=t,l=2*n-e;break;case df:o=1,l=n+r[1]-r[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,x=(n-e)/(r-e),p=x*x,d=p*x,g=-f*d+2*f*p-f*x,y=(1+f)*d+(-1.5-2*f)*p+(-.5+f)*x+1,b=(-1-m)*d+(1.5+m)*p+.5*x,v=m*d-m*p;for(let E=0;E!==a;++E)s[E]=g*o[h+E]+y*o[c+E]+b*o[l+E]+v*o[u+E];return s}},Vc=class extends as{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(r-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},Wc=class extends as{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},qc=class extends as{interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(n-e)/(r-e),p=1-x;for(let d=0;d!==a;++d)s[d]=o[c+d]*p+o[l+d]*x;return s}let f=a*2,m=t-1;for(let x=0;x!==a;++x){let p=o[c+x],d=o[l+x],g=m*f+x*2,y=u[g],b=u[g+1],v=t*f+x*2,E=h[v],w=h[v+1],_=Mv(n,e,y,E,r);s[x]=Y0(_,p,b,w,d)}return s}};function Y0(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function bv(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function Mv(i,t,e,n,r){let s=(i-t)/(r-t);for(let o=0;o<8;o++){let a=Y0(s,t,e,n,r)-i;if(Math.abs(a)<1e-10)break;let l=bv(s,t,e,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var bi=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fo(e,this.TimeBufferType),this.values=fo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fo(t.times,Array),values:fo(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),vc(t.settings)&&(n.settings={inTangents:fo(t.settings.inTangents,Array),outTangents:fo(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new qc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ba:e=this.InterpolantFactoryMethodDiscrete;break;case Ic:e=this.InterpolantFactoryMethodLinear;break;case bc:e=this.InterpolantFactoryMethodSmooth;break;case hf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return he("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ba;case this.InterpolantFactoryMethodLinear:return Ic;case this.InterpolantFactoryMethodSmooth:return bc;case this.InterpolantFactoryMethodBezier:return hf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;vc(this.settings)&&(jp(this.settings.inTangents,t),jp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;vc(this.settings)&&(Qp(this.settings.inTangents,t),Qp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(xe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(xe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){xe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){xe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&Cx(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){xe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===bc,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(r)l=!0;else{let u=a*n,f=u-n,m=u+n;for(let x=0;x!==n;++x){let p=e[u+x];if(p!==e[f+x]||p!==e[m+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let m=0;m!==n;++m)e[f+m]=e[u+m]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,vc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function jp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Qp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}bi.prototype.ValueTypeName="";bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=Ic;var ls=class extends bi{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=ba;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends bi{constructor(t,e,n,r){super(t,e,n,r)}};Xc.prototype.ValueTypeName="color";var Yc=class extends bi{constructor(t,e,n,r){super(t,e,n,r)}};Yc.prototype.ValueTypeName="number";var $c=class extends as{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(r-e),c=t*a;for(let h=c+a;c!==h;c+=4)En.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ba=class extends bi{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new $c(this.times,this.values,this.getValueSize(),t)}};Ba.prototype.ValueTypeName="quaternion";Ba.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends bi{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=ba;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends bi{constructor(t,e,n,r){super(t,e,n,r)}};Zc.prototype.ValueTypeName="vector";var Kc=class{constructor(t,e,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let m=c[u],x=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$0=new Kc,Jc=class{constructor(t){this.manager=t!==void 0?t:$0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Jc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ha=class extends tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ga=class extends Ha{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},lf=new ae,t0=new q,e0=new q,jc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new or,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;t0.setFromMatrixPosition(t.matrixWorld),e.position.copy(t0),e0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(e0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){lf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(lf,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===vo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(lf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},yc=new q,_c=new En,nr=new q,Va=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(yc,_c,nr),nr.x===1&&nr.y===1&&nr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yc,_c,nr.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(yc,_c,nr),nr.x===1&&nr.y===1&&nr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yc,_c,nr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ts=new q,n0=new se,i0=new se,qn=class extends Va{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Dc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Dc*2*Math.atan(Math.tan(zu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,n0,i0),e.subVectors(i0,n0)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zu*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Yi=class extends Va{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xf=class extends jc{constructor(){super(new Yi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wa=class extends Ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new xf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var un=class extends We{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var po=-90,mo=1,Po=class extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new qn(po,mo,t,e);r.layers=this.layers,this.add(r);let s=new qn(po,mo,t,e);s.layers=this.layers,this.add(s);let o=new qn(po,mo,t,e);o.layers=this.layers,this.add(o);let a=new qn(po,mo,t,e);a.layers=this.layers,this.add(a);let l=new qn(po,mo,t,e);l.layers=this.layers,this.add(l);let c=new qn(po,mo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ii)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let p=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=p,t.setRenderTarget(n,5,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,m),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Qc=class extends qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},qa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=wv.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function wv(){this._document.hidden===!1&&this.reset()}var Gf="\\[\\]\\.:\\/",Sv=new RegExp("["+Gf+"]","g"),Vf="[^"+Gf+"]",Ev="[^"+Gf.replace("\\.","")+"]",Tv=/((?:WC+[\/:])*)/.source.replace("WC",Vf),Av=/(WCOD+)?/.source.replace("WCOD",Ev),Rv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vf),Cv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vf),Pv=new RegExp("^"+Tv+Av+Rv+Cv+"$"),Iv=["material","materials","bones","map"],vf=class{constructor(t,e,n){let r=n||ln.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ln=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sv,"")}static parseTrackName(t){let e=Pv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Iv.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){he("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;xe("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ln.Composite=vf;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bw=new Float32Array(1);var Mi=class extends Uc{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var yf=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};function Wf(i,t,e,n){let r=Dv(n);switch(e){case Ff:return i*t;case cr:return i*t/r.components*r.byteLength;case ah:return i*t/r.components*r.byteLength;case Ni:return i*t*2/r.components*r.byteLength;case lh:return i*t*2/r.components*r.byteLength;case zf:return i*t*3/r.components*r.byteLength;case Hn:return i*t*4/r.components*r.byteLength;case ch:return i*t*4/r.components*r.byteLength;case Ya:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Za:case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uh:case dh:return Math.max(i,16)*Math.max(t,8)/4;case hh:case fh:return Math.max(i,8)*Math.max(t,8)/2;case ph:case mh:case xh:case vh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gh:case Ja:case yh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _h:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Mh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Eh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Th:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ah:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Rh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ch:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ph:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ih:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Dh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Lh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Nh:case Uh:case Fh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zh:case Oh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ja:case kh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dv(i){switch(i){case Bn:case Df:return{byteLength:1,components:1};case Lo:case Lf:case en:return{byteLength:2,components:1};case sh:case oh:return{byteLength:2,components:4};case wi:case rh:case ii:return{byteLength:4,components:1};case Nf:case Uf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function gm(){let i=null,t=!1,e=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),e(s,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Fv(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((m,x)=>m.start-x.start);let f=0;for(let m=1;m<u.length;m++){let x=u[f],p=u[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,u[f]=p)}u.length=f+1;for(let m=0,x=u.length;m<x;m++){let p=u[m];i.bufferSubData(c,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var zv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ov=`#ifdef USE_ALPHAHASH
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
#endif`,kv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vv=`#ifdef USE_AOMAP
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
#endif`,Wv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qv=`#ifdef USE_BATCHING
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
#endif`,Xv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$v=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kv=`#ifdef USE_IRIDESCENCE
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
#endif`,Jv=`#ifdef USE_BUMPMAP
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
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,e2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,i2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,r2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,s2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,o2=`#define PI 3.141592653589793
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
} // validated`,a2=`vec3 transformedNormal = objectNormal;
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
#endif`,l2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,c2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f2="gl_FragColor = linearToOutputTexel( gl_FragColor );",d2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p2=`#ifdef USE_ENVMAP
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
#endif`,m2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,g2=`#ifdef USE_ENVMAP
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
#endif`,x2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v2=`#ifdef USE_ENVMAP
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
#endif`,y2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,b2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w2=`#ifdef USE_GRADIENTMAP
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
}`,S2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,R2=`#ifdef USE_ENVMAP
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
#endif`,C2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L2=`PhysicalMaterial material;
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
#endif`,N2=`uniform sampler2D dfgLUT;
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
}`,U2=`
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
#endif`,F2=`#if defined( RE_IndirectDiffuse )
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
#endif`,z2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,k2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X2=`#if defined( USE_POINTS_UV )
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
#endif`,Y2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K2=`#if defined( USE_MORPHCOLORS )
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
#endif`,J2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j2=`#ifdef USE_MORPHTARGETS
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
#endif`,Q2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ty=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ey=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ry=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sy=`#ifdef USE_NORMALMAP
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
#endif`,oy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ay=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ly=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,py=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,my=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_y=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,by=`float getShadowMask() {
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
}`,My=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wy=`#ifdef USE_SKINNING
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
#endif`,Sy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ey=`#ifdef USE_SKINNING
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
#endif`,Ty=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ay=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ry=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Py=`#ifdef USE_TRANSMISSION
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
#endif`,Iy=`#ifdef USE_TRANSMISSION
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
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zy=`uniform sampler2D t2D;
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
}`,Oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ky=`uniform float backgroundBlurriness;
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
}`,By=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`#include <common>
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
}`,Vy=`#if DEPTH_PACKING == 3200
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
}`,Wy=`#define DISTANCE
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
}`,qy=`#define DISTANCE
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
}`,Xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$y=`uniform float scale;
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
}`,Zy=`uniform vec3 diffuse;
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
}`,Ky=`#include <common>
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
}`,Jy=`uniform vec3 diffuse;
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
}`,jy=`#define LAMBERT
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
}`,Qy=`#define LAMBERT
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
}`,t_=`#define MATCAP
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
}`,e_=`#define MATCAP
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
}`,n_=`#define NORMAL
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
}`,i_=`#define NORMAL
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
}`,r_=`#define PHONG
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
}`,s_=`#define PHONG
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
}`,o_=`#define STANDARD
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
}`,a_=`#define STANDARD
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
}`,l_=`#define TOON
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
}`,c_=`#define TOON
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
}`,h_=`uniform float size;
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
}`,u_=`uniform vec3 diffuse;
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
}`,f_=`#include <common>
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
}`,d_=`uniform vec3 color;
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
}`,p_=`uniform float rotation;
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
}`,m_=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:zv,alphahash_pars_fragment:Ov,alphamap_fragment:kv,alphamap_pars_fragment:Bv,alphatest_fragment:Hv,alphatest_pars_fragment:Gv,aomap_fragment:Vv,aomap_pars_fragment:Wv,batching_pars_vertex:qv,batching_vertex:Xv,begin_vertex:Yv,beginnormal_vertex:$v,bsdfs:Zv,iridescence_fragment:Kv,bumpmap_pars_fragment:Jv,clipping_planes_fragment:jv,clipping_planes_pars_fragment:Qv,clipping_planes_pars_vertex:t2,clipping_planes_vertex:e2,color_fragment:n2,color_pars_fragment:i2,color_pars_vertex:r2,color_vertex:s2,common:o2,defaultnormal_vertex:a2,displacementmap_pars_vertex:l2,displacementmap_vertex:c2,emissivemap_fragment:h2,emissivemap_pars_fragment:u2,colorspace_fragment:f2,colorspace_pars_fragment:d2,envmap_fragment:p2,envmap_common_pars_fragment:m2,envmap_pars_fragment:g2,envmap_pars_vertex:x2,envmap_physical_pars_fragment:R2,envmap_vertex:v2,fog_vertex:y2,fog_pars_vertex:_2,fog_fragment:b2,fog_pars_fragment:M2,gradientmap_pars_fragment:w2,lightmap_pars_fragment:S2,lights_lambert_fragment:E2,lights_lambert_pars_fragment:T2,lights_pars_begin:A2,lights_toon_fragment:C2,lights_toon_pars_fragment:P2,lights_phong_fragment:I2,lights_phong_pars_fragment:D2,lights_physical_fragment:L2,lights_physical_pars_fragment:N2,lights_fragment_begin:U2,lights_fragment_maps:F2,lights_fragment_end:z2,lightprobes_pars_fragment:O2,logdepthbuf_fragment:k2,logdepthbuf_pars_fragment:B2,logdepthbuf_pars_vertex:H2,logdepthbuf_vertex:G2,map_fragment:V2,map_pars_fragment:W2,map_particle_fragment:q2,map_particle_pars_fragment:X2,metalnessmap_fragment:Y2,metalnessmap_pars_fragment:$2,morphinstance_vertex:Z2,morphcolor_vertex:K2,morphnormal_vertex:J2,morphtarget_pars_vertex:j2,morphtarget_vertex:Q2,normal_fragment_begin:ty,normal_fragment_maps:ey,normal_pars_fragment:ny,normal_pars_vertex:iy,normal_vertex:ry,normalmap_pars_fragment:sy,clearcoat_normal_fragment_begin:oy,clearcoat_normal_fragment_maps:ay,clearcoat_pars_fragment:ly,iridescence_pars_fragment:cy,opaque_fragment:hy,packing:uy,premultiplied_alpha_fragment:fy,project_vertex:dy,dithering_fragment:py,dithering_pars_fragment:my,roughnessmap_fragment:gy,roughnessmap_pars_fragment:xy,shadowmap_pars_fragment:vy,shadowmap_pars_vertex:yy,shadowmap_vertex:_y,shadowmask_pars_fragment:by,skinbase_vertex:My,skinning_pars_vertex:wy,skinning_vertex:Sy,skinnormal_vertex:Ey,specularmap_fragment:Ty,specularmap_pars_fragment:Ay,tonemapping_fragment:Ry,tonemapping_pars_fragment:Cy,transmission_fragment:Py,transmission_pars_fragment:Iy,uv_pars_fragment:Dy,uv_pars_vertex:Ly,uv_vertex:Ny,worldpos_vertex:Uy,background_vert:Fy,background_frag:zy,backgroundCube_vert:Oy,backgroundCube_frag:ky,cube_vert:By,cube_frag:Hy,depth_vert:Gy,depth_frag:Vy,distance_vert:Wy,distance_frag:qy,equirect_vert:Xy,equirect_frag:Yy,linedashed_vert:$y,linedashed_frag:Zy,meshbasic_vert:Ky,meshbasic_frag:Jy,meshlambert_vert:jy,meshlambert_frag:Qy,meshmatcap_vert:t_,meshmatcap_frag:e_,meshnormal_vert:n_,meshnormal_frag:i_,meshphong_vert:r_,meshphong_frag:s_,meshphysical_vert:o_,meshphysical_frag:a_,meshtoon_vert:l_,meshtoon_frag:c_,points_vert:h_,points_frag:u_,shadow_vert:f_,shadow_frag:d_,sprite_vert:p_,sprite_frag:m_},Zt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},ur={basic:{uniforms:$n([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:$n([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:$n([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:$n([Zt.common,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.roughnessmap,Zt.metalnessmap,Zt.fog,Zt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:$n([Zt.common,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.gradientmap,Zt.fog,Zt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:$n([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:$n([Zt.points,Zt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:$n([Zt.common,Zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:$n([Zt.common,Zt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:$n([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:$n([Zt.sprite,Zt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distance:{uniforms:$n([Zt.common,Zt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distance_vert,fragmentShader:Ae.distance_frag},shadow:{uniforms:$n([Zt.lights,Zt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};ur.physical={uniforms:$n([ur.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var Hh={r:0,b:0,g:0},g_=new ae,xm=new de;xm.set(-1,0,0,0,1,0,0,0,1);function x_(i,t,e,n,r,s){let o=new Pt(0),a=r===!0?0:1,l,c,h=null,u=0,f=null;function m(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let v=y.backgroundBlurriness>0;b=t.get(b,v)}return b}function x(y){let b=!1,v=m(y);v===null?d(o,a):v&&v.isColor&&(d(v,1),b=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,b){let v=m(b);v&&v.isCubeTexture?(c===void 0&&(c=new Ee(new _i(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:Os(ur.backgroundCube.uniforms),vertexShader:ur.backgroundCube.vertexShader,fragmentShader:ur.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(g_.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xm),c.material.toneMapped=De.getTransfer(v.colorSpace)!==Ve,(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ee(new ka(2,2),new be({name:"BackgroundMaterial",uniforms:Os(ur.background.uniforms),vertexShader:ur.background.vertexShader,fragmentShader:ur.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=De.getTransfer(v.colorSpace)!==Ve,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function d(y,b){y.getRGB(Hh,Hf(i)),e.buffers.color.setClear(Hh.r,Hh.g,Hh.b,b,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),a=b,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,d(o,a)},render:x,addToRenderList:p,dispose:g}}function v_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(R,A,z,I,D){let B=!1,O=u(R,I,z,A);s!==O&&(s=O,c(s.object)),B=m(R,I,z,D),B&&x(R,I,z,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(R,A,z,I),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function u(R,A,z,I){let D=I.wireframe===!0,B=n[A.id];B===void 0&&(B={},n[A.id]=B);let O=R.isInstancedMesh===!0?R.id:0,st=B[O];st===void 0&&(st={},B[O]=st);let L=st[z.id];L===void 0&&(L={},st[z.id]=L);let F=L[D];return F===void 0&&(F=f(l()),L[D]=F),F}function f(R){let A=[],z=[],I=[];for(let D=0;D<e;D++)A[D]=0,z[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:z,attributeDivisors:I,object:R,attributes:{},index:null}}function m(R,A,z,I){let D=s.attributes,B=A.attributes,O=0,st=z.getAttributes();for(let L in st)if(st[L].location>=0){let G=D[L],it=B[L];if(it===void 0&&(L==="instanceMatrix"&&R.instanceMatrix&&(it=R.instanceMatrix),L==="instanceColor"&&R.instanceColor&&(it=R.instanceColor)),G===void 0||G.attribute!==it||it&&G.data!==it.data)return!0;O++}return s.attributesNum!==O||s.index!==I}function x(R,A,z,I){let D={},B=A.attributes,O=0,st=z.getAttributes();for(let L in st)if(st[L].location>=0){let G=B[L];G===void 0&&(L==="instanceMatrix"&&R.instanceMatrix&&(G=R.instanceMatrix),L==="instanceColor"&&R.instanceColor&&(G=R.instanceColor));let it={};it.attribute=G,G&&G.data&&(it.data=G.data),D[L]=it,O++}s.attributes=D,s.attributesNum=O,s.index=I}function p(){let R=s.newAttributes;for(let A=0,z=R.length;A<z;A++)R[A]=0}function d(R){g(R,0)}function g(R,A){let z=s.newAttributes,I=s.enabledAttributes,D=s.attributeDivisors;z[R]=1,I[R]===0&&(i.enableVertexAttribArray(R),I[R]=1),D[R]!==A&&(i.vertexAttribDivisor(R,A),D[R]=A)}function y(){let R=s.newAttributes,A=s.enabledAttributes;for(let z=0,I=A.length;z<I;z++)A[z]!==R[z]&&(i.disableVertexAttribArray(z),A[z]=0)}function b(R,A,z,I,D,B,O){O===!0?i.vertexAttribIPointer(R,A,z,D,B):i.vertexAttribPointer(R,A,z,I,D,B)}function v(R,A,z,I){p();let D=I.attributes,B=z.getAttributes(),O=A.defaultAttributeValues;for(let st in B){let L=B[st];if(L.location>=0){let F=D[st];if(F===void 0&&(st==="instanceMatrix"&&R.instanceMatrix&&(F=R.instanceMatrix),st==="instanceColor"&&R.instanceColor&&(F=R.instanceColor)),F!==void 0){let G=F.normalized,it=F.itemSize,lt=t.get(F);if(lt===void 0)continue;let K=lt.buffer,vt=lt.type,V=lt.bytesPerElement,ut=vt===i.INT||vt===i.UNSIGNED_INT||F.gpuType===rh;if(F.isInterleavedBufferAttribute){let ht=F.data,Mt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,$t=F.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let Rt=0;Rt<L.locationSize;Rt++)g(L.location+Rt,ht.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Rt=0;Rt<L.locationSize;Rt++)d(L.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Rt=0;Rt<L.locationSize;Rt++)b(L.location+Rt,it/L.locationSize,vt,G,Mt*V,($t+it/L.locationSize*Rt)*V,ut)}else{if(F.isInstancedBufferAttribute){for(let ht=0;ht<L.locationSize;ht++)g(L.location+ht,F.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ht=0;ht<L.locationSize;ht++)d(L.location+ht);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ht=0;ht<L.locationSize;ht++)b(L.location+ht,it/L.locationSize,vt,G,it*V,it/L.locationSize*ht*V,ut)}}else if(O!==void 0){let G=O[st];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(L.location,G);break;case 3:i.vertexAttrib3fv(L.location,G);break;case 4:i.vertexAttrib4fv(L.location,G);break;default:i.vertexAttrib1fv(L.location,G)}}}}y()}function E(){C();for(let R in n){let A=n[R];for(let z in A){let I=A[z];for(let D in I){let B=I[D];for(let O in B)h(B[O].object),delete B[O];delete I[D]}}delete n[R]}}function w(R){if(n[R.id]===void 0)return;let A=n[R.id];for(let z in A){let I=A[z];for(let D in I){let B=I[D];for(let O in B)h(B[O].object),delete B[O];delete I[D]}}delete n[R.id]}function _(R){for(let A in n){let z=n[A];for(let I in z){let D=z[I];if(D[R.id]===void 0)continue;let B=D[R.id];for(let O in B)h(B[O].object),delete B[O];delete D[R.id]}}}function M(R){for(let A in n){let z=n[A],I=R.isInstancedMesh===!0?R.id:0,D=z[I];if(D!==void 0){for(let B in D){let O=D[B];for(let st in O)h(O[st].object),delete O[st];delete D[B]}delete z[I],Object.keys(z).length===0&&delete n[A]}}}function C(){P(),o=!0,s!==r&&(s=r,c(s.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:p,enableAttribute:d,disableUnusedAttributes:y}}function y_(i,t,e){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let m=0;m<h;m++)f+=c[m];e.update(f,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function __(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==Hn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let M=_===en&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Bn&&_!==ii&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(he("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&he("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:x,maxTextureSize:p,maxCubemapSize:d,maxAttributes:g,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,maxSamples:E,samples:w}}function b_(i){let t=this,e=null,n=0,r=!1,s=!1,o=new Wi,a=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||n!==0||r;return r=f,n=u.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,m){let x=u.clippingPlanes,p=u.clipIntersection,d=u.clipShadows,g=i.get(u);if(!r||x===null||x.length===0||s&&!d)s?h(null):c();else{let y=s?0:n,b=y*4,v=g.clippingState||null;l.value=v,v=h(x,f,b,m);for(let E=0;E!==b;++E)v[E]=e[E];g.clippingState=v,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,m,x){let p=u!==null?u.length:0,d=null;if(p!==0){if(d=l.value,x!==!0||d===null){let g=m+p*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(d===null||d.length<g)&&(d=new Float32Array(g));for(let b=0,v=m;b!==p;++b,v+=4)o.copy(u[b]).applyMatrix4(y,a),o.normal.toArray(d,v),d[v+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,d}}var rl=class extends on{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Ia(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _i(5,5,5),s=new be({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:Ir});s.uniforms.tEquirect.value=e;let o=new Ee(r,s),a=e.minFilter;return e.minFilter===ni&&(e.minFilter=Be),new Po(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},Z0=256,M_=3,w_=20,vm=256,ym=16,S_=3,E_=new q,T_=new Pt,Vh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Po(1,10,null),this._boxMesh=new Ee(new _i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:a=E_}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,m=l.autoClearDepth,x=l.autoClearStencil,p=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,p===null&&(t.background=l.getClearColor(T_));let d=new Po(n,r,h);return d.position.copy(a),d.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=m,l.autoClearStencil=x,t.background=p,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=j0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=J0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Z0,k0(t))}_fromTexture(t,e){t.mapping===Fs||t.mapping===Do?this._setSize(t.image.length===0?Z0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=K0(t,!1,!1),n=Math.log2(t)-M_;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=K0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Fs||t.mapping===Do?(this._cubemapMaterial===null&&(this._cubemapMaterial=j0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=J0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=A_(),this._integrationMaterial=R_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/ym);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-S_)s.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(vm*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=C_());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,n),r.envMap.value=t.texture,this._renderCube(s,0,n)}};function K0(i,t,e){return new rl(i,{minFilter:ni,generateMipmaps:t,type:en,colorSpace:Ma,depthBuffer:e})}function ol(i,t,e){return new be({name:i,uniforms:t,vertexShader:Ae.cube_vert,fragmentShader:e,side:Rn,blending:Ir,depthTest:!1,depthWrite:!1})}function A_(){return ol("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vm}u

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
	`)}function R_(){return ol("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ym}},`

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
	`)}function C_(){return ol("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w_}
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
	`)}function J0(){return ol("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function j0(){return ol("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function P_(i){let t=new WeakMap,e=new WeakMap,n=null;function r(f,m=!1){return f==null?null:m?o(f):s(f)}function s(f){if(f&&f.isTexture){let m=f.mapping;if(m===eh||m===nh)if(t.has(f)){let x=t.get(f).texture;return a(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let p=new rl(x.height);return p.fromEquirectangularTexture(i,f),t.set(f,p),f.addEventListener("dispose",c),a(p.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,x=m===eh||m===nh,p=m===Fs||m===Do;if(x||p){let d=e.get(f),g=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Vh(i)),d=x?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{let y=f.image;return x&&y&&y.height>0||p&&y&&l(y)?(n===null&&(n=new Vh(i)),d=x?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",h),d.texture):null}}}return f}function a(f,m){return m===eh?f.mapping=Fs:m===nh&&(f.mapping=Do),f}function l(f){let m=0,x=6;for(let p=0;p<x;p++)f[p]!==void 0&&m++;return m===x}function c(f){let m=f.target;m.removeEventListener("dispose",c);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function h(f){let m=f.target;m.removeEventListener("dispose",h);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:u}}function I_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&_a("WebGLRenderer: "+n+" extension not supported."),r}}}function D_(i,t,e,n){let r={},s=new WeakMap,o=new FinalizationRegistry(x=>delete r[x]);function a(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let d in x.attributes)t.remove(x.attributes[d]);x.removeEventListener("dispose",a),delete r[x.id],o.unregister(x);let p=s.get(x);p&&(t.remove(p),s.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,p){return r[p.id]!==void 0||(p.addEventListener("dispose",a),r[p.id]=new WeakRef(p),o.register(p,p.id,p),e.memory.geometries++),p}function h(x){let p=x.attributes;for(let d in p)t.update(p[d],i.ARRAY_BUFFER)}function u(x){let p=x.index,d=x.attributes.position,g=0;if(d===void 0)return;let y=p!==null?p.array.length:d.array.length/3-1,b=d.count>=65535?Pa:Ca,v=new b(Math.ceil(y/3)*6,1),E=v.array;if(p!==null){let _=p.array;g=p.version;for(let M=0,C=0;M<y;M+=3){let P=_[M+0],R=_[M+1],A=_[M+2];E[C++]=P,E[C++]=R,E[C++]=R,E[C++]=A,E[C++]=A,E[C++]=P}}else{g=d.version;for(let _=0,M=0;_<y;_+=3){let C=_+0,P=_+1,R=_+2;E[M++]=C,E[M++]=P,E[M++]=P,E[M++]=R,E[M++]=R,E[M++]=C}}v.version=g;let w=s.get(x);w&&t.remove(w),s.set(x,v)}function f(x){let p=s.get(x);if(p){let d=x.index;d!==null&&p.version<d.version&&u(x)}else u(x);return s.get(x)}function m(){for(let x in r){let p=r[x].deref();p!==void 0&&l(p)}}return{get:c,update:h,getWireframeAttribute:f,dispose:m}}function L_(i,t,e){let n;function r(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,s,u*o),e.update(f,n,1)}function c(u,f,m){m!==0&&(i.drawElementsInstanced(n,f,s,u*o,m),e.update(f,n,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,m);let p=0;for(let d=0;d<m;d++)p+=f[d];e.update(p,n,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function N_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:xe("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function U_(i,t,e){let n=new WeakMap,r=new Ne;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let C=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;m===!0&&(b=1),x===!0&&(b=2),p===!0&&(b=3);let v=a.attributes.position.count*b,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*E*4*u),_=new Ta(w,v,E,u);_.type=ii,_.needsUpdate=!0;let M=b*4;for(let P=0;P<u;P++){let R=d[P],A=g[P],z=y[P],I=v*E*4*P;for(let D=0;D<R.count;D++){let B=D*M;m===!0&&(r.fromBufferAttribute(R,D),w[I+B+0]=r.x,w[I+B+1]=r.y,w[I+B+2]=r.z,w[I+B+3]=0),x===!0&&(r.fromBufferAttribute(A,D),w[I+B+4]=r.x,w[I+B+5]=r.y,w[I+B+6]=r.z,w[I+B+7]=0),p===!0&&(r.fromBufferAttribute(z,D),w[I+B+8]=r.x,w[I+B+9]=r.y,w[I+B+10]=r.z,w[I+B+11]=z.itemSize===4?r.w:1)}}f={count:u,texture:_,size:new se(v,E)},n.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let p=0;p<c.length;p++)m+=c[p];let x=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function F_(i,t,e,n,r){let s=new WeakMap;function o(c){let h=r.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==h&&(m.update(),s.set(m,h))}return f}function a(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var z_={[Sf]:"LINEAR_TONE_MAPPING",[Ef]:"REINHARD_TONE_MAPPING",[Tf]:"CINEON_TONE_MAPPING",[Af]:"ACES_FILMIC_TONE_MAPPING",[Cf]:"AGX_TONE_MAPPING",[Pf]:"NEUTRAL_TONE_MAPPING",[Rf]:"CUSTOM_TONE_MAPPING"};function O_(i,t,e,n,r,s){let o=new on(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new We;h.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ue([0,2,0,0,2,0],2));let u=new Bc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ee(h,u),m=new Yi(-1,1,1,-1,0,1),x=null,p=null,d=!1,g,y=null,b=[],v=!1;this.setSize=function(E,w){o.setSize(E,w),a!==null&&a.setSize(E,w),l!==null&&l.setSize(E,w);for(let _=0;_<b.length;_++){let M=b[_];M.setSize&&M.setSize(E,w)}},this.setEffects=function(E){b=E,v=b.length>0&&b[0].isRenderPass===!0;let w=o.width,_=o.height;b.length>0&&a===null&&(a=new on(w,_,{type:en,depthBuffer:!1,stencilBuffer:!1}),l=new on(w,_,{type:en,depthBuffer:!1,stencilBuffer:!1}));let M=r===!0&&b.some(C=>C.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new Xi(w,_),s===!0&&(c.format=Lr,c.type=zs)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let C=0;C<b.length;C++){let P=b[C];P.setSize&&P.setSize(w,_),M&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(E,w){if(d||E.toneMapping===lr&&b.length===0)return!1;if(y=w,w!==null){let _=w.width,M=w.height;(o.width!==_||o.height!==M)&&this.setSize(_,M)}return v===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=lr,!0},this.hasRenderPass=function(){return v},this.end=function(E,w){E.toneMapping=g,d=!0;let _=o,M=a;for(let C=0;C<b.length;C++){let P=b[C];P.enabled!==!1&&(P.render(E,M,_,w),P.needsSwap!==!1&&(_=M,M=M===a?l:a))}if(x!==E.outputColorSpace||p!==E.toneMapping){x=E.outputColorSpace,p=E.toneMapping,u.defines={},De.getTransfer(x)===Ve&&(u.defines.SRGB_TRANSFER="");let C=z_[p];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(y),E.render(f,m),y=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var _m=new ei,bm=new Xi(1,1),Mm=new Da(1),wm=new Ta,Sm=new is,Em=new Ia,Q0=[],tm=[],em=new Float32Array(16),nm=new Float32Array(9),im=new Float32Array(4);function Uo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=Q0[r];if(s===void 0&&(s=new Float32Array(r),Q0[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Un(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wh(i,t){let e=tm[t];e===void 0&&(e=new Int32Array(t),tm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function k_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Nn(e,t))return;i.uniform2fv(this.addr,t),Un(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Nn(e,t))return;i.uniform3fv(this.addr,t),Un(e,t)}}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Nn(e,t))return;i.uniform4fv(this.addr,t),Un(e,t)}}function V_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Un(e,t)}else{if(Nn(e,n))return;im.set(n),i.uniformMatrix2fv(this.addr,!1,im),Un(e,n)}}function W_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Un(e,t)}else{if(Nn(e,n))return;nm.set(n),i.uniformMatrix3fv(this.addr,!1,nm),Un(e,n)}}function q_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Un(e,t)}else{if(Nn(e,n))return;em.set(n),i.uniformMatrix4fv(this.addr,!1,em),Un(e,n)}}function X_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Nn(e,t))return;i.uniform2iv(this.addr,t),Un(e,t)}}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Nn(e,t))return;i.uniform3iv(this.addr,t),Un(e,t)}}function Z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Nn(e,t))return;i.uniform4iv(this.addr,t),Un(e,t)}}function K_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Nn(e,t))return;i.uniform2uiv(this.addr,t),Un(e,t)}}function j_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Nn(e,t))return;i.uniform3uiv(this.addr,t),Un(e,t)}}function Q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Nn(e,t))return;i.uniform4uiv(this.addr,t),Un(e,t)}}function qh(i){return i.version===0&&(i.compareFunction=kf,i.needsUpdate=!0),i}function tb(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=qh(bm):s=_m,e.setTexture2D(t||s,r)}function eb(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Sm,r)}function nb(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=qh(Mm):s=Em,e.setTextureCube(t||s,r)}function ib(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||wm,r)}function rb(i){switch(i){case 5126:return k_;case 35664:return B_;case 35665:return H_;case 35666:return G_;case 35674:return V_;case 35675:return W_;case 35676:return q_;case 5124:case 35670:return X_;case 35667:case 35671:return Y_;case 35668:case 35672:return $_;case 35669:case 35673:return Z_;case 5125:return K_;case 36294:return J_;case 36295:return j_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return tb;case 35679:case 36299:case 36307:return eb;case 35680:case 36300:case 36308:case 36293:return nb;case 36289:case 36303:case 36311:case 36292:return ib}}function sb(i,t){i.uniform1fv(this.addr,t)}function ob(i,t){let e=Uo(t,this.size,2);i.uniform2fv(this.addr,e)}function ab(i,t){let e=Uo(t,this.size,3);i.uniform3fv(this.addr,e)}function lb(i,t){let e=Uo(t,this.size,4);i.uniform4fv(this.addr,e)}function cb(i,t){let e=Uo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function hb(i,t){let e=Uo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ub(i,t){let e=Uo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fb(i,t){i.uniform1iv(this.addr,t)}function db(i,t){i.uniform2iv(this.addr,t)}function pb(i,t){i.uniform3iv(this.addr,t)}function mb(i,t){i.uniform4iv(this.addr,t)}function gb(i,t){i.uniform1uiv(this.addr,t)}function xb(i,t){i.uniform2uiv(this.addr,t)}function vb(i,t){i.uniform3uiv(this.addr,t)}function yb(i,t){i.uniform4uiv(this.addr,t)}function _b(i,t,e){let n=this.cache,r=t.length,s=Wh(e,r);Nn(n,s)||(i.uniform1iv(this.addr,s),Un(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=qh(bm):o=_m;for(let a=0;a!==r;++a)e.setTexture2D(t[a]||o,s[a])}function bb(i,t,e){let n=this.cache,r=t.length,s=Wh(e,r);Nn(n,s)||(i.uniform1iv(this.addr,s),Un(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Sm,s[o])}function Mb(i,t,e){let n=this.cache,r=t.length,s=Wh(e,r);Nn(n,s)||(i.uniform1iv(this.addr,s),Un(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=qh(Mm):o=Em;for(let a=0;a!==r;++a)e.setTextureCube(t[a]||o,s[a])}function wb(i,t,e){let n=this.cache,r=t.length,s=Wh(e,r);Nn(n,s)||(i.uniform1iv(this.addr,s),Un(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||wm,s[o])}function Sb(i){switch(i){case 5126:return sb;case 35664:return ob;case 35665:return ab;case 35666:return lb;case 35674:return cb;case 35675:return hb;case 35676:return ub;case 5124:case 35670:return fb;case 35667:case 35671:return db;case 35668:case 35672:return pb;case 35669:case 35673:return mb;case 5125:return gb;case 36294:return xb;case 36295:return vb;case 36296:return yb;case 35678:case 36198:case 36298:case 36306:case 35682:return _b;case 35679:case 36299:case 36307:return bb;case 35680:case 36300:case 36308:case 36293:return Mb;case 36289:case 36303:case 36311:case 36292:return wb}}var Yf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=rb(e.type)}},$f=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sb(e.type)}},Zf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],n)}}},qf=/(\w+)(\])?(\[|\.)?/g;function rm(i,t){i.seq.push(t),i.map[t.id]=t}function Eb(i,t,e){let n=i.name,r=n.length;for(qf.lastIndex=0;;){let s=qf.exec(n),o=qf.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){rm(e,c===void 0?new Yf(a,i,t):new $f(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Zf(a),rm(e,u)),e=u}}}var No=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Eb(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};function sm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Tb=37297,Ab=0;function Rb(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var om=new de;function Cb(i){De._getMatrix(om,De.workingColorSpace,i);let t=`mat3( ${om.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(i)){case wa:return[t,"LinearTransferOETF"];case Ve:return[t,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function am(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Rb(i.getShaderSource(t),a)}else return s}function Pb(i,t){let e=Cb(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ib={[Sf]:"Linear",[Ef]:"Reinhard",[Tf]:"Cineon",[Af]:"ACESFilmic",[Cf]:"AgX",[Pf]:"Neutral",[Rf]:"Custom"};function Db(i,t){let e=Ib[t];return e===void 0?(he("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Gh=new q;function Lb(){De.getLuminanceCoefficients(Gh);let i=Gh.x.toFixed(4),t=Gh.y.toFixed(4),e=Gh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(il).join(`
`)}function Ub(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fb(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function il(i){return i!==""}function lm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kf(i){return i.replace(zb,Ob)}function Ob(i,t){let e=Ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Kf(e)}var kb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hm(i){return i.replace(kb,Bb)}function Bb(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function um(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Hb={[hs]:"SHADOWMAP_TYPE_PCF",[Io]:"SHADOWMAP_TYPE_VSM"};function Gb(i){return Hb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vb={[Do]:"ENVMAP_MODE_REFRACTION"};function Wb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Vb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qb={[th]:"ENVMAP_BLENDING_MULTIPLY",[w0]:"ENVMAP_BLENDING_MIX",[S0]:"ENVMAP_BLENDING_ADD"};function Xb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":qb[i.combine]||"ENVMAP_BLENDING_NONE"}function Yb(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Gb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Wb(e),u=Xb(e),f=Nb(e),m=Ub(s),x=r.createProgram(),p,d,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(il).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(il).join(`
`),d.length>0&&(d+=`
`)):(p=[um(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(il).join(`
`),d=[um(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==lr?"#define TONE_MAPPING":"",e.toneMapping!==lr?Ae.tonemapping_pars_fragment:"",e.toneMapping!==lr?Db("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,Pb("linearToOutputTexel",e.outputColorSpace),Lb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(il).join(`
`)),o=Kf(o),o=lm(o,e),o=cm(o,e),a=Kf(a),a=lm(a,e),a=cm(a,e),o=hm(o),a=hm(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===el?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===el?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=g+p+o,b=g+d+a,v=sm(r,r.VERTEX_SHADER,y),E=sm(r,r.FRAGMENT_SHADER,b);r.attachShader(x,v),r.attachShader(x,E),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function w(P){if(i.debug.checkShaderErrors){let R=r.getProgramInfoLog(x)||"",A=r.getShaderInfoLog(v)||"",z=r.getShaderInfoLog(E)||"",I=R.trim(),D=A.trim(),B=z.trim(),O=!0,st=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,v,E);else{let L=am(r,v,"vertex"),F=am(r,E,"fragment");xe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+L+`
`+F)}else I!==""?he("WebGLProgram: Program Info Log:",I):(D===""||B==="")&&(st=!1);st&&(P.diagnostics={runnable:O,programLog:I,vertexShader:{log:D,prefix:p},fragmentShader:{log:B,prefix:d}})}r.deleteShader(v),r.deleteShader(E),_=new No(r,x),M=Fb(r,x)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(x,Tb)),C},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ab++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=v,this.fragmentShader=E,this}var $b=0,Jf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new jf(t),e.set(t,n)),n}},jf=class{constructor(t){this.id=$b++,this.code=t,this.usedTimes=0}};function Zb(i){return i===Ni||i===Ja||i===ja}function Kb(i,t,e,n,r,s){let o=new Aa,a=new Jf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,M,C,P,R,A){let z=P.fog,I=R.geometry,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=t.get(_.envMap||D,B),st=f[_.type],L=n.precision;_.precision!==null&&(L=n.getMaxPrecision(_.precision),L!==_.precision&&he("WebGLProgram.getParameters:",_.precision,"not supported, using",L,"instead."));let F=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,G=F!==void 0?F.length:0,it=0;I.morphAttributes.position!==void 0&&(it=1),I.morphAttributes.normal!==void 0&&(it=2),I.morphAttributes.color!==void 0&&(it=3);let lt,K,vt,V;if(st){let Dt=ur[st];lt=Dt.vertexShader,K=Dt.fragmentShader}else{lt=_.vertexShader,K=_.fragmentShader;let Dt=a.getVertexShaderStage(_),Jt=a.getFragmentShaderStage(_);a.update(_,Dt,Jt),vt=Dt.id,V=Jt.id}let ut=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),Mt=R.isInstancedMesh===!0,$t=R.isBatchedMesh===!0,Rt=!!_.map,le=!!_.matcap,re=!!O,Qt=re&&O.isPMREMTexture===!0,Te=!!_.aoMap,Ie=!!_.lightMap,Oe=!!_.bumpMap&&_.wireframe===!1,Nt=!!_.normalMap,ke=!!_.displacementMap,Ce=!!_.emissiveMap,we=!!_.metalnessMap,It=!!_.roughnessMap,Ut=_.anisotropy>0,H=_.clearcoat>0,Wt=_.diffuseRoughness>0,Ct=_.dispersion>0,Gt=_.retroreflectivity>0,xt=_.iridescence>0,ct=_.sheen>0,At=_.transmission>0,qt=Ut&&!!_.anisotropyMap,U=H&&!!_.clearcoatMap,T=H&&!!_.clearcoatNormalMap,nt=H&&!!_.clearcoatRoughnessMap,Et=Wt&&!!_.diffuseRoughnessMap,gt=xt&&!!_.iridescenceMap,Y=xt&&!!_.iridescenceThicknessMap,Q=ct&&!!_.sheenColorMap,X=ct&&!!_.sheenRoughnessMap,$=!!_.specularMap,at=!!_.specularColorMap,N=!!_.specularIntensityMap,J=At&&!!_.transmissionMap,j=At&&!!_.thicknessMap,ft=!!_.gradientMap,dt=!!_.alphaMap,pt=_.alphaTest>0,kt=!!_.alphaHash,ee=!!_.extensions,_t=lr;_.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(_t=i.toneMapping);let Yt=Qt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,ne={shaderID:st,shaderType:_.type,shaderName:_.name,vertexShader:lt,fragmentShader:K,defines:_.defines,customVertexShaderID:vt,customFragmentShaderID:V,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:L,batching:$t,batchingColor:$t&&R._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&R.instanceColor!==null,instancingMorph:Mt&&R.morphTexture!==null,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:De.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Rt,matcap:le,envMap:re,envMapMode:re&&O.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?Yt.length-1:null,envMapSize:Qt?Yt[0].width:null,aoMap:Te,lightMap:Ie,bumpMap:Oe,normalMap:Nt,displacementMap:ke,emissiveMap:Ce,normalMapObjectSpace:Nt&&_.normalMapType===R0,normalMapTangentSpace:Nt&&_.normalMapType===Qa,packedNormalMap:Nt&&_.normalMapType===Qa&&Zb(_.normalMap.format),metalnessMap:we,roughnessMap:It,anisotropy:Ut,anisotropyMap:qt,clearcoat:H,clearcoatMap:U,clearcoatNormalMap:T,clearcoatRoughnessMap:nt,diffuseRoughness:Wt,diffuseRoughnessMap:Et,dispersion:Ct,retroreflection:Gt,iridescence:xt,iridescenceMap:gt,iridescenceThicknessMap:Y,sheen:ct,sheenColorMap:Q,sheenRoughnessMap:X,specularMap:$,specularColorMap:at,specularIntensityMap:N,transmission:At,transmissionMap:J,thicknessMap:j,gradientMap:ft,opaque:_.transparent===!1&&_.blending===us&&_.alphaToCoverage===!1,alphaMap:dt,alphaTest:pt,alphaHash:kt,combine:_.combine,mapUv:Rt&&m(_.map.channel),aoMapUv:Te&&m(_.aoMap.channel),lightMapUv:Ie&&m(_.lightMap.channel),bumpMapUv:Oe&&m(_.bumpMap.channel),normalMapUv:Nt&&m(_.normalMap.channel),displacementMapUv:ke&&m(_.displacementMap.channel),emissiveMapUv:Ce&&m(_.emissiveMap.channel),metalnessMapUv:we&&m(_.metalnessMap.channel),roughnessMapUv:It&&m(_.roughnessMap.channel),anisotropyMapUv:qt&&m(_.anisotropyMap.channel),clearcoatMapUv:U&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Et&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:Y&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:X&&m(_.sheenRoughnessMap.channel),specularMapUv:$&&m(_.specularMap.channel),specularColorMapUv:at&&m(_.specularColorMap.channel),specularIntensityMapUv:N&&m(_.specularIntensityMap.channel),transmissionMapUv:J&&m(_.transmissionMap.channel),thicknessMapUv:j&&m(_.thicknessMap.channel),alphaMapUv:dt&&m(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Nt||Ut),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!I.attributes.uv&&(Rt||dt),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&Nt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:it,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:A.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:Rt&&_.map.isVideoTexture===!0&&De.getTransfer(_.map.colorSpace)===Ve,decodeVideoTextureEmissive:Ce&&_.emissiveMap.isVideoTexture===!0&&De.getTransfer(_.emissiveMap.colorSpace)===Ve,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Fe,flipSided:_.side===Rn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ee&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&_.extensions.multiDraw===!0||$t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ne.vertexUv1s=l.has(1),ne.vertexUv2s=l.has(2),ne.vertexUv3s=l.has(3),l.clear(),ne}function p(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)M.push(C),M.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(d(M,_),g(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function d(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let M=f[_.type],C;if(M){let P=ur[M];C=ks.clone(P.uniforms)}else C=_.uniforms;return C}function b(_,M){let C=h.get(M);return C!==void 0?++C.usedTimes:(C=new Yb(i,M,_,r),c.push(C),h.set(M,C)),C}function v(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function w(){a.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:y,acquireProgram:b,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:w}}function Jb(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function jb(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function fm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dm(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function a(f,m,x,p,d,g){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:m,material:x,materialVariant:o(f),groupOrder:p,renderOrder:f.renderOrder,z:d,group:g},i[t]=y):(y.id=f.id,y.object=f,y.geometry=m,y.material=x,y.materialVariant=o(f),y.groupOrder=p,y.renderOrder=f.renderOrder,y.z=d,y.group=g),t++,y}function l(f,m,x,p,d,g,y){y.reversedDepth===!0&&(d=-d);let b=a(f,m,x,p,d,g);x.transmission>0?n.push(b):x.transparent===!0?r.push(b):e.push(b)}function c(f,m,x,p,d,g){let y=a(f,m,x,p,d,g);x.transmission>0?n.unshift(y):x.transparent===!0?r.unshift(y):e.unshift(y)}function h(f,m){e.length>1&&e.sort(f||jb),n.length>1&&n.sort(m||fm),r.length>1&&r.sort(m||fm)}function u(){for(let f=t,m=i.length;f<m;f++){let x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:u,sort:h}}function Qb(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new dm,i.set(n,[o])):r>=s.length?(o=new dm,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function tM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new Pt};break;case"SpotLight":e={position:new q,direction:new q,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function eM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var nM=0;function iM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function rM(i){let t=new tM,e=eM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new q);let r=new q,s=new ae,o=new ae;function a(c){let h=0,u=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let m=0,x=0,p=0,d=0,g=0,y=0,b=0,v=0,E=0,w=0,_=0,M=0,C=0,P=0;c.sort(iM);for(let A=0,z=c.length;A<z;A++){let I=c[A],D=I.color,B=I.intensity,O=I.distance,st=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ni?st=I.shadow.map.texture:st=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=D.r*B,u+=D.g*B,f+=D.b*B;else if(I.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(I.sh.coefficients[L],B);P++}else if(I.isSunLight){let L=t.get(I);if(L.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let F=I.shadow,G=e.get(I);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[x]=G,n.sunShadowMap[x]=st;let it=F.getViewportCount();for(let lt=0;lt<it;lt++)n.sunShadowMatrix[p+lt]=F.getMatrix(lt),n.sunShadowCascade[p+lt]=F._cascadeData[lt];p+=it,x++}n.sun[m]=L,m++}else if(I.isDirectionalLight){let L=t.get(I);if(L.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let F=I.shadow,G=e.get(I);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=st,n.directionalShadowMatrix[d]=I.shadow.matrix,E++}n.directional[d]=L,d++}else if(I.isSpotLight){let L=t.get(I);L.position.setFromMatrixPosition(I.matrixWorld),L.color.copy(D).multiplyScalar(B),L.distance=O,L.coneCos=Math.cos(I.angle),L.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),L.decay=I.decay,n.spot[y]=L;let F=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,F.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[y]=F.matrix,I.castShadow){let G=e.get(I);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,n.spotShadow[y]=G,n.spotShadowMap[y]=st,_++}y++}else if(I.isRectAreaLight){let L=t.get(I);L.color.copy(D).multiplyScalar(B),L.halfWidth.set(I.width*.5,0,0),L.halfHeight.set(0,I.height*.5,0),n.rectArea[b]=L,b++}else if(I.isPointLight){let L=t.get(I);if(L.color.copy(I.color).multiplyScalar(I.intensity),L.distance=I.distance,L.decay=I.decay,I.castShadow){let F=I.shadow,G=e.get(I);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,G.shadowCameraNear=F.camera.near,G.shadowCameraFar=F.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=st,n.pointShadowMatrix[g]=I.shadow.matrix,w++}n.point[g]=L,g++}else if(I.isHemisphereLight){let L=t.get(I);L.skyColor.copy(I.color).multiplyScalar(B),L.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[v]=L,v++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Zt.LTC_FLOAT_1,n.rectAreaLTC2=Zt.LTC_FLOAT_2):(n.rectAreaLTC1=Zt.LTC_HALF_1,n.rectAreaLTC2=Zt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.sunLength!==m||R.directionalLength!==d||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==b||R.hemiLength!==v||R.numSunShadows!==x||R.numDirectionalShadows!==E||R.numPointShadows!==w||R.numSpotShadows!==_||R.numSpotMaps!==M||R.numLightProbes!==P)&&(n.sun.length=m,n.directional.length=d,n.spot.length=y,n.rectArea.length=b,n.point.length=g,n.hemi.length=v,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=p,n.sunShadowCascade.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=P,R.sunLength=m,R.directionalLength=d,R.pointLength=g,R.spotLength=y,R.rectAreaLength=b,R.hemiLength=v,R.numSunShadows=x,R.numDirectionalShadows=E,R.numPointShadows=w,R.numSpotShadows=_,R.numSpotMaps=M,R.numLightProbes=P,n.version=nM++)}function l(c,h){let u=0,f=0,m=0,x=0,p=0,d=0,g=h.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let v=c[y];if(v.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),f++}else if(v.isSpotLight){let E=n.spot[x];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),x++}else if(v.isRectAreaLight){let E=n.rectArea[p];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),o.identity(),s.copy(v.matrixWorld),s.premultiply(g),o.extractRotation(s),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let E=n.point[m];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),m++}else if(v.isHemisphereLight){let E=n.hemi[d];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),d++}}}return{setup:a,setupView:l,state:n}}function pm(i){let t=new rM(i),e=[],n=[],r=[];function s(u){h.camera=u,e.length=0,n.length=0,r.length=0}function o(u){u.isLightProbeGrid?r.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),r.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function sM(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new pm(i),t.set(r,[a])):s>=o.length?(a=new pm(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var oM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aM=`uniform sampler2D shadow_pass;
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
}`,lM=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],cM=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],mm=new ae,nl=new q,Xf=new q;function hM(i,t,e){let n=new or,r=new se,s=new se,o=new Ne,a=new os,l=new Hc,c={},h=e.maxTextureSize,u={[$i]:Rn,[Rn]:$i,[Fe]:Fe},f=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:oM,fragmentShader:aM}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let x=new We;x.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new Ee(x,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hs;let g=this.type;this.render=function(w,_,M){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;this.type===o0&&(he("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hs);let C=i.getRenderTarget(),P=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),A=i.state;A.setBlending(Ir),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let z=g!==this.type;z&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(D=>D.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,D=w.length;I<D;I++){let B=w[I],O=B.shadow;if(O===void 0){he("WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let st=O.getFrameExtents();r.multiply(st),s.copy(O.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/st.x),r.x=s.x*st.x,O.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/st.y),r.y=s.y*st.y,O.mapSize.y=s.y));let L=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=L,O.map===null||z===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Io){if(B.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new on(r.x,r.y,{format:Ni,type:en,minFilter:Be,magFilter:Be,generateMipmaps:!1}),O.map.texture.name=B.name+".shadowMap",O.map.depthTexture=new Xi(r.x,r.y,ii),O.map.depthTexture.name=B.name+".shadowMapDepth",O.map.depthTexture.format=Rr,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=An,O.map.depthTexture.magFilter=An}else B.isPointLight?(O.map=new rl(r.x),O.map.depthTexture=new Da(r.x,wi)):(O.map=new on(r.x,r.y),O.map.depthTexture=new Xi(r.x,r.y,wi)),O.map.depthTexture.name=B.name+".shadowMap",O.map.depthTexture.format=Rr,this.type===hs?(O.map.depthTexture.compareFunction=L?Of:tl,O.map.depthTexture.minFilter=Be,O.map.depthTexture.magFilter=Be):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=An,O.map.depthTexture.magFilter=An);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);let F=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();B.isPointLight!==!0&&O.updateMatrices(B,M);let G=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let it=0;it<F;it++){let lt=O.getCamera(it);if(B.isPointLight){let K=O.camera,vt=O.matrix,V=B.distance||K.far;V!==K.far&&(K.far=V,K.updateProjectionMatrix()),nl.setFromMatrixPosition(B.matrixWorld),K.position.copy(nl),Xf.copy(K.position),Xf.add(lM[it]),K.up.copy(cM[it]),K.lookAt(Xf),K.updateMatrixWorld(),vt.makeTranslation(-nl.x,-nl.y,-nl.z),mm.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),O._frustum.setFromProjectionMatrix(mm,K.coordinateSystem,K.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,it),i.clear();else{it===0&&(i.setRenderTarget(O.map),i.clear());let K=O.getViewport(it);o.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),A.viewport(o)}n=O.getFrustum(it),v(_,M,lt,B,G,this.type)}O.isPointLightShadow!==!0&&this.type===Io&&y(O,M),O.needsUpdate=!1}g=this.type,d.needsUpdate=!1,i.setRenderTarget(C,P,R)};function y(w,_){let M=t.update(p);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null?w.mapPass=new on(r.x,r.y,{format:Ni,type:en}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,M,f,p,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,M,m,p,null)}function b(w,_,M,C){let P=null,R=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)P=R;else if(P=M.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let A=P.uuid,z=_.uuid,I=c[A];I===void 0&&(I={},c[A]=I);let D=I[z];D===void 0&&(D=P.clone(),I[z]=D,_.addEventListener("dispose",E)),P=D}if(P.visible=_.visible,P.wireframe=_.wireframe,C===Io?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:u[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,M.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let A=i.properties.get(P);A.light=M}return P}function v(w,_,M,C,P,R){if(w.visible===!1)return;if(w.layers.test(P)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===Io)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let I=t.update(w),D=w.material;if(Array.isArray(D)){let B=I.groups;for(let O=0,st=B.length;O<st;O++){let L=B[O],F=D[L.materialIndex];if(F&&F.visible){let G=b(w,F,C,R);w.onBeforeShadow(i,w,_,M,I,G,L),i.renderBufferDirect(M,null,I,G,w,L),w.onAfterShadow(i,w,_,M,I,G,L)}}}else if(D.visible){let B=b(w,D,C,R);w.onBeforeShadow(i,w,_,M,I,B,null),i.renderBufferDirect(M,null,I,B,w,null),w.onAfterShadow(i,w,_,M,I,B,null)}}let z=w.children;for(let I=0,D=z.length;I<D;I++)v(z[I],_,M,C,P,R)}function E(w){w.target.removeEventListener("dispose",E);for(let M in c){let C=c[M],P=w.target.uuid;P in C&&(C[P].dispose(),delete C[P])}}}function uM(i,t){function e(){let N=!1,J=new Ne,j=null,ft=new Ne(0,0,0,0);return{setMask:function(dt){j!==dt&&!N&&(i.colorMask(dt,dt,dt,dt),j=dt)},setLocked:function(dt){N=dt},setClear:function(dt,pt,kt,ee,_t){_t===!0&&(dt*=ee,pt*=ee,kt*=ee),J.set(dt,pt,kt,ee),ft.equals(J)===!1&&(i.clearColor(dt,pt,kt,ee),ft.copy(J))},reset:function(){N=!1,j=null,ft.set(-1,0,0,0)}}}function n(){let N=!1,J=!1,j=null,ft=null,dt=null;return{setReversed:function(pt){if(J!==pt){let kt=t.get("EXT_clip_control");pt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),J=pt;let ee=dt;dt=null,this.setClear(ee)}},getReversed:function(){return J},setTest:function(pt){pt?ht(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(pt){j!==pt&&!N&&(i.depthMask(pt),j=pt)},setFunc:function(pt){if(J&&(pt=O0[pt]),ft!==pt){switch(pt){case wc:i.depthFunc(i.NEVER);break;case Sc:i.depthFunc(i.ALWAYS);break;case Ec:i.depthFunc(i.LESS);break;case xo:i.depthFunc(i.LEQUAL);break;case Tc:i.depthFunc(i.EQUAL);break;case Ac:i.depthFunc(i.GEQUAL);break;case Rc:i.depthFunc(i.GREATER);break;case Cc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=pt}},setLocked:function(pt){N=pt},setClear:function(pt){dt!==pt&&(dt=pt,J&&(pt=1-pt),i.clearDepth(pt))},reset:function(){N=!1,j=null,ft=null,dt=null,J=!1}}}function r(){let N=!1,J=null,j=null,ft=null,dt=null,pt=null,kt=null,ee=null,_t=null;return{setTest:function(Yt){N||(Yt?ht(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(Yt){J!==Yt&&!N&&(i.stencilMask(Yt),J=Yt)},setFunc:function(Yt,ne,Dt){(j!==Yt||ft!==ne||dt!==Dt)&&(i.stencilFunc(Yt,ne,Dt),j=Yt,ft=ne,dt=Dt)},setOp:function(Yt,ne,Dt){(pt!==Yt||kt!==ne||ee!==Dt)&&(i.stencilOp(Yt,ne,Dt),pt=Yt,kt=ne,ee=Dt)},setLocked:function(Yt){N=Yt},setClear:function(Yt){_t!==Yt&&(i.clearStencil(Yt),_t=Yt)},reset:function(){N=!1,J=null,j=null,ft=null,dt=null,pt=null,kt=null,ee=null,_t=null}}}let s=new e,o=new n,a=new r,l={},c=new WeakMap,h={},u={},f={},m=new WeakMap,x=[],p=null,d=!1,g=null,y=null,b=null,v=null,E=null,w=null,_=null,M=new Pt(0,0,0),C=0,P=!1,R=null,A=null,z=null,I=null,D=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,st=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(L)[1]),O=st>=1):L.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),O=st>=2);let F=null,G={},it=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),K=new Ne().fromArray(it),vt=new Ne().fromArray(lt);function V(N,J,j,ft){let dt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(N,pt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<j;kt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(J+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return pt}let ut={};ut[i.TEXTURE_2D]=V(i.TEXTURE_2D,i.TEXTURE_2D,1),ut[i.TEXTURE_CUBE_MAP]=V(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[i.TEXTURE_2D_ARRAY]=V(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ut[i.TEXTURE_3D]=V(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(i.DEPTH_TEST),o.setFunc(xo),Oe(!1),Nt(_f),ht(i.CULL_FACE),Te(Ir);function ht(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Mt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function $t(N,J){return f[N]!==J?(i.bindFramebuffer(N,J),f[N]=J,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=J),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=J),!0):!1}function Rt(N,J){let j=x,ft=!1;if(N){j=m.get(J),j===void 0&&(j=[],m.set(J,j));let dt=N.textures;if(j.length!==dt.length||j[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,kt=dt.length;pt<kt;pt++)j[pt]=i.COLOR_ATTACHMENT0+pt;j.length=dt.length,ft=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,ft=!0);ft&&i.drawBuffers(j)}function le(N){return p!==N?(i.useProgram(N),p=N,!0):!1}let re={[Us]:i.FUNC_ADD,[a0]:i.FUNC_SUBTRACT,[l0]:i.FUNC_REVERSE_SUBTRACT};re[c0]=i.MIN,re[h0]=i.MAX;let Qt={[u0]:i.ZERO,[Zi]:i.ONE,[f0]:i.SRC_COLOR,[wf]:i.SRC_ALPHA,[v0]:i.SRC_ALPHA_SATURATE,[g0]:i.DST_COLOR,[p0]:i.DST_ALPHA,[d0]:i.ONE_MINUS_SRC_COLOR,[Dr]:i.ONE_MINUS_SRC_ALPHA,[x0]:i.ONE_MINUS_DST_COLOR,[m0]:i.ONE_MINUS_DST_ALPHA,[y0]:i.CONSTANT_COLOR,[_0]:i.ONE_MINUS_CONSTANT_COLOR,[b0]:i.CONSTANT_ALPHA,[M0]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(N,J,j,ft,dt,pt,kt,ee,_t,Yt){if(N===Ir){d===!0&&(Mt(i.BLEND),d=!1);return}if(d===!1&&(ht(i.BLEND),d=!0),N!==ar){if(N!==g||Yt!==P){if((y!==Us||E!==Us)&&(i.blendEquation(i.FUNC_ADD),y=Us,E=Us),Yt)switch(N){case us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ci:i.blendFunc(i.ONE,i.ONE);break;case bf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:xe("WebGLState: Invalid blending: ",N);break}else switch(N){case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bf:xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mf:xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xe("WebGLState: Invalid blending: ",N);break}b=null,v=null,w=null,_=null,M.set(0,0,0),C=0,g=N,P=Yt}return}dt=dt||J,pt=pt||j,kt=kt||ft,(J!==y||dt!==E)&&(i.blendEquationSeparate(re[J],re[dt]),y=J,E=dt),(j!==b||ft!==v||pt!==w||kt!==_)&&(i.blendFuncSeparate(Qt[j],Qt[ft],Qt[pt],Qt[kt]),b=j,v=ft,w=pt,_=kt),(ee.equals(M)===!1||_t!==C)&&(i.blendColor(ee.r,ee.g,ee.b,_t),M.copy(ee),C=_t),g=N,P=!1}function Ie(N,J){N.side===Fe?Mt(i.CULL_FACE):ht(i.CULL_FACE);let j=N.side===Rn;J&&(j=!j),Oe(j),N.blending===us&&N.transparent===!1?Te(Ir):Te(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let ft=N.stencilWrite;a.setTest(ft),ft&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ce(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(N){R!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),R=N)}function Nt(N){N!==r0?(ht(i.CULL_FACE),N!==A&&(N===_f?i.cullFace(i.BACK):N===s0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),A=N}function ke(N){N!==z&&(O&&i.lineWidth(N),z=N)}function Ce(N,J,j){N?(ht(i.POLYGON_OFFSET_FILL),(I!==J||D!==j)&&(I=J,D=j,o.getReversed()&&(J=-J,j=-j),i.polygonOffset(J,j))):Mt(i.POLYGON_OFFSET_FILL)}function we(N){N?ht(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function It(N){N===void 0&&(N=i.TEXTURE0+B-1),F!==N&&(i.activeTexture(N),F=N)}function Ut(N,J,j){j===void 0&&(F===null?j=i.TEXTURE0+B-1:j=F);let ft=G[j];ft===void 0&&(ft={type:void 0,texture:void 0},G[j]=ft),(ft.type!==N||ft.texture!==J)&&(F!==j&&(i.activeTexture(j),F=j),i.bindTexture(N,J||ut[N]),ft.type=N,ft.texture=J)}function H(){let N=G[F];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Wt(){try{i.compressedTexImage2D(...arguments)}catch(N){xe("WebGLState:",N)}}function Ct(){try{i.compressedTexImage3D(...arguments)}catch(N){xe("WebGLState:",N)}}function Gt(){try{i.texSubImage2D(...arguments)}catch(N){xe("WebGLState:",N)}}function xt(){try{i.texSubImage3D(...arguments)}catch(N){xe("WebGLState:",N)}}function ct(){try{i.compressedTexSubImage2D(...arguments)}catch(N){xe("WebGLState:",N)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(N){xe("WebGLState:",N)}}function qt(){try{i.texStorage2D(...arguments)}catch(N){xe("WebGLState:",N)}}function U(){try{i.texStorage3D(...arguments)}catch(N){xe("WebGLState:",N)}}function T(){try{i.texImage2D(...arguments)}catch(N){xe("WebGLState:",N)}}function nt(){try{i.texImage3D(...arguments)}catch(N){xe("WebGLState:",N)}}function Et(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function gt(N,J){u[N]!==J&&(i.pixelStorei(N,J),u[N]=J)}function Y(N){K.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),K.copy(N))}function Q(N){vt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),vt.copy(N))}function X(N,J){let j=c.get(J);j===void 0&&(j=new WeakMap,c.set(J,j));let ft=j.get(N);ft===void 0&&(ft=i.getUniformBlockIndex(J,N.name),i.uniformBlockBinding(J,ft,ft),j.set(N,ft))}function $(N,J,j){let dt=c.get(J).get(N);l[dt]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,j),l[dt]=j)}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},F=null,G={},f={},l={},m=new WeakMap,x=[],p=null,d=!1,g=null,y=null,b=null,v=null,E=null,w=null,_=null,M=new Pt(0,0,0),C=0,P=!1,R=null,A=null,z=null,I=null,D=null,K.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ht,disable:Mt,bindFramebuffer:$t,drawBuffers:Rt,useProgram:le,setBlending:Te,setMaterial:Ie,setFlipSided:Oe,setCullFace:Nt,setLineWidth:ke,setPolygonOffset:Ce,setScissorTest:we,activeTexture:It,bindTexture:Ut,unbindTexture:H,compressedTexImage2D:Wt,compressedTexImage3D:Ct,texImage2D:T,texImage3D:nt,pixelStorei:gt,getParameter:Et,updateUBOMapping:X,uniformBlockBinding:$,texStorage2D:qt,texStorage3D:U,texSubImage2D:Gt,texSubImage3D:xt,compressedTexSubImage2D:ct,compressedTexSubImage3D:At,scissor:Y,viewport:Q,reset:at}}function fM(i,t,e,n,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap,u=new Set,f,m=new WeakMap,x=new Set,p=new FinalizationRegistry(U=>x.delete(U)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,T){return d?new OffscreenCanvas(U,T):Sa("canvas")}function y(U,T,nt){let Et=1,gt=qt(U);if((gt.width>nt||gt.height>nt)&&(Et=nt/Math.max(gt.width,gt.height)),Et<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Y=Math.floor(Et*gt.width),Q=Math.floor(Et*gt.height);f===void 0&&(f=g(Y,Q));let X=T?g(Y,Q):f;return X.width=Y,X.height=Q,X.getContext("2d").drawImage(U,0,0,Y,Q),he("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+Y+"x"+Q+")."),X}else return"data"in U&&he("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),U;return U}function b(U){return U.generateMipmaps}function v(U){i.generateMipmap(U)}function E(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(U,T,nt,Et,gt,Y=!1){if(U!==null){if(i[U]!==void 0)return i[U];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Q;Et&&(Q=t.get("EXT_texture_norm16"),Q||he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=T;if(T===i.RED&&(nt===i.FLOAT&&(X=i.R32F),nt===i.HALF_FLOAT&&(X=i.R16F),nt===i.UNSIGNED_BYTE&&(X=i.R8),nt===i.UNSIGNED_SHORT&&Q&&(X=Q.R16_EXT),nt===i.SHORT&&Q&&(X=Q.R16_SNORM_EXT)),T===i.RED_INTEGER&&(nt===i.UNSIGNED_BYTE&&(X=i.R8UI),nt===i.UNSIGNED_SHORT&&(X=i.R16UI),nt===i.UNSIGNED_INT&&(X=i.R32UI),nt===i.BYTE&&(X=i.R8I),nt===i.SHORT&&(X=i.R16I),nt===i.INT&&(X=i.R32I)),T===i.RG&&(nt===i.FLOAT&&(X=i.RG32F),nt===i.HALF_FLOAT&&(X=i.RG16F),nt===i.UNSIGNED_BYTE&&(X=i.RG8),nt===i.UNSIGNED_SHORT&&Q&&(X=Q.RG16_EXT),nt===i.SHORT&&Q&&(X=Q.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(nt===i.UNSIGNED_BYTE&&(X=i.RG8UI),nt===i.UNSIGNED_SHORT&&(X=i.RG16UI),nt===i.UNSIGNED_INT&&(X=i.RG32UI),nt===i.BYTE&&(X=i.RG8I),nt===i.SHORT&&(X=i.RG16I),nt===i.INT&&(X=i.RG32I)),T===i.RGB_INTEGER&&(nt===i.UNSIGNED_BYTE&&(X=i.RGB8UI),nt===i.UNSIGNED_SHORT&&(X=i.RGB16UI),nt===i.UNSIGNED_INT&&(X=i.RGB32UI),nt===i.BYTE&&(X=i.RGB8I),nt===i.SHORT&&(X=i.RGB16I),nt===i.INT&&(X=i.RGB32I)),T===i.RGBA_INTEGER&&(nt===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),nt===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),nt===i.UNSIGNED_INT&&(X=i.RGBA32UI),nt===i.BYTE&&(X=i.RGBA8I),nt===i.SHORT&&(X=i.RGBA16I),nt===i.INT&&(X=i.RGBA32I)),T===i.RGB&&(nt===i.UNSIGNED_SHORT&&Q&&(X=Q.RGB16_EXT),nt===i.SHORT&&Q&&(X=Q.RGB16_SNORM_EXT),nt===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),nt===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),T===i.RGBA){let $=Y?wa:De.getTransfer(gt);nt===i.FLOAT&&(X=i.RGBA32F),nt===i.HALF_FLOAT&&(X=i.RGBA16F),nt===i.UNSIGNED_BYTE&&(X=$===Ve?i.SRGB8_ALPHA8:i.RGBA8),nt===i.UNSIGNED_SHORT&&Q&&(X=Q.RGBA16_EXT),nt===i.SHORT&&Q&&(X=Q.RGBA16_SNORM_EXT),nt===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),nt===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function _(U,T){let nt;return U?T===null||T===wi||T===zs?nt=i.DEPTH24_STENCIL8:T===ii?nt=i.DEPTH32F_STENCIL8:T===Lo&&(nt=i.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===wi||T===zs?nt=i.DEPTH_COMPONENT24:T===ii?nt=i.DEPTH_COMPONENT32F:T===Lo&&(nt=i.DEPTH_COMPONENT16),nt}function M(U,T){return b(U)===!0||U.isFramebufferTexture&&U.minFilter!==An&&U.minFilter!==Be?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function C(U){let T=new WeakRef(U);n.get(U).__ref=T,x.add(T),p.register(U,T,T)}function P(U){let T=n.get(U).__ref;T!==void 0&&(x.delete(T),p.unregister(T))}function R(U){z(U.target)}function A(U){I(U.target)}function z(U){U.removeEventListener("dispose",R),P(U),B(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&u.delete(U)}function I(U){U.removeEventListener("dispose",A),P(U),st(U)}function D(){for(let U of x){let T=U.deref();T!==void 0&&(T.isRenderTarget===!0?I(T):z(T))}x.clear(),u.clear()}function B(U){let T=n.get(U);if(T.__webglInit===void 0)return;let nt=U.source,Et=m.get(nt);if(Et){let gt=Et[T.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&O(U),Object.keys(Et).length===0&&m.delete(nt)}n.remove(U)}function O(U){let T=n.get(U);i.deleteTexture(T.__webglTexture);let nt=U.source,Et=m.get(nt);delete Et[T.__cacheKey],o.memory.textures--}function st(U){let T=n.get(U);T.__depthDisposeCallback&&T.__depthDisposeCallback();let nt=U.depthTexture;if(nt&&nt.renderTarget===U&&z(nt),U.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(T.__webglFramebuffer[gt]))for(let Y=0;Y<T.__webglFramebuffer[gt].length;Y++)i.deleteFramebuffer(T.__webglFramebuffer[gt][Y]);else i.deleteFramebuffer(T.__webglFramebuffer[gt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[gt])}else{if(Array.isArray(T.__webglFramebuffer))for(let gt=0;gt<T.__webglFramebuffer.length;gt++)i.deleteFramebuffer(T.__webglFramebuffer[gt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let gt=0;gt<T.__webglColorRenderbuffer.length;gt++)T.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[gt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Et=U.textures;for(let gt=0,Y=Et.length;gt<Y;gt++){let Q=n.get(Et[gt]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(Et[gt])}n.remove(U)}let L=0;function F(){L=0}function G(){return L}function it(U){L=U}function lt(){let U=L;return U>=r.maxTextures&&he("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+r.maxTextures),L+=1,U}function K(U){let T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.mipmapsAutoUpdate),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function vt(U,T){let nt=n.get(U);if(U.isVideoTexture&&ct(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&nt.__version!==U.version){let Et=U.image;if(Et===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(Et.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{Ie(nt,U,T);return}}else U.isExternalTexture&&(nt.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture,i.TEXTURE0+T)}function V(U,T){let nt=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&nt.__version!==U.version){Ie(nt,U,T);return}else U.isExternalTexture&&(nt.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,nt.__webglTexture,i.TEXTURE0+T)}function ut(U,T){let nt=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&nt.__version!==U.version){Ie(nt,U,T);return}e.bindTexture(i.TEXTURE_3D,nt.__webglTexture,i.TEXTURE0+T)}function ht(U,T){let nt=n.get(U);if(U.version>0&&nt.__version!==U.version){Oe(nt,U,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture,i.TEXTURE0+T)}let Mt={[ns]:i.REPEAT,[ir]:i.CLAMP_TO_EDGE,[Pc]:i.MIRRORED_REPEAT},$t={[An]:i.NEAREST,[T0]:i.NEAREST_MIPMAP_NEAREST,[Xa]:i.NEAREST_MIPMAP_LINEAR,[Be]:i.LINEAR,[ih]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},Rt={[P0]:i.NEVER,[kf]:i.ALWAYS,[I0]:i.LESS,[tl]:i.LEQUAL,[D0]:i.EQUAL,[Of]:i.GEQUAL,[L0]:i.GREATER,[N0]:i.NOTEQUAL};function le(U,T){if(T.type===ii&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Be||T.magFilter===ih||T.magFilter===Xa||T.magFilter===ni||T.minFilter===Be||T.minFilter===ih||T.minFilter===Xa||T.minFilter===ni)&&he("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,Mt[T.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,Mt[T.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,Mt[T.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,$t[T.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,$t[T.minFilter]),T.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,Rt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===An||T.minFilter!==Xa&&T.minFilter!==ni||T.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function re(U,T){let nt=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",R),C(T));let Et=T.source,gt=m.get(Et);gt===void 0&&(gt={},m.set(Et,gt));let Y=K(T);if(Y!==U.__cacheKey){gt[Y]===void 0&&(gt[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),gt[Y].usedTimes++;let Q=gt[U.__cacheKey];Q!==void 0&&(gt[U.__cacheKey].usedTimes--,Q.usedTimes===0&&O(T)),U.__cacheKey=Y,U.__webglTexture=gt[Y].texture}return nt}function Qt(U,T,nt){return Math.floor(Math.floor(U/nt)/T)}function Te(U,T,nt,Et){let Y=U.updateRanges;if(Y.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,nt,Et,T.data);else{Y.sort((N,J)=>N.start-J.start);let Q=0;for(let N=1;N<Y.length;N++){let J=Y[Q],j=Y[N],ft=J.start+J.count,dt=Qt(j.start,T.width,4),pt=Qt(J.start,T.width,4);j.start<=ft+1&&dt===pt&&Qt(j.start+j.count-1,T.width,4)===dt?J.count=Math.max(J.count,j.start+j.count-J.start):(++Q,Y[Q]=j)}Y.length=Q+1;let X=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let N=0,J=Y.length;N<J;N++){let j=Y[N],ft=Math.floor(j.start/4),dt=Math.ceil(j.count/4),pt=ft%T.width,kt=Math.floor(ft/T.width),ee=dt,_t=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,kt),e.texSubImage2D(i.TEXTURE_2D,0,pt,kt,ee,_t,nt,Et,T.data)}U.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,X),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function Ie(U,T,nt){let Et=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Et=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Et=i.TEXTURE_3D);let gt=re(U,T),Y=T.source;e.bindTexture(Et,U.__webglTexture,i.TEXTURE0+nt);let Q=n.get(Y);if(Y.version!==Q.__version||gt===!0){if(e.activeTexture(i.TEXTURE0+nt),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let _t=De.getPrimaries(De.workingColorSpace),Yt=T.colorSpace===Nr?null:De.getPrimaries(T.colorSpace),ne=T.colorSpace===Nr||_t===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let $=y(T.image,!1,r.maxTextureSize);$=At(T,$);let at=s.convert(T.format,T.colorSpace),N=s.convert(T.type),J=w(T.internalFormat,at,N,T.normalized,T.colorSpace,T.isVideoTexture);le(Et,T);let j,ft=T.mipmaps,dt=T.isVideoTexture!==!0,pt=Q.__version===void 0||gt===!0,kt=Y.dataReady,ee=M(T,$);if(T.isDepthTexture)J=_(T.format===Lr,T.type),pt&&(dt?e.texStorage2D(i.TEXTURE_2D,1,J,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,J,$.width,$.height,0,at,N,null));else if(T.isDataTexture)if(ft.length>0){dt&&pt&&e.texStorage2D(i.TEXTURE_2D,ee,J,ft[0].width,ft[0].height);for(let _t=0,Yt=ft.length;_t<Yt;_t++)j=ft[_t],dt?kt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,j.width,j.height,at,N,j.data):e.texImage2D(i.TEXTURE_2D,_t,J,j.width,j.height,0,at,N,j.data);T.generateMipmaps=!1}else dt?(pt&&e.texStorage2D(i.TEXTURE_2D,ee,J,$.width,$.height),kt&&Te(T,$,at,N)):e.texImage2D(i.TEXTURE_2D,0,J,$.width,$.height,0,at,N,$.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){dt&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,J,ft[0].width,ft[0].height,$.depth);for(let _t=0,Yt=ft.length;_t<Yt;_t++)if(j=ft[_t],T.format!==Hn)if(at!==null)if(dt){if(kt)if(T.layerUpdates.size>0){let ne=Wf(j.width,j.height,T.format,T.type);for(let Dt of T.layerUpdates){let Jt=j.data.subarray(Dt*ne/j.data.BYTES_PER_ELEMENT,(Dt+1)*ne/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,Dt,j.width,j.height,1,at,Jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,j.width,j.height,$.depth,at,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,J,j.width,j.height,$.depth,0,j.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?kt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,j.width,j.height,$.depth,at,N,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,J,j.width,j.height,$.depth,0,at,N,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{dt&&pt&&e.texStorage2D(i.TEXTURE_2D,ee,J,ft[0].width,ft[0].height);for(let _t=0,Yt=ft.length;_t<Yt;_t++)j=ft[_t],T.format!==Hn?at!==null?dt?kt&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,j.width,j.height,at,j.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,J,j.width,j.height,0,j.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?kt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,j.width,j.height,at,N,j.data):e.texImage2D(i.TEXTURE_2D,_t,J,j.width,j.height,0,at,N,j.data)}else if(T.isDataArrayTexture)if(dt){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,J,$.width,$.height,$.depth),kt)if(T.layerUpdates.size>0){let _t=Wf($.width,$.height,T.format,T.type);for(let Yt of T.layerUpdates){let ne=$.data.subarray(Yt*_t/$.data.BYTES_PER_ELEMENT,(Yt+1)*_t/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,$.width,$.height,1,at,N,ne)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,at,N,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,J,$.width,$.height,$.depth,0,at,N,$.data);else if(T.isData3DTexture)dt?(pt&&e.texStorage3D(i.TEXTURE_3D,ee,J,$.width,$.height,$.depth),kt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,at,N,$.data)):e.texImage3D(i.TEXTURE_3D,0,J,$.width,$.height,$.depth,0,at,N,$.data);else if(T.isFramebufferTexture){if(pt)if(dt)e.texStorage2D(i.TEXTURE_2D,ee,J,$.width,$.height);else{let _t=$.width,Yt=$.height;for(let ne=0;ne<ee;ne++)e.texImage2D(i.TEXTURE_2D,ne,J,_t,Yt,0,at,N,null),_t>>=1,Yt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let _t=i.canvas;if(_t.hasAttribute("layoutsubtree")||_t.setAttribute("layoutsubtree","true"),$.parentNode!==_t){_t.appendChild($),u.add(T),_t.onpaint=Yt=>{let ne=Yt.changedElements;for(let Dt of u)ne.includes(Dt.image)&&(Dt.needsUpdate=!0)},_t.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{let ne=i.RGBA,Dt=i.RGBA,Jt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ne,Dt,Jt,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ft.length>0){if(dt&&pt){let _t=qt(ft[0]);e.texStorage2D(i.TEXTURE_2D,ee,J,_t.width,_t.height)}for(let _t=0,Yt=ft.length;_t<Yt;_t++)j=ft[_t],dt?kt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,at,N,j):e.texImage2D(i.TEXTURE_2D,_t,J,at,N,j);T.generateMipmaps=!1}else if(dt){if(pt){let _t=qt($);e.texStorage2D(i.TEXTURE_2D,ee,J,_t.width,_t.height)}kt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,N,$)}else e.texImage2D(i.TEXTURE_2D,0,J,at,N,$);b(T)&&T.mipmapsAutoUpdate===!0&&v(Et),Q.__version=Y.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function Oe(U,T,nt){if(T.image.length!==6)return;let Et=re(U,T),gt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+nt);let Y=n.get(gt);if(gt.version!==Y.__version||Et===!0){e.activeTexture(i.TEXTURE0+nt);let Q=De.getPrimaries(De.workingColorSpace),X=T.colorSpace===Nr?null:De.getPrimaries(T.colorSpace),$=T.colorSpace===Nr||Q===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let at=T.isCompressedTexture||T.image[0].isCompressedTexture,N=T.image[0]&&T.image[0].isDataTexture,J=[];for(let Dt=0;Dt<6;Dt++)!at&&!N?J[Dt]=y(T.image[Dt],!0,r.maxCubemapSize):J[Dt]=N?T.image[Dt].image:T.image[Dt],J[Dt]=At(T,J[Dt]);let j=J[0],ft=s.convert(T.format,T.colorSpace),dt=s.convert(T.type),pt=w(T.internalFormat,ft,dt,T.normalized,T.colorSpace),kt=T.isVideoTexture!==!0,ee=Y.__version===void 0||Et===!0,_t=gt.dataReady,Yt=M(T,j);le(i.TEXTURE_CUBE_MAP,T);let ne;if(T.isDepthTexture){if(pt=_(T.format===Lr,T.type),ee)if(kt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,pt,j.width,j.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,pt,j.width,j.height,0,ft,dt,null)}else if(at){kt&&ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,pt,j.width,j.height);for(let Dt=0;Dt<6;Dt++){ne=J[Dt].mipmaps;for(let Jt=0;Jt<ne.length;Jt++){let ie=ne[Jt];T.format!==Hn?ft!==null?kt?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Jt,0,0,ie.width,ie.height,ft,ie.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Jt,pt,ie.width,ie.height,0,ie.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Jt,0,0,ie.width,ie.height,ft,dt,ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Jt,pt,ie.width,ie.height,0,ft,dt,ie.data)}}}else{if(ne=T.mipmaps,kt&&ee){ne.length>0&&Yt++;let Dt=qt(J[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,pt,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(N){kt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,J[Dt].width,J[Dt].height,ft,dt,J[Dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,pt,J[Dt].width,J[Dt].height,0,ft,dt,J[Dt].data);for(let Jt=0;Jt<ne.length;Jt++){let si=ne[Jt].image[Dt].image;kt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Jt+1,0,0,si.width,si.height,ft,dt,si.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Jt+1,pt,si.width,si.height,0,ft,dt,si.data)}}else{kt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,ft,dt,J[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,pt,ft,dt,J[Dt]);for(let Jt=0;Jt<ne.length;Jt++){let ie=ne[Jt];kt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Jt+1,0,0,ft,dt,ie.image[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Jt+1,pt,ft,dt,ie.image[Dt])}}}b(T)&&T.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Y.__version=gt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function Nt(U,T,nt,Et,gt,Y){let Q=s.convert(nt.format,nt.colorSpace),X=s.convert(nt.type),$=w(nt.internalFormat,Q,X,nt.normalized,nt.colorSpace),at=n.get(T),N=n.get(nt);if(N.__renderTarget=T,!at.__hasExternalTextures){let J=Math.max(1,T.width>>Y),j=Math.max(1,T.height>>Y);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,Y,$,J,j,T.depth,0,Q,X,null):e.texImage2D(gt,Y,$,J,j,0,Q,X,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),xt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,gt,N.__webglTexture,0,Gt(T)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Et,gt,N.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(U,T,nt){if(i.bindRenderbuffer(i.RENDERBUFFER,U),T.depthBuffer){let Et=T.depthTexture,gt=Et&&Et.isDepthTexture?Et.type:null,Y=_(T.stencilBuffer,gt),Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(T),Y,T.width,T.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(T),Y,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Y,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,U)}else{let Et=T.textures;for(let gt=0;gt<Et.length;gt++){let Y=Et[gt],Q=s.convert(Y.format,Y.colorSpace),X=s.convert(Y.type),$=w(Y.internalFormat,Q,X,Y.normalized,Y.colorSpace);xt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(T),$,T.width,T.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(T),$,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,$,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(U,T,nt){let Et=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let gt=n.get(T.depthTexture);gt.__renderTarget=T;let Y=Et?T.depthTexture.image[0]:T.depthTexture.image;(!gt.__webglTexture||Y.width!==T.width||Y.height!==T.height)&&(Y.width=T.width,Y.height=T.height,T.depthTexture.needsUpdate=!0),Et?ht(T.depthTexture,0):vt(T.depthTexture,0);let Q=gt.__webglTexture,X=Gt(T),$=Et?i.TEXTURE_CUBE_MAP_POSITIVE_X+nt:i.TEXTURE_2D,at=T.depthTexture.format===Lr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Rr)xt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,$,Q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,at,$,Q,0);else if(T.depthTexture.format===Lr)xt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,$,Q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,at,$,Q,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function we(U){let T=n.get(U),nt=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){let Et=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Et){let gt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Et.removeEventListener("dispose",gt)};Et.addEventListener("dispose",gt),T.__depthDisposeCallback=gt}T.__boundDepthTexture=Et}if(U.depthTexture&&!T.__autoAllocateDepthBuffer)if(nt)for(let Et=0;Et<6;Et++)Ce(T.__webglFramebuffer[Et],U,Et);else U.texture.mipmaps.length>0?Ce(T.__webglFramebuffer[0],U,0):Ce(T.__webglFramebuffer,U,0);else if(nt){T.__webglDepthbuffer=[];for(let Et=0;Et<6;Et++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Et]),T.__webglDepthbuffer[Et]===void 0)T.__webglDepthbuffer[Et]=i.createRenderbuffer(),ke(T.__webglDepthbuffer[Et],U,!1);else{let gt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=T.__webglDepthbuffer[Et];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,Y)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ke(T.__webglDepthbuffer,U,!1);else{let gt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,Y)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(U,T,nt){let Et=n.get(U);T!==void 0&&Nt(Et.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),nt!==void 0&&we(U)}function Ut(U){let T=U.texture,nt=n.get(U),Et=n.get(T);U.addEventListener("dispose",A),C(U);let gt=U.textures,Y=U.isWebGLCubeRenderTarget===!0,Q=gt.length>1;if(Q||(Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture()),Et.__version=T.version,o.memory.textures++),Y){nt.__webglFramebuffer=[];for(let X=0;X<6;X++)if(T.mipmaps.length>0){nt.__webglFramebuffer[X]=[];for(let $=0;$<T.mipmaps.length;$++)nt.__webglFramebuffer[X][$]=i.createFramebuffer()}else nt.__webglFramebuffer[X]=i.createFramebuffer()}else{if(T.mipmaps.length>0){nt.__webglFramebuffer=[];for(let X=0;X<T.mipmaps.length;X++)nt.__webglFramebuffer[X]=i.createFramebuffer()}else nt.__webglFramebuffer=i.createFramebuffer();if(Q)for(let X=0,$=gt.length;X<$;X++){let at=n.get(gt[X]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&xt(U)===!1){nt.__webglMultisampledFramebuffer=i.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let X=0;X<gt.length;X++){let $=gt[X];nt.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,nt.__webglColorRenderbuffer[X]);let at=s.convert($.format,$.colorSpace),N=s.convert($.type),J=w($.internalFormat,at,N,$.normalized,$.colorSpace,U.isXRRenderTarget===!0),j=Gt(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,J,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,nt.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(nt.__webglDepthRenderbuffer=i.createRenderbuffer(),ke(nt.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,Et.__webglTexture),le(i.TEXTURE_CUBE_MAP,T);for(let X=0;X<6;X++)if(T.mipmaps.length>0)for(let $=0;$<T.mipmaps.length;$++)Nt(nt.__webglFramebuffer[X][$],U,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,$);else Nt(nt.__webglFramebuffer[X],U,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);b(T)?v(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Q){for(let X=0,$=gt.length;X<$;X++){let at=gt[X],N=n.get(at),J=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(J=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,N.__webglTexture),le(J,at),Nt(nt.__webglFramebuffer,U,at,i.COLOR_ATTACHMENT0+X,J,0),b(at)&&v(J)}e.unbindTexture()}else{let X=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(X=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(X,Et.__webglTexture),le(X,T),T.mipmaps.length>0)for(let $=0;$<T.mipmaps.length;$++)Nt(nt.__webglFramebuffer[$],U,T,i.COLOR_ATTACHMENT0,X,$);else Nt(nt.__webglFramebuffer,U,T,i.COLOR_ATTACHMENT0,X,0);b(T)?v(X):T.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&we(U)}function H(U){let T=U.textures;for(let nt=0,Et=T.length;nt<Et;nt++){let gt=T[nt];if(b(gt)&&gt.mipmapsAutoUpdate===!0){let Y=E(U),Q=n.get(gt).__webglTexture;e.bindTexture(Y,Q),v(Y),e.unbindTexture()}}}let Wt=[];function Ct(U){if(U.samples>0){if(xt(U)===!1){let T=U.textures,nt=U.width,Et=U.height,gt=i.COLOR_BUFFER_BIT,Y=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=n.get(U),X=T.length>1;if(X)for(let at=0;at<T.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Q.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglFramebuffer);for(let at=0;at<T.length;at++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Q.__webglColorRenderbuffer[at]);let N=n.get(T[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,nt,Et,0,0,nt,Et,gt,i.NEAREST),l===!0&&(Wt.length=0,Wt.push(i.COLOR_ATTACHMENT0+at),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Wt.push(Y),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let at=0;at<T.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,Q.__webglColorRenderbuffer[at]);let N=n.get(T[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,N,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let T=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Gt(U){return Math.min(r.maxSamples,U.samples)}function xt(U){let T=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ct(U){let T=o.render.frame;h.get(U)!==T&&(h.set(U,T),U.update())}function At(U,T){let nt=U.colorSpace,Et=U.format,gt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||nt!==Ma&&nt!==Nr&&(De.getTransfer(nt)===Ve?(Et!==Hn||gt!==Bn)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xe("WebGLTextures: Unsupported texture color space:",nt)),T}function qt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=lt,this.resetTextureUnits=F,this.getTextureUnits=G,this.setTextureUnits=it,this.setTexture2D=vt,this.setTexture2DArray=V,this.setTexture3D=ut,this.setTextureCube=ht,this.rebindTextures=It,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=xt,this.dispose=D}function dM(i,t){function e(n,r=Nr){let s,o=De.getTransfer(r);if(n===Bn)return i.UNSIGNED_BYTE;if(n===sh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Df)return i.BYTE;if(n===Lf)return i.SHORT;if(n===Lo)return i.UNSIGNED_SHORT;if(n===rh)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===en)return i.HALF_FLOAT;if(n===Ff)return i.ALPHA;if(n===zf)return i.RGB;if(n===Hn)return i.RGBA;if(n===Rr)return i.DEPTH_COMPONENT;if(n===Lr)return i.DEPTH_STENCIL;if(n===cr)return i.RED;if(n===ah)return i.RED_INTEGER;if(n===Ni)return i.RG;if(n===lh)return i.RG_INTEGER;if(n===ch)return i.RGBA_INTEGER;if(n===Ya||n===$a||n===Za||n===Ka)if(o===Ve)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ya)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ya)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$a)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Za)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ka)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hh||n===uh||n===fh||n===dh)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===hh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ph||n===mh||n===gh||n===xh||n===vh||n===Ja||n===yh)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ph||n===mh)return o===Ve?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===gh)return o===Ve?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===xh)return s.COMPRESSED_R11_EAC;if(n===vh)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Ja)return s.COMPRESSED_RG11_EAC;if(n===yh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_h||n===bh||n===Mh||n===wh||n===Sh||n===Eh||n===Th||n===Ah||n===Rh||n===Ch||n===Ph||n===Ih||n===Dh||n===Lh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===_h)return o===Ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bh)return o===Ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mh)return o===Ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wh)return o===Ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sh)return o===Ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Eh)return o===Ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Th)return o===Ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ah)return o===Ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rh)return o===Ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ch)return o===Ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ph)return o===Ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ih)return o===Ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dh)return o===Ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lh)return o===Ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nh||n===Uh||n===Fh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Nh)return o===Ve?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zh||n===Oh||n===ja||n===kh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===zh)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Oh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ja)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var pM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mM=`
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

}`,Qf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new La(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new be({vertexShader:pM,fragmentShader:mM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new ka(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},td=class extends rr{constructor(t,e){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,m=null,x=null,p=typeof XRWebGLBinding<"u",d=new Qf,g={},y=e.getContextAttributes(),b=null,v=null,E=[],w=[],_=new se,M=null,C=null,P=new qn;P.viewport=new Ne;let R=new qn;R.viewport=new Ne;let A=[P,R],z=new Qc,I=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let vt=E[K];return vt===void 0&&(vt=new bo,E[K]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(K){let vt=E[K];return vt===void 0&&(vt=new bo,E[K]=vt),vt.getGripSpace()},this.getHand=function(K){let vt=E[K];return vt===void 0&&(vt=new bo,E[K]=vt),vt.getHandSpace()};function B(K){let vt=w.indexOf(K.inputSource);if(vt===-1)return;let V=E[vt];V!==void 0&&(V.update(K.inputSource,K.frame,c||o),V.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",st);for(let K=0;K<E.length;K++){let vt=w[K];vt!==null&&(w[K]=null,E[K].disconnect(vt))}I=null,D=null,d.reset();for(let K in g)delete g[K];if(t.setRenderTarget(b),m=null,f=null,u=null,r=null,v=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),C!==null){let K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u===null&&p&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(b=t.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",O),r.addEventListener("inputsourceschange",st),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let V=null,ut=null,ht=null;y.depth&&(ht=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,V=y.stencil?Lr:Rr,ut=y.stencil?zs:wi);let Mt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Mt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new on(f.textureWidth,f.textureHeight,{format:Hn,type:Bn,depthTexture:new Xi(f.textureWidth,f.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let V={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,V),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new on(m.framebufferWidth,m.framebufferHeight,{format:Hn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),lt.setContext(r),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function st(K){for(let vt=0;vt<K.removed.length;vt++){let V=K.removed[vt],ut=w.indexOf(V);ut>=0&&(w[ut]=null,E[ut].disconnect(V))}for(let vt=0;vt<K.added.length;vt++){let V=K.added[vt],ut=w.indexOf(V);if(ut===-1){for(let Mt=0;Mt<E.length;Mt++)if(Mt>=w.length){w.push(V),ut=Mt;break}else if(w[Mt]===null){w[Mt]=V,ut=Mt;break}if(ut===-1)break}let ht=E[ut];ht&&ht.connect(V)}}function L(K,vt){vt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(vt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let vt=K.near,V=K.far;d.texture!==null&&(d.depthNear>0&&(vt=d.depthNear),d.depthFar>0&&(V=d.depthFar)),z.near=R.near=P.near=vt,z.far=R.far=P.far=V,(I!==z.near||D!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),I=z.near,D=z.far),z.layers.mask=K.layers.mask|6,P.layers.mask=z.layers.mask&-5,R.layers.mask=z.layers.mask&-3;let ut=K.parent,ht=z.cameras;L(z,ut);for(let Mt=0;Mt<ht.length;Mt++)L(ht[Mt],ut);z.projectionMatrix.copy(P.projectionMatrix),z.projectionMatrixInverse.copy(P.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),F(K,z,ut)};function F(K,vt,V){V===null?K.matrix.copy(vt.matrixWorld):(K.matrix.copy(V.matrixWorld),K.matrix.invert(),K.matrix.multiply(vt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(vt.projectionMatrix),K.projectionMatrixInverse.copy(vt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Dc*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(z)},this.getCameraTexture=function(K){return g[K]};let G=null;function it(K,vt){if(h=vt.getViewerPose(c||o),x=vt,h!==null){let V=h.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let ut=!1;V.length!==z.cameras.length&&(z.cameras.length=0,ut=!0);for(let Rt=0;Rt<V.length;Rt++){let le=V[Rt],re=null;if(m!==null)re=m.getViewport(le);else{let Te=u.getViewSubImage(f,le);re=Te.viewport,Rt===0&&(t.setRenderTargetTextures(v,Te.colorTexture,Te.depthStencilTexture),t.setRenderTarget(v))}let Qt=A[Rt];Qt===void 0&&(Qt=new qn,Qt.layers.enable(Rt),Qt.viewport=new Ne,A[Rt]=Qt),Qt.matrix.fromArray(le.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(le.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(re.x,re.y,re.width,re.height),Rt===0&&(z.matrix.copy(Qt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ut===!0&&z.cameras.push(Qt)}let ht=r.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&p){u=n.getBinding();let Rt=u.getDepthInformation(V[0]);Rt&&Rt.isValid&&Rt.texture&&d.init(Rt,r.renderState)}if(ht&&ht.includes("camera-access")&&p){t.state.unbindTexture(),u=n.getBinding();for(let Rt=0;Rt<V.length;Rt++){let le=V[Rt].camera;if(le){let re=g[le];re||(re=new La,g[le]=re);let Qt=u.getCameraImage(le);re.sourceTexture=Qt}}}}for(let V=0;V<E.length;V++){let ut=w[V],ht=E[V];ut!==null&&ht!==void 0&&ht.update(ut,vt,c||o)}G&&G(K,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),x=null}let lt=new gm;lt.setAnimationLoop(it),this.setAnimationLoop=function(K){G=K},this.dispose=function(){}}},gM=new ae,Tm=new de;Tm.set(-1,0,0,0,1,0,0,0,1);function xM(i,t){function e(d,g){d.matrixAutoUpdate===!0&&d.updateMatrix(),g.value.copy(d.matrix)}function n(d,g){g.color.getRGB(d.fogColor.value,Hf(i)),g.isFog?(d.fogNear.value=g.near,d.fogFar.value=g.far):g.isFogExp2&&(d.fogDensity.value=g.density)}function r(d,g,y,b,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(d,g):g.isMeshLambertMaterial?(s(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(d,g),u(d,g)):g.isMeshPhongMaterial?(s(d,g),h(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(d,g),f(d,g),g.isMeshPhysicalMaterial&&m(d,g,v)):g.isMeshMatcapMaterial?(s(d,g),x(d,g)):g.isMeshDepthMaterial?s(d,g):g.isMeshDistanceMaterial?(s(d,g),p(d,g)):g.isMeshNormalMaterial?s(d,g):g.isLineBasicMaterial?(o(d,g),g.isLineDashedMaterial&&a(d,g)):g.isPointsMaterial?l(d,g,y,b):g.isSpriteMaterial?c(d,g):g.isShadowMaterial?(d.color.value.copy(g.color),d.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(d,g){d.opacity.value=g.opacity,g.color&&d.diffuse.value.copy(g.color),g.emissive&&d.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.bumpMap&&(d.bumpMap.value=g.bumpMap,e(g.bumpMap,d.bumpMapTransform),d.bumpScale.value=g.bumpScale,g.side===Rn&&(d.bumpScale.value*=-1)),g.normalMap&&(d.normalMap.value=g.normalMap,e(g.normalMap,d.normalMapTransform),d.normalScale.value.copy(g.normalScale),g.side===Rn&&d.normalScale.value.negate()),g.displacementMap&&(d.displacementMap.value=g.displacementMap,e(g.displacementMap,d.displacementMapTransform),d.displacementScale.value=g.displacementScale,d.displacementBias.value=g.displacementBias),g.emissiveMap&&(d.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,d.emissiveMapTransform)),g.specularMap&&(d.specularMap.value=g.specularMap,e(g.specularMap,d.specularMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest);let y=t.get(g),b=y.envMap,v=y.envMapRotation;b&&(d.envMap.value=b,d.envMapRotation.value.setFromMatrix4(gM.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Tm),d.reflectivity.value=g.reflectivity,d.ior.value=g.ior,d.refractionRatio.value=g.refractionRatio),g.lightMap&&(d.lightMap.value=g.lightMap,d.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,d.lightMapTransform)),g.aoMap&&(d.aoMap.value=g.aoMap,d.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,d.aoMapTransform))}function o(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform))}function a(d,g){d.dashSize.value=g.dashSize,d.totalSize.value=g.dashSize+g.gapSize,d.scale.value=g.scale}function l(d,g,y,b){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.size.value=g.size*y,d.scale.value=b*.5,g.map&&(d.map.value=g.map,e(g.map,d.uvTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function c(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.rotation.value=g.rotation,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function h(d,g){d.specular.value.copy(g.specular),d.shininess.value=Math.max(g.shininess,1e-4)}function u(d,g){g.gradientMap&&(d.gradientMap.value=g.gradientMap)}function f(d,g){d.metalness.value=g.metalness,g.metalnessMap&&(d.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,d.metalnessMapTransform)),d.roughness.value=g.roughness,g.roughnessMap&&(d.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,d.roughnessMapTransform)),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)}function m(d,g,y){d.ior.value=g.ior,g.diffuseRoughness>0&&(d.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),g.sheen>0&&(d.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),d.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(d.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,d.sheenColorMapTransform)),g.sheenRoughnessMap&&(d.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,d.sheenRoughnessMapTransform))),g.clearcoat>0&&(d.clearcoat.value=g.clearcoat,d.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(d.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,d.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(d.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Rn&&d.clearcoatNormalScale.value.negate())),g.dispersion>0&&(d.dispersion.value=g.dispersion),g.retroreflectivity>0&&(d.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(d.iridescence.value=g.iridescence,d.iridescenceIOR.value=g.iridescenceIOR,d.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(d.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,d.iridescenceMapTransform)),g.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),g.transmission>0&&(d.transmission.value=g.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(d.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,d.transmissionMapTransform)),d.thickness.value=g.thickness,g.thicknessMap&&(d.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=g.attenuationDistance,d.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(d.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(d.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=g.specularIntensity,d.specularColor.value.copy(g.specularColor),g.specularColorMap&&(d.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,d.specularColorMapTransform)),g.specularIntensityMap&&(d.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,d.specularIntensityMapTransform))}function x(d,g){g.matcap&&(d.matcap.value=g.matcap)}function p(d,g){let y=t.get(g).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function vM(i,t,e,n){let r={},s={};function o(y,b){let v=b.program;n.uniformBlockBinding(y,v,r[y.id])}function a(y,b){let v=r[y.id];v===void 0&&(x(y),v=l(y),r[y.id]=v,y.addEventListener("dispose",d));let E=b.program;n.updateUBOMapping(y,E);let w=t.render.frame;s[y.id]!==w&&(c(y),s[y.id]=w)}function l(y){let b=i.createBuffer(),v=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(y){let b=r[y.id],v=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,_=v.length;w<_;w++){let M=v[w];if(Array.isArray(M))for(let C=0,P=M.length;C<P;C++)h(M[C],w,C,E);else h(M,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,b,v,E){if(f(y,b,v,E)===!0){let w=y.__offset,_=y.value;if(Array.isArray(_)){let M=0;for(let C=0;C<_.length;C++){let P=_[C],R=p(P,!0);u(P,y.__data,M),M+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function u(y,b,v){typeof y=="number"||typeof y=="boolean"?b[v]=y:y.isMatrix3?(b[v]=y.elements[0],b[v+1]=y.elements[1],b[v+2]=y.elements[2],b[v+3]=0,b[v+4]=y.elements[3],b[v+5]=y.elements[4],b[v+6]=y.elements[5],b[v+7]=0,b[v+8]=y.elements[6],b[v+9]=y.elements[7],b[v+10]=y.elements[8],b[v+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-v),v):y.toArray(b,v)}function f(y,b,v,E){let w=y.value,_=b+"_"+v;if(Array.isArray(w)){E[_]===void 0&&(E[_]=[]);let M=E[_],C=!1;for(let P=0;P<w.length;P++)m(w[P],M,P)===!0&&(C=!0);return C}return m(w,E,_)}function m(y,b,v){if(b[v]===void 0)return typeof y=="number"||typeof y=="boolean"?b[v]=y:ArrayBuffer.isView(y)?b[v]=y.slice():b[v]=y.clone(),!0;{let E=b[v];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return b[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function x(y){let b=y.uniforms,v=0,E=16;for(let _=0,M=b.length;_<M;_++){let C=Array.isArray(b[_])?b[_]:[b[_]];for(let P=0,R=C.length;P<R;P++){let A=C[P],z=Array.isArray(A.value)?A.value:[A.value],I=Array.isArray(b[_])||Array.isArray(A.value),D=v;for(let O=0,st=z.length;O<st;O++){let L=z[O],F=p(L,I),G=v%E,it=G%F.boundary,lt=G+it;v+=it,lt!==0&&E-lt<F.storage&&(v+=E-lt),O===0&&(D=v),v+=F.storage}let B=A.type==="int"?Int32Array:A.type==="uint"?Uint32Array:Float32Array;A.__data=new B((v-D)/Float32Array.BYTES_PER_ELEMENT),A.__offset=D}}let w=v%E;return w>0&&(v+=E-w),y.__size=v,y.__cache={},this}function p(y,b){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):he("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function d(y){let b=y.target;b.removeEventListener("dispose",d),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function g(){for(let y in r)i.deleteBuffer(r[y]);r={},s={}}return{bind:o,update:a,dispose:g}}var yM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hr=null;function _M(){return hr===null&&(hr=new an(yM,16,16,Ni,en),hr.name="DFG_LUT",hr.minFilter=Be,hr.magFilter=Be,hr.wrapS=ir,hr.wrapT=ir,hr.generateMipmaps=!1,hr.needsUpdate=!0),hr}var sl=class{constructor(t={}){let{canvas:e=U0(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:m=Bn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let p=m,d=new Set([ch,lh,ah]),g=new Set([Bn,wi,Lo,zs,sh,oh]),y=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},E=null,w=null,_=[],M=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=lr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,R=!1,A=null,z=null,I=null,D=null;this._outputColorSpace=xi;let B=0,O=0,st=null,L=-1,F=null,G=new Ne,it=new Ne,lt=null,K=new Pt(0),vt=0,V=e.width,ut=e.height,ht=1,Mt=null,$t=null,Rt=new Ne(0,0,V,ut),le=new Ne(0,0,V,ut),re=!1,Qt=new or,Te=new Fc,Ie=!1,Oe=!1,Nt=new ae,ke=new q,Ce=new Ne,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},It=!1;function Ut(){return st===null?ht:1}let H=n;function Wt(S,k){return e.getContext(S,k)}let Ct,Gt,xt,ct,At,qt,U,T,nt,Et,gt,Y,Q,X,$,at,N,J,j,ft,dt,pt,kt;try{let S={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",ne,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),H===null){let k="webgl2";if(H=Wt(k,S),H===null)throw Wt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(S){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),xe("WebGLRenderer: "+S.message),S}function ee(){Ct=new I_(H),Ct.init(),dt=new dM(H,Ct),Gt=new __(H,Ct,t,dt),xt=new uM(H,Ct),Gt.reversedDepthBuffer&&f&&xt.buffers.depth.setReversed(!0),z=H.createFramebuffer(),I=H.createFramebuffer(),D=H.createFramebuffer(),ct=new N_(H),At=new Jb,qt=new fM(H,Ct,xt,At,Gt,dt,ct),U=new P_(P),T=new Fv(H),pt=new v_(H,T),nt=new D_(H,T,ct,pt),Et=new F_(H,nt,T,pt,ct),J=new U_(H,Gt,qt),$=new b_(At),gt=new Kb(P,U,Ct,Gt,pt,$),Y=new xM(P,At),Q=new Qb,X=new sM(Ct),N=new x_(P,U,xt,Et,x,l),at=new hM(P,Et,Gt),kt=new vM(H,ct,Gt,xt),j=new y_(H,Ct,ct),ft=new L_(H,Ct,ct),ct.programs=gt.programs,P.capabilities=Gt,P.extensions=Ct,P.properties=At,P.renderLists=Q,P.shadowMap=at,P.state=xt,P.info=ct}p!==Bn&&(C=new O_(p,e.width,e.height,a,r,s));let _t=new td(P,H);this.xr=_t,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let S=Ct.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ct.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(S){S!==void 0&&(ht=S,this.setSize(V,ut,!1))},this.getSize=function(S){return S.set(V,ut)},this.setSize=function(S,k,rt=!0){if(_t.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}V=S,ut=k,e.width=Math.floor(S*ht),e.height=Math.floor(k*ht),rt===!0&&(e.style.width=S+"px",e.style.height=k+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(V*ht,ut*ht).floor()},this.setDrawingBufferSize=function(S,k,rt){V=S,ut=k,ht=rt,e.width=Math.floor(S*rt),e.height=Math.floor(k*rt),this.setViewport(0,0,S,k)},this.setEffects=function(S){if(p===Bn){xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let k=0;k<S.length;k++)if(S[k].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(G)},this.getViewport=function(S){return S.copy(Rt)},this.setViewport=function(S,k,rt,Z){S.isVector4?Rt.set(S.x,S.y,S.z,S.w):Rt.set(S,k,rt,Z),xt.viewport(G.copy(Rt).multiplyScalar(Ut()).round())},this.getScissor=function(S){return S.copy(le)},this.setScissor=function(S,k,rt,Z){S.isVector4?le.set(S.x,S.y,S.z,S.w):le.set(S,k,rt,Z),xt.scissor(it.copy(le).multiplyScalar(Ut()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(S){xt.setScissorTest(re=S)},this.setOpaqueSort=function(S){Mt=S},this.setTransparentSort=function(S){$t=S},this.getClearColor=function(S){return S.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(S=!0,k=!0,rt=!0){let Z=0;if(S){let et=!1;if(st!==null){let bt=st.texture.format;et=d.has(bt)}if(et){let bt=st.texture.type,Lt=g.has(bt),yt=N.getClearColor(),Tt=N.getClearAlpha(),zt=yt.r,jt=yt.g,fe=yt.b;Lt?(y[0]=zt,y[1]=jt,y[2]=fe,y[3]=Tt,H.clearBufferuiv(H.COLOR,0,y)):(b[0]=zt,b[1]=jt,b[2]=fe,b[3]=Tt,H.clearBufferiv(H.COLOR,0,b))}else Z|=H.COLOR_BUFFER_BIT}k&&(Z|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(Z|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&H.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),A=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),N.dispose(),Q.dispose(),X.dispose(),qt.dispose(),At.dispose(),U.dispose(),Et.dispose(),nt.dispose(),pt.dispose(),kt.dispose(),gt.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",xr),_t.removeEventListener("sessionend",hn),Ln.stop()};function Yt(S){S.preventDefault(),Ea("WebGLRenderer: Context Lost."),R=!0}function ne(){Ea("WebGLRenderer: Context Restored."),R=!1;let S=ct.autoReset,k=at.enabled,rt=at.autoUpdate,Z=at.needsUpdate,et=at.type;ee(),ct.autoReset=S,at.enabled=k,at.autoUpdate=rt,at.needsUpdate=Z,at.type=et}function Dt(S){xe("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Jt(S){let k=S.target;k.removeEventListener("dispose",Jt),ie(k)}function ie(S){si(S),At.remove(S)}function si(S){let k=At.get(S).programs;k!==void 0&&(k.forEach(function(rt){gt.releaseProgram(rt)}),S.isShaderMaterial&&gt.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,rt,Z,et,bt){k===null&&(k=we);let Lt=et.isMesh&&et.matrixWorld.determinantAffine()<0,yt=Ft(S,k,rt,Z,et);xt.setMaterial(Z,Lt);let Tt=rt.index,zt=1;if(Z.wireframe===!0){if(Tt=nt.getWireframeAttribute(rt),Tt===void 0)return;zt=2}let jt=rt.drawRange,fe=rt.attributes.position,Kt=jt.start*zt,_e=(jt.start+jt.count)*zt;bt!==null&&(Kt=Math.max(Kt,bt.start*zt),_e=Math.min(_e,(bt.start+bt.count)*zt)),Tt!==null?(Kt=Math.max(Kt,0),_e=Math.min(_e,Tt.count)):fe!=null&&(Kt=Math.max(Kt,0),_e=Math.min(_e,fe.count));let Ot=_e-Kt;if(Ot<0||Ot===1/0)return;pt.setup(et,Z,yt,rt,Tt);let te,ge=j;if(Tt!==null&&(te=T.get(Tt),ge=ft,ge.setIndex(te)),et.isMesh)Z.wireframe===!0?(xt.setLineWidth(Z.wireframeLinewidth*Ut()),ge.setMode(H.LINES)):ge.setMode(H.TRIANGLES);else if(et.isLine){let Ge=Z.linewidth;Ge===void 0&&(Ge=1),xt.setLineWidth(Ge*Ut()),et.isLineSegments?ge.setMode(H.LINES):et.isLineLoop?ge.setMode(H.LINE_LOOP):ge.setMode(H.LINE_STRIP)}else et.isPoints?ge.setMode(H.POINTS):et.isSprite&&ge.setMode(H.TRIANGLES);if(et.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))ge.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let Ge=et._multiDrawStarts,Xt=et._multiDrawCounts,pn=et._multiDrawCount,Re=Tt?T.get(Tt).bytesPerElement:1,Fn=At.get(Z).currentProgram.getUniforms();for(let Se=0;Se<pn;Se++)Fn.setValue(H,"_gl_DrawID",Se),ge.render(Ge[Se]/Re,Xt[Se])}else if(et.isInstancedMesh)ge.renderInstances(Kt,Ot,et.count);else if(rt.isInstancedBufferGeometry){let Ge=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Xt=Math.min(rt.instanceCount,Ge);ge.renderInstances(Kt,Ot,Xt)}else ge.render(Kt,Ot)};function Ts(S,k,rt,Z){A!==null&&S.isNodeMaterial&&A.setObject(Z,S),Ie===!0&&$.setState(S,rt,!1),S.transparent===!0&&S.side===Fe&&S.forceSinglePass===!1?(S.side=Rn,S.needsUpdate=!0,W(S,k,Z),S.side=$i,S.needsUpdate=!0,W(S,k,Z),S.side=Fe):W(S,k,Z)}this.compile=function(S,k,rt=null){rt===null&&(rt=S),A!==null&&A.renderStart(S,k,rt),w=X.get(rt),w.init(k),M.push(w),rt.traverseVisible(function(et){et.isLight&&et.layers.test(k.layers)&&(w.pushLight(et),et.castShadow&&w.pushShadow(et))}),S!==rt&&S.traverseVisible(function(et){et.isLight&&et.layers.test(k.layers)&&(w.pushLight(et),et.castShadow&&w.pushShadow(et))}),w.setupLights(),A!==null&&A.updateLights(w.state.lightsArray),Oe=this.localClippingEnabled,Ie=$.init(this.clippingPlanes,Oe),Ie===!0&&$.setGlobalState(this.clippingPlanes,k),A!==null&&at.render(w.state.shadowsArray,rt,k);let Z=new Set;return S.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let bt=et.material;if(bt)if(Array.isArray(bt))for(let Lt=0;Lt<bt.length;Lt++){let yt=bt[Lt];Ts(yt,rt,k,et),Z.add(yt)}else Ts(bt,rt,k,et),Z.add(bt)}),w=M.pop(),A!==null&&A.renderEnd(),Z},this.compileAsync=function(S,k,rt=null){let Z=this.compile(S,k,rt);return new Promise(et=>{function bt(){if(Z.forEach(function(Lt){let Tt=At.get(Lt).currentProgram;(Tt===void 0||Tt.isReady())&&Z.delete(Lt)}),Z.size===0){et(S);return}setTimeout(bt,10)}Ct.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let jn=null;function oi(S){jn&&jn(S)}function xr(){Ln.stop()}function hn(){Ln.start()}let Ln=new gm;Ln.setAnimationLoop(oi),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(S){jn=S,_t.setAnimationLoop(S),S===null?Ln.stop():Ln.start()},_t.addEventListener("sessionstart",xr),_t.addEventListener("sessionend",hn),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;A!==null&&A.renderStart(S,k);let rt=_t.enabled===!0&&_t.isPresenting===!0,Z=C!==null&&(st===null||rt)&&C.begin(P,st);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(k),k=_t.getCamera()),S.isScene===!0&&S.onBeforeRender(P,S,k,st),w=X.get(S,M.length),w.init(k),w.state.textureUnits=qt.getTextureUnits(),M.push(w),Nt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Te.setFromArrayCamera(k):Qt.setFromProjectionMatrix(Nt,Ii,k.reversedDepth),Oe=this.localClippingEnabled,Ie=$.init(this.clippingPlanes,Oe),E=Q.get(S,_.length),E.init(),_.push(E),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let Lt=P.xr.getDepthSensingMesh();Lt!==null&&Ai(Lt,k,-1/0,P.sortObjects)}Ai(S,k,0,P.sortObjects),E.finish(),A!==null&&A.updateLights(w.state.lightsArray),P.sortObjects===!0&&E.sort(Mt,$t),It=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,It&&N.addToRenderList(E,S),this.info.autoReset===!0&&this.info.reset(),Ie===!0&&$.beginShadows();let et=w.state.shadowsArray;if(at.render(et,S,k),Ie===!0&&$.endShadows(),(Z&&C.hasRenderPass())===!1){let Lt=E.opaque,yt=E.transmissive;if(w.setupLights(),k.isArrayCamera){let Tt=k.cameras;if(yt.length>0)for(let zt=0,jt=Tt.length;zt<jt;zt++){let fe=Tt[zt];Zr(Lt,yt,S,fe)}It&&N.render(S);for(let zt=0,jt=Tt.length;zt<jt;zt++){let fe=Tt[zt];$r(E,S,fe,fe.viewport)}}else yt.length>0&&Zr(Lt,yt,S,k),It&&N.render(S),$r(E,S,k)}st!==null&&O===0&&(qt.updateMultisampleRenderTarget(st),qt.updateRenderTargetMipmap(st)),Z&&C.end(P),S.isScene===!0&&S.onAfterRender(P,S,k),pt.resetDefaultState(),L=-1,F=null,M.pop(),M.length>0?(w=M[M.length-1],qt.setTextureUnits(w.state.textureUnits),Ie===!0&&$.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,A!==null&&A.renderEnd()};function Ai(S,k,rt,Z){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)rt=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){let Lt=k.isArrayCamera?Te:Qt;if(!S.frustumCulled||S.intersectsFrustum(Lt)){Z&&Ce.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Nt);let yt=Et.update(S),Tt=S.material;Tt.visible&&E.push(S,yt,Tt,rt,Ce.z,null,k)}}else if(S.isMesh||S.isLine||S.isPoints){let Lt=k.isArrayCamera?Te:Qt;if(!S.frustumCulled||S.intersectsFrustum(Lt)){let yt=Et.update(S),Tt=S.material;if(Z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ce.copy(S.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ce.copy(yt.boundingSphere.center)),Ce.applyMatrix4(S.matrixWorld).applyMatrix4(Nt)),Array.isArray(Tt)){let zt=yt.groups;for(let jt=0,fe=zt.length;jt<fe;jt++){let Kt=zt[jt],_e=Tt[Kt.materialIndex];_e&&_e.visible&&E.push(S,yt,_e,rt,Ce.z,Kt,k)}}else Tt.visible&&E.push(S,yt,Tt,rt,Ce.z,null,k)}}}let bt=S.children;for(let Lt=0,yt=bt.length;Lt<yt;Lt++)Ai(bt[Lt],k,rt,Z)}function $r(S,k,rt,Z){let{opaque:et,transmissive:bt,transparent:Lt}=S;w.setupLightsView(rt),Ie===!0&&$.setGlobalState(P.clippingPlanes,rt),Z&&xt.viewport(G.copy(Z)),et.length>0&&Ri(et,k,rt),bt.length>0&&Ri(bt,k,rt),Lt.length>0&&Ri(Lt,k,rt),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Zr(S,k,rt,Z){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Z.id]===void 0){let Kt=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Z.id]=new on(1,1,{generateMipmaps:!0,type:Kt?en:Bn,minFilter:ni,samples:Math.max(4,Gt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:De.workingColorSpace})}let bt=w.state.transmissionRenderTarget[Z.id],Lt=Z.viewport||G;bt.setSize(Lt.z*P.transmissionResolutionScale,Lt.w*P.transmissionResolutionScale);let yt=P.getRenderTarget(),Tt=P.getActiveCubeFace(),zt=P.getActiveMipmapLevel();P.setRenderTarget(bt),P.getClearColor(K),vt=P.getClearAlpha(),vt<1&&P.setClearColor(16777215,.5),P.clear(),It&&N.render(rt);let jt=P.toneMapping;P.toneMapping=lr;let fe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),w.setupLightsView(Z),Ie===!0&&$.setGlobalState(P.clippingPlanes,Z),Ri(S,rt,Z),qt.updateMultisampleRenderTarget(bt),qt.updateRenderTargetMipmap(bt),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let _e=0,Ot=k.length;_e<Ot;_e++){let te=k[_e],{object:ge,geometry:Ge,material:Xt,group:pn}=te;if(Xt.side===Fe&&ge.layers.test(Z.layers)){let Re=Xt.side;Xt.side=Rn,Xt.needsUpdate=!0,Ci(ge,rt,Z,Ge,Xt,pn),Xt.side=Re,Xt.needsUpdate=!0,Kt=!0}}Kt===!0&&(qt.updateMultisampleRenderTarget(bt),qt.updateRenderTargetMipmap(bt))}P.setRenderTarget(yt,Tt,zt),P.setClearColor(K,vt),fe!==void 0&&(Z.viewport=fe),P.toneMapping=jt}function Ri(S,k,rt){let Z=k.isScene===!0?k.overrideMaterial:null;for(let et=0,bt=S.length;et<bt;et++){let Lt=S[et],{object:yt,geometry:Tt,group:zt}=Lt,jt=Lt.material;jt.allowOverride===!0&&Z!==null&&(jt=Z),yt.layers.test(rt.layers)&&Ci(yt,k,rt,Tt,jt,zt)}}function Ci(S,k,rt,Z,et,bt){A!==null&&et.isNodeMaterial&&A.setObject(S,et),S.onBeforeRender(P,k,rt,Z,et,bt),S.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),et.onBeforeRender(P,k,rt,Z,S,bt),et.transparent===!0&&et.side===Fe&&et.forceSinglePass===!1?(et.side=Rn,et.needsUpdate=!0,P.renderBufferDirect(rt,k,Z,et,S,bt),et.side=$i,et.needsUpdate=!0,P.renderBufferDirect(rt,k,Z,et,S,bt),et.side=Fe):P.renderBufferDirect(rt,k,Z,et,S,bt),S.onAfterRender(P,k,rt,Z,et,bt)}function ai(S){let k=0;for(let rt of S)rt.texture!==null&&k++;return k}function W(S,k,rt){k.isScene!==!0&&(k=we);let Z=At.get(S),et=w.state.lights,bt=w.state.shadowsArray,Lt=et.state.version,yt=gt.getParameters(S,et.state,bt,k,rt,w.state.lightProbeGridArray),Tt=gt.getProgramCacheKey(yt),zt=Z.programs;Z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?k.environment:null,Z.fog=k.fog;let jt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;Z.envMap=U.get(S.envMap||Z.environment,jt),Z.envMapRotation=Z.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,zt===void 0&&(S.addEventListener("dispose",Jt),zt=new Map,Z.programs=zt,Z.programVariants=new Map);let fe=zt.get(Tt);if(fe!==void 0){if(Z.currentProgram===fe&&Z.lightsStateVersion===Lt)return wt(S,yt),fe}else yt.uniforms=gt.getUniforms(S),A!==null&&S.isNodeMaterial&&A.build(S,rt,yt),S.onBeforeCompile(yt,P),fe=gt.acquireProgram(yt,Tt),zt.set(Tt,fe),Z.uniforms=yt.uniforms;let Kt=Z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Kt.clippingPlanes=$.uniform),wt(S,yt),Z.needsLights=Ht(S),Z.lightsStateVersion=Lt,Z.needsLights&&(Kt.ambientLightColor.value=et.state.ambient,Kt.lightProbe.value=et.state.probe,Kt.sunLights.value=et.state.sun,Kt.sunLightShadows.value=et.state.sunShadow,Kt.directionalLights.value=et.state.directional,Kt.directionalLightShadows.value=et.state.directionalShadow,Kt.spotLights.value=et.state.spot,Kt.spotLightShadows.value=et.state.spotShadow,Kt.rectAreaLights.value=et.state.rectArea,Kt.ltc_1.value=et.state.rectAreaLTC1,Kt.ltc_2.value=et.state.rectAreaLTC2,Kt.pointLights.value=et.state.point,Kt.pointLightShadows.value=et.state.pointShadow,Kt.hemisphereLights.value=et.state.hemi,Kt.sunShadowMatrix.value=et.state.sunShadowMatrix,Kt.sunShadowCascade.value=et.state.sunShadowCascade,Kt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Kt.spotLightMatrix.value=et.state.spotLightMatrix,Kt.spotLightMap.value=et.state.spotLightMap,Kt.pointShadowMatrix.value=et.state.pointShadowMatrix),Z.numLightProbeGrids=ai(w.state.lightProbeGridArray),Z.currentProgram=fe,Z.uniformsList=null,fe}function tt(S,k,rt,Z,et){let bt=At.get(S),Lt=bt.currentProgram.id+","+Z+","+et,yt=bt.programVariants.get(Lt);return yt===void 0?(yt=W(S,k,rt),bt.programVariants.set(Lt,yt)):(bt.currentProgram=yt,bt.uniformsList=null,bt.outputColorSpace=Z,bt.toneMapping=et),yt}function ot(S){if(S.uniformsList===null){let k=S.currentProgram.getUniforms();S.uniformsList=No.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function wt(S,k){let rt=At.get(S);rt.outputColorSpace=k.outputColorSpace,rt.batching=k.batching,rt.batchingColor=k.batchingColor,rt.instancing=k.instancing,rt.instancingColor=k.instancingColor,rt.instancingMorph=k.instancingMorph,rt.skinning=k.skinning,rt.morphTargets=k.morphTargets,rt.morphNormals=k.morphNormals,rt.morphColors=k.morphColors,rt.morphTargetsCount=k.morphTargetsCount,rt.numClippingPlanes=k.numClippingPlanes,rt.numIntersection=k.numClipIntersection,rt.vertexAlphas=k.vertexAlphas,rt.vertexTangents=k.vertexTangents,rt.toneMapping=k.toneMapping}function Ft(S,k,rt,Z,et){k.isScene!==!0&&(k=we),qt.resetTextureUnits();let bt=k.fog,Lt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?k.environment:null,yt=st===null?P.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:De.workingColorSpace,Tt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,zt=U.get(Z.envMap||Lt,Tt),jt=Z.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,fe=!!rt.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Kt=!!rt.morphAttributes.position,_e=!!rt.morphAttributes.normal,Ot=!!rt.morphAttributes.color,te=lr;Z.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(te=P.toneMapping);let ge=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Ge=ge!==void 0?ge.length:0,Xt=At.get(Z),pn=w.state.lights;if(Ie===!0&&(Oe===!0||S!==F)){let ve=S===F&&Z.id===L;$.setState(Z,S,ve)}let Re=!1,Fn=!1;Z.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==pn.state.version||et.isBatchedMesh&&Xt.batching===!1||!et.isBatchedMesh&&Xt.batching===!0||et.isBatchedMesh&&Xt.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Xt.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Xt.instancing===!1||!et.isInstancedMesh&&Xt.instancing===!0||et.isSkinnedMesh&&Xt.skinning===!1||!et.isSkinnedMesh&&Xt.skinning===!0||et.isInstancedMesh&&Xt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Xt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Xt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Xt.instancingMorph===!1&&et.morphTexture!==null||Xt.envMap!==zt||Z.fog===!0&&Xt.fog!==bt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==$.numPlanes||Xt.numIntersection!==$.numIntersection)||Xt.vertexAlphas!==jt||Xt.vertexTangents!==fe||Xt.morphTargets!==Kt||Xt.morphNormals!==_e||Xt.morphColors!==Ot||Xt.morphTargetsCount!==Ge||Xt.numLightProbeGrids!==ai(w.state.lightProbeGridArray)?Re=!0:(Xt.outputColorSpace!==yt||Xt.toneMapping!==te)&&(Fn=!0):(Re=!0,Xt.__version=Z.version);let Se=Xt.currentProgram;(Re===!0||Fn===!0)&&(Se=Fn===!0?tt(Z,k,et,yt,te):W(Z,k,et),A&&Z.isNodeMaterial&&A.onUpdateProgram(Z,Se,Xt));let mn=!1,Xe=!1,bn=!1,pe=Se.getUniforms(),Ye=Xt.uniforms;if(xt.useProgram(Se.program)&&(mn=!0,Xe=!0,bn=!0),Z.id!==L&&(L=Z.id,Xe=!0),mn||F!==S){xt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),pe.setValue(H,"projectionMatrix",S.projectionMatrix),pe.setValue(H,"viewMatrix",S.matrixWorldInverse);let ye=pe.map.cameraPosition;ye!==void 0&&ye.setValue(H,ke.setFromMatrixPosition(S.matrixWorld)),Gt.logarithmicDepthBuffer&&pe.setValue(H,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&pe.setValue(H,"isOrthographic",S.isOrthographicCamera===!0),F!==S&&(F=S,Xe=!0,bn=!0)}if(Xt.needsLights&&(pn.state.sunShadowMap.length>0&&pe.setValue(H,"sunShadowMap",pn.state.sunShadowMap,qt),pn.state.directionalShadowMap.length>0&&pe.setValue(H,"directionalShadowMap",pn.state.directionalShadowMap,qt),pn.state.spotShadowMap.length>0&&pe.setValue(H,"spotShadowMap",pn.state.spotShadowMap,qt),pn.state.pointShadowMap.length>0&&pe.setValue(H,"pointShadowMap",pn.state.pointShadowMap,qt)),et.isSkinnedMesh){pe.setOptional(H,et,"bindMatrix"),pe.setOptional(H,et,"bindMatrixInverse");let ve=et.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),pe.setValue(H,"boneTexture",ve.boneTexture,qt))}et.isBatchedMesh&&(pe.setOptional(H,et,"batchingTexture"),pe.setValue(H,"batchingTexture",et._matricesTexture,qt),pe.setOptional(H,et,"batchingIdTexture"),pe.setValue(H,"batchingIdTexture",et._indirectTexture,qt),pe.setOptional(H,et,"batchingColorTexture"),et._colorsTexture!==null&&pe.setValue(H,"batchingColorTexture",et._colorsTexture,qt));let Ze=rt.morphAttributes;if((Ze.position!==void 0||Ze.normal!==void 0||Ze.color!==void 0)&&J.update(et,rt,Se),(Xe||Xt.receiveShadow!==et.receiveShadow)&&(Xt.receiveShadow=et.receiveShadow,pe.setValue(H,"receiveShadow",et.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&k.environment!==null&&(Ye.envMapIntensity.value=k.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=_M()),Xe){if(pe.setValue(H,"toneMappingExposure",P.toneMappingExposure),Xt.needsLights&&Bt(Ye,bn),bt&&Z.fog===!0&&Y.refreshFogUniforms(Ye,bt),Y.refreshMaterialUniforms(Ye,Z,ht,ut,w.state.transmissionRenderTarget[S.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let ve=v,ye=0;for(let $e of w.state.lightProbeGridArray)$e.texture!==null&&(ve.textures[ye]=$e.texture,ve.min[ye]=$e.boundingBox.min,ve.max[ye]=$e.boundingBox.max,ve.resolution[ye]=$e.resolution,ye++);for(let $e in ve)ve[$e].length=ye;Ye.probesSH.value=ve.textures,Ye.probesMin.value=ve.min,Ye.probesMax.value=ve.max,Ye.probesResolution.value=ve.resolution}No.upload(H,ot(Xt),Ye,qt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(No.upload(H,ot(Xt),Ye,qt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&pe.setValue(H,"center",et.center),pe.setValue(H,"modelViewMatrix",et.modelViewMatrix),pe.setValue(H,"normalMatrix",et.normalMatrix),pe.setValue(H,"modelMatrix",et.matrixWorld),Z.uniformsGroups!==void 0){let ve=Z.uniformsGroups;for(let ye=0,$e=ve.length;ye<$e;ye++){let vr=ve[ye];kt.update(vr,Se),kt.bind(vr,Se)}}return Se}function Bt(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.sunLights.needsUpdate=k,S.sunLightShadows.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function Ht(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(S,k,rt){let Z=At.get(S);Z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),At.get(S.texture).__webglTexture=k,At.get(S.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:rt,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,k){let rt=At.get(S);rt.__webglFramebuffer=k,rt.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(S,k=0,rt=0){st=S,B=k,O=rt;let Z=null,et=!1,bt=!1;if(S){let yt=At.get(S);if(yt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(H.FRAMEBUFFER,yt.__webglFramebuffer),G.copy(S.viewport),it.copy(S.scissor),lt=S.scissorTest,xt.viewport(G),xt.scissor(it),xt.setScissorTest(lt),L=-1;return}else if(yt.__webglFramebuffer===void 0)qt.setupRenderTarget(S);else if(yt.__hasExternalTextures)qt.rebindTextures(S,At.get(S.texture).__webglTexture,At.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let jt=S.depthTexture;if(yt.__boundDepthTexture!==jt){if(jt!==null&&At.has(jt)&&(S.width!==jt.image.width||S.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(S)}}let Tt=S.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(bt=!0);let zt=At.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(zt[k])?Z=zt[k][rt]:Z=zt[k],et=!0):S.samples>0&&qt.useMultisampledRTT(S)===!1?Z=At.get(S).__webglMultisampledFramebuffer:Array.isArray(zt)?Z=zt[rt]:Z=zt,G.copy(S.viewport),it.copy(S.scissor),lt=S.scissorTest}else G.copy(Rt).multiplyScalar(ht).floor(),it.copy(le).multiplyScalar(ht).floor(),lt=re;if(rt!==0&&(Z=z),xt.bindFramebuffer(H.FRAMEBUFFER,Z)&&xt.drawBuffers(S,Z),xt.viewport(G),xt.scissor(it),xt.setScissorTest(lt),et){let yt=At.get(S.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+k,yt.__webglTexture,rt)}else if(bt){let yt=k;for(let Tt=0;Tt<S.textures.length;Tt++){let zt=At.get(S.textures[Tt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Tt,zt.__webglTexture,rt,yt)}}else if(S!==null&&rt!==0){let yt=At.get(S.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,yt.__webglTexture,rt)}L=-1};function Vt(S){let k=At.get(S);return(k.__readFormat!==S.format||k.__readType!==S.type)&&(k.__readFormat=S.format,k.__readType=S.type,k.__formatReadable=Gt.textureFormatReadable(S.format),k.__typeReadable=Gt.textureTypeReadable(S.type)),k}this.readRenderTargetPixels=function(S,k,rt,Z,et,bt,Lt,yt=0){if(!(S&&S.isWebGLRenderTarget)){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=At.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Lt!==void 0&&(Tt=Tt[Lt],Array.isArray(Tt)&&(Tt=Tt[0])),Tt){xt.bindFramebuffer(H.FRAMEBUFFER,Tt);try{let zt=S.textures[yt],jt=zt.format,fe=zt.type;S.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+yt);let Kt=Vt(zt);if(Kt.__formatReadable===!1){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-Z&&rt>=0&&rt<=S.height-et&&H.readPixels(k,rt,Z,et,dt.convert(jt),dt.convert(fe),bt)}finally{let zt=st!==null?At.get(st).__webglFramebuffer:null;xt.bindFramebuffer(H.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(S,k,rt,Z,et,bt,Lt,yt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=At.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Lt!==void 0&&(Tt=Tt[Lt],Array.isArray(Tt)&&(Tt=Tt[0])),Tt)if(k>=0&&k<=S.width-Z&&rt>=0&&rt<=S.height-et){xt.bindFramebuffer(H.FRAMEBUFFER,Tt);let zt=S.textures[yt],jt=zt.format,fe=zt.type;S.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+yt);let Kt=Vt(zt);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,_e),H.bufferData(H.PIXEL_PACK_BUFFER,bt.byteLength,H.STREAM_READ),H.readPixels(k,rt,Z,et,dt.convert(jt),dt.convert(fe),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Ot=st!==null?At.get(st).__webglFramebuffer:null;xt.bindFramebuffer(H.FRAMEBUFFER,Ot);let te=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await z0(H,te,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,_e),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,bt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(_e),H.deleteSync(te),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,k=null,rt=0){let Z=Math.pow(2,-rt),et=Math.floor(S.image.width*Z),bt=Math.floor(S.image.height*Z),Lt=k!==null?k.x:0,yt=k!==null?k.y:0;qt.setTexture2D(S,0),H.copyTexSubImage2D(H.TEXTURE_2D,rt,0,0,Lt,yt,et,bt),xt.unbindTexture()},this.copyTextureToTexture=function(S,k,rt=null,Z=null,et=0,bt=0){let Lt,yt,Tt,zt,jt,fe,Kt,_e,Ot,te=S.isCompressedTexture?S.mipmaps[bt]:S.image;if(rt!==null)Lt=rt.max.x-rt.min.x,yt=rt.max.y-rt.min.y,Tt=rt.isBox3?rt.max.z-rt.min.z:1,zt=rt.min.x,jt=rt.min.y,fe=rt.isBox3?rt.min.z:0;else{let pe=Math.pow(2,-et);Lt=Math.floor(te.width*pe),yt=Math.floor(te.height*pe),S.isDataArrayTexture?Tt=te.depth:S.isData3DTexture?Tt=Math.floor(te.depth*pe):Tt=1,zt=0,jt=0,fe=0}Z!==null?(Kt=Z.x,_e=Z.y,Ot=Z.z):(Kt=0,_e=0,Ot=0);let ge=dt.convert(k.format),Ge=dt.convert(k.type),Xt;k.isData3DTexture?(qt.setTexture3D(k,0),Xt=H.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(qt.setTexture2DArray(k,0),Xt=H.TEXTURE_2D_ARRAY):(qt.setTexture2D(k,0),Xt=H.TEXTURE_2D),xt.activeTexture(H.TEXTURE0),xt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,k.flipY),xt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),xt.pixelStorei(H.UNPACK_ALIGNMENT,k.unpackAlignment);let pn=xt.getParameter(H.UNPACK_ROW_LENGTH),Re=xt.getParameter(H.UNPACK_IMAGE_HEIGHT),Fn=xt.getParameter(H.UNPACK_SKIP_PIXELS),Se=xt.getParameter(H.UNPACK_SKIP_ROWS),mn=xt.getParameter(H.UNPACK_SKIP_IMAGES);xt.pixelStorei(H.UNPACK_ROW_LENGTH,te.width),xt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,te.height),xt.pixelStorei(H.UNPACK_SKIP_PIXELS,zt),xt.pixelStorei(H.UNPACK_SKIP_ROWS,jt),xt.pixelStorei(H.UNPACK_SKIP_IMAGES,fe);let Xe=S.isDataArrayTexture||S.isData3DTexture,bn=k.isDataArrayTexture||k.isData3DTexture;if(S.isDepthTexture){let pe=At.get(S),Ye=At.get(k),Ze=At.get(pe.__renderTarget),ve=At.get(Ye.__renderTarget);xt.bindFramebuffer(H.READ_FRAMEBUFFER,Ze.__webglFramebuffer),xt.bindFramebuffer(H.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let ye=0;ye<Tt;ye++)Xe&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,At.get(S).__webglTexture,et,fe+ye),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,At.get(k).__webglTexture,bt,Ot+ye)),H.blitFramebuffer(zt,jt,zt+Lt,jt+yt,Kt,_e,Kt+Lt,_e+yt,H.DEPTH_BUFFER_BIT,H.NEAREST);xt.bindFramebuffer(H.READ_FRAMEBUFFER,null),xt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(et!==0||S.isRenderTargetTexture||At.has(S)){let pe=At.get(S),Ye=At.get(k);xt.bindFramebuffer(H.READ_FRAMEBUFFER,I),xt.bindFramebuffer(H.DRAW_FRAMEBUFFER,D);for(let Ze=0;Ze<Tt;Ze++)Xe?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,pe.__webglTexture,et,fe+Ze):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,pe.__webglTexture,et),bn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ye.__webglTexture,bt,Ot+Ze):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ye.__webglTexture,bt),et!==0?H.blitFramebuffer(zt,jt,zt+Lt,jt+yt,Kt,_e,Kt+Lt,_e+yt,H.COLOR_BUFFER_BIT,H.NEAREST):bn?H.copyTexSubImage3D(Xt,bt,Kt,_e,Ot+Ze,zt,jt,Lt,yt):H.copyTexSubImage2D(Xt,bt,Kt,_e,zt,jt,Lt,yt);xt.bindFramebuffer(H.READ_FRAMEBUFFER,null),xt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else bn?S.isDataTexture||S.isData3DTexture?H.texSubImage3D(Xt,bt,Kt,_e,Ot,Lt,yt,Tt,ge,Ge,te.data):k.isCompressedArrayTexture?H.compressedTexSubImage3D(Xt,bt,Kt,_e,Ot,Lt,yt,Tt,ge,te.data):H.texSubImage3D(Xt,bt,Kt,_e,Ot,Lt,yt,Tt,ge,Ge,te):S.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,bt,Kt,_e,Lt,yt,ge,Ge,te.data):S.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,bt,Kt,_e,te.width,te.height,ge,te.data):H.texSubImage2D(H.TEXTURE_2D,bt,Kt,_e,Lt,yt,ge,Ge,te);xt.pixelStorei(H.UNPACK_ROW_LENGTH,pn),xt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Re),xt.pixelStorei(H.UNPACK_SKIP_PIXELS,Fn),xt.pixelStorei(H.UNPACK_SKIP_ROWS,Se),xt.pixelStorei(H.UNPACK_SKIP_IMAGES,mn),bt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&H.generateMipmap(Xt),xt.unbindTexture()},this.initRenderTarget=function(S){At.get(S).__webglFramebuffer===void 0&&qt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?qt.setTextureCube(S,0):S.isData3DTexture?qt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?qt.setTexture2DArray(S,0):qt.setTexture2D(S,0),xt.unbindTexture()},this.resetState=function(){B=0,O=0,st=null,xt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}};var Fo=[[-140,5],[-62,6],[0,9],[70,6],[142,5]],hl=[[-145,5],[-70,6],[0,9],[72,6]],Hs=204,Ui=184,Cm=[117,141],Pm=[{x:-62,z0:117,z1:144,half:6},{x:70,z0:117,z1:144,half:6}],hi={x:2,z:0,r:13},fr=(i,t,e,n,r,s)=>({x:i,z:t,d:[e,n],half:r,side:s}),ul=[fr(-62,-184,0,-1,6,"N"),fr(0,-184,0,-1,9,"N"),fr(70,-184,0,-1,6,"N"),fr(184,-70,1,0,6,"E"),fr(184,0,1,0,9,"E"),fr(184,72,1,0,6,"E"),fr(70,144,0,1,6,"S"),fr(-62,144,0,1,6,"S"),fr(-184,72,-1,0,6,"W"),fr(-184,-70,-1,0,6,"W")].map((i,t)=>({id:t+1,...i})),bM=[[-62,-70],[0,-70],[70,-70],[70,0],[70,72],[0,72],[-62,72],[-62,0]],Im=[[-140,-196,0],[142,-196,0],[-196,-145,1],[196,-145,1],[-196,0,1]],Dm=(i,t,e)=>{let n=[],r=t;for(let[s,o]of i)n.push([r,s-o]),r=s+o;return n.push([r,e]),n},al=Dm(Fo,-Hs,Hs),ll=[...Dm(hl,-Hs,Hs).slice(0,4),[78,116]],ed=[1,1],nd=[4,3],id=(i,t)=>(i===2||i===3)&&(t===2||t===3),ds=[],cl=[];for(let i=0;i<5;i++)for(let t=0;t<6;t++){if(id(t,i)){t===2&&i===2&&ds.push({id:ds.length,block:[2,2],ring:2,rect:[al[2][0],ll[2][0],al[3][1],ll[3][1]],relay:[20,14]}),cl[i*6+t]=id(t,i)&&!(t===2&&i===2)?cl[14]:ds.length-1;continue}let[e,n]=al[t],[r,s]=ll[i],o=t===0||t===5||i===0||i===4?0:1,a=[t<=2?n-1.7:e+1.7,i<=2?s-1.7:r+1.7];cl[i*6+t]=ds.length,ds.push({id:ds.length,block:[t,i],ring:o,rect:[e,r,n,s],relay:a})}var MM=ds.findIndex(i=>i.ring===2),Am=(i,t)=>{let e=0;for(;e<t.length&&i>=t[e][0];)e++;return e};function fl(i,t){return Math.abs(i)>Hs||t<-Hs||t>144?255:cl[Am(t,hl)*6+Am(i,Fo)]}function Lm(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Rm=i=>Math.ceil(i/3)*3,Xh=i=>Math.floor(i/3)*3,Nm=3.2,dl=[],Um=[],Yh=null,ps=null;{let i=Lm(909),t=(e,n,r,s,o,a,l="house")=>dl.push({id:dl.length,x0:e,x1:n,z0:r,z1:s,floors:o,h:o*Nm,zone:fl((e+n)/2,(r+s)/2),block:a,kind:l});al.forEach(([e,n],r)=>ll.forEach(([s,o],a)=>{let l=Rm(e+3.5),c=Xh(n-3.5),h=Rm(s+3.5),u=Xh(o-3.5),f=c-l,m=u-h,x=id(r,a),p=[r,a];if(r===nd[0]&&a===nd[1]){ps={x0:e,x1:n,z0:s,z1:o,zone:cl[a*6+r]};return}if(r===ed[0]&&a===ed[1]){t(l,c,h,h+21,6,p,"hospital"),t(l,l+21,h+21,u,4,p,"hospital"),Yh={x:c-14,z:u-13,r:10};return}let d=f>36?2:1,g=m>36?2:1,y=Xh((f-(d-1)*6)/d),b=Xh((m-(g-1)*6)/g);for(let v=0;v<d;v++)for(let E=0;E<g;E++){let w=v?c-y:l,_=E?u-b:h,M=w+y/2,C=_+b/2,P=[i(),i(),i(),i(),i()];if(x&&Math.hypot(M-hi.x,C-hi.z)<47)continue;if(!x&&P[0]<.07){Um.push({x0:w,x1:w+y,z0:_,z1:_+b,zone:fl(M,C)});continue}let R=Math.hypot(M,C)<110;t(w,w+y-(P[1]<.4?3:0),_,_+b-(P[2]<.4?3:0),R?4+Math.floor(P[3]*5):P[4]<.1?9:3+Math.floor(P[3]*3),p)}}))}var Bs=(i,t,e,n={})=>({id:i,x:t,z:e,r:8,zone:fl(t,e),air:!1,always:!1,...n}),wM=[Bs(0,28,24,{always:!0}),Bs(1,-10.7,-92),Bs(2,92,10.7),Bs(3,10.7,91),Bs(4,-104,-10.7),Bs(5,-24,-26,{air:!0,always:!0,r:10}),Bs(6,Yh.x,Yh.z,{air:!0,r:10})],rd=[];{let i=Lm(417),t=(n,r,s)=>!r.some(([o,a])=>Math.abs(n-o)<a+s),e=(n,r,s,o,a)=>rd.push({id:rd.length,type:n,x:r,z:s,ry:o,s:a,r:n==="lamp"?.4:.6*a,solid:!1});for(let[n,r]of Fo)for(let s=-178,o=0;s<112;s+=27,o++)if(t(s,hl,3)){let a=o%2?1:-1;e("lamp",n+a*(r+.8),s,-a*Math.PI/2,1)}for(let[n,r]of hl)for(let s=-178,o=0;s<182;s+=27,o++)if(t(s,Fo,3)){let a=o%2?1:-1;e("lamp",s,n+a*(r+.8),a>0?Math.PI:0,1)}for(let n=-178;n<182;n+=22)t(n,Fo,2)&&e("lamp",n,115,Math.PI,1);for(let n=0;n<18;n++){let r=n/18*6.283;Math.abs(Math.cos(r))<=.94&&Math.abs(Math.sin(r))<=.94&&e("tree",hi.x+Math.cos(r)*27,hi.z+Math.sin(r)*27,0,1)}for(let n=0;n<30;n++)e("tree",ps.x0+5+i()*(ps.x1-ps.x0-10),ps.z0+5+i()*(ps.z1-ps.z0-10),0,1+i()*.6)}var Fm={n:160,cell:4,x0:-320,z0:-320},xn=Fm.n,ms=(i,t)=>t*xn+i,zm=(i,t)=>{let e=Math.floor((i+320)/4),n=Math.floor((t+320)/4);return e<0||n<0||e>=xn||n>=xn?-1:ms(e,n)},Om=i=>i%xn*4-318,km=i=>Math.floor(i/xn)*4-318,Bm=(i,t,e)=>{for(let n of dl)if(i>n.x0-e&&i<n.x1+e&&t>n.z0-e&&t<n.z1+e)return!0;return!1},SM=4;function od(i,t){for(let e=0;e<ul.length;e++){let n=ul[e],r=(i-n.x)*n.d[0]+(t-n.z)*n.d[1],s=Math.abs((i-n.x)*n.d[1])+Math.abs((t-n.z)*n.d[0]);if(r>0&&s<=n.half+SM)return e}return-1}function Hm(i,t,e){if(Math.abs(i)<=Ui-e&&t>=-Ui+e&&t<=Cm[0]-e)return!0;for(let n of Pm)if(Math.abs(i-n.x)<=n.half+.5-e&&t>=n.z0-2*e-1&&t<=n.z1-e)return!0;for(let[n,r,s]of Im){let o=s?i:t,a=s?t-r:i-n,l=Math.sign(s?n:r),c=o*l;if(Math.abs(a)<=8-e&&c>=Ui-2*e-1&&c<=192-e)return!0}return!1}function Gm(i,t){return od(i,t)<0&&!Hm(i,t,0)?!1:Math.hypot(i-hi.x,t-hi.z)>=hi.r&&!Bm(i,t,0)}var Fi={...Fm,walk:new Uint8Array(xn*xn),zone:new Uint8Array(xn*xn).fill(255),solid:new Uint8Array(xn*xn),outside:new Uint8Array(xn*xn),gate:new Uint8Array(xn*xn).fill(255),nav:new Uint8Array(xn*xn)},Vm=Array.from({length:xn*xn},()=>null);for(let i of dl)for(let t=Math.floor((i.z0+316)/4);t<=Math.floor((i.z1+324)/4);t++)for(let e=Math.floor((i.x0+316)/4);e<=Math.floor((i.x1+324)/4);e++)(Vm[ms(e,t)]??=[]).push(i);function Wm(i,t,e){if(!Hm(i,t,e)||Math.hypot(i-hi.x,t-hi.z)<hi.r+e)return!1;let n=Vm[zm(i,t)];if(n){for(let r of n)if(i>r.x0-e&&i<r.x1+e&&t>r.z0-e&&t<r.z1+e)return!1}return!0}var qm=ul.map(()=>({wall:[],front:[],approach:[],spawn:[]})),sd=[84,136];for(let i=0;i<xn*xn;i++){let t=Om(i),e=km(i),n=od(t,e);if(Fi.walk[i]=Gm(t,e)?1:0,Fi.zone[i]=fl(t,e),Fi.solid[i]=Bm(t,e,0)||Math.hypot(t-hi.x,e-hi.z)<hi.r?1:0,Fi.nav[i]=Wm(t,e,2.5)?1:0,n>=0&&Fi.walk[i]){let r=ul[n],s=(t-r.x)*r.d[0]+(e-r.z)*r.d[1],o=qm[n];if(s>sd[1]){Fi.walk[i]=0;continue}Fi.outside[i]=1,o.approach.push(i),s<4?(o.wall.push(i),Fi.gate[i]=n):s<8&&o.front.push(i),s>=sd[0]&&o.spawn.push(i)}}var Xm=[];{let i=(n,r,s)=>{let o=null;for(let a=0;a<=xn;a++){let l=a<xn&&Fi.walk[n(a)]&&!Fi.walk[r(a)]&&!Fi.solid[r(a)];l&&o===null&&(o=a),!l&&o!==null&&(Xm.push(s(o*4-320,a*4-320)),o=null)}},t=(-Ui+320)/4,e=(Ui+320)/4-1;i(n=>ms(n,t),n=>ms(n,t-1),(n,r)=>[n,-Ui,r,-Ui]),i(n=>ms(t,n),n=>ms(t-1,n),(n,r)=>[-Ui,n,-Ui,r]),i(n=>ms(e,n),n=>ms(e+1,n),(n,r)=>[Ui,n,Ui,r])}var St={RV:Fo,RH:hl,EDGE:Hs,LINE:Ui,CANAL:Cm,BRIDGES:Pm,TOWER:hi,GATES:ul,MID:bM,BLOCKED:Im,BX:al,BZ:ll,HOSPITAL:ed,PARK:nd,FLOOR_H:Nm,CORE_ZONE:MM,SPAWN_DEPTH:sd,zones:ds,buildings:dl,lots:Um,helipad:Yh,park:ps,depots:wM,props:rd,fences:Xm,grid:Fi,gateCells:qm,walkable:Gm,unitFree:Wm,zoneAt:fl,approachAt:od,cellOf:zm,cellX:Om,cellZ:km};var $h={anvil:{hp:420,hide:.4,speed:7,run:1.6,turn:1.5,aimTurn:2.4,r:2.4,y:0,block:3.3,repair:1,relay:1,load:{ammo:16,belt:100,spare:5,charges:3},main:{w:"cannon",period:5,range:220,pierce:60,half:1.5,r:6,foe:480,least:3},side:{w:"mg",period:.5,range:24,r:3,n:.55,foe:7,use:4,change:4},ability:{w:"canister",cd:18,range:50,half:.36,rays:13,rows:2,foe:170},crush:{w:"crush",speed:2,period:.5,r:2.5,n:1.2,foe:6}},rain:{hp:170,speed:9,run:1.6,turn:2.6,aimTurn:3,r:2.2,y:0,block:0,repair:1,relay:1,load:{ammo:8,spare:0},main:{w:"rocket",period:8,range:350,min:60,count:1,every:.2,spread:4,scatter:.035,r:12,foe:300,flight:1.2,velocity:110,swap:20,least:5},ability:{w:"rocket",cd:40,every:.1,wide:2}},wick:{hp:200,speed:6.5,run:1.6,turn:9,aimTurn:9,r:1.4,y:0,block:0,repair:2.6,relay:2,load:{ammo:1200,charges:3},main:{w:"rifle",period:.5,range:70,r:3,n:2.05,foe:31,men:4,mag:30,use:2,change:2.5,stagger:2.5},sidearm:{w:"pistol",range:45,n:.2},ability:{w:"gatling",cd:22,time:6,draw:.5,range:70,half:.21,slow:.3,period:.2,lots:3,r:3,n:.85,foe:4,rocket:{w:"bazooka",draw:.6,stow:.5,min:10,range:80,near:2,r:5,foe:300,velocity:130},drone:{w:"drone",range:30,y:9,period:.4,r:2,n:.8,foe:3,rounds:4}},medic:{calm:.06,hit:.02,after:3,help:.02,range:10}},owl:{hp:150,speed:17,run:1.4,turn:4,aimTurn:5,r:2,y:34,block:0,repair:0,relay:0,load:{ammo:300,charges:3},main:{w:"gun",period:.3,range:120,r:4,n:1.5,foe:14,heat:.05,use:1.25},cool:.09,reset:.25,ability:{w:"strike",cd:20,count:8,draw:.1,every:.11,min:22,range:100,spread:8,velocity:95,r:5.5,foe:35}}};var tA={cone:.105,wide:.21,first:15,guard:8,pace:1/1.5,think:7,error:1,near:30,nearer:1.6,same:6,keep:1.25,own:2.5,reach:180,gate:100,worth:{anvil:3,rain:25}},eA={near:10,lamp:16,arm:2.3,gate:{out:95,in:20,wide:.3},plaza:45,depot:12,torch:{reach:40,half:Math.PI/9,run:16},pool:{ahead:13,r:16,round:30},head:{reach:45,half:Math.PI*25/180},search:{r:14,min:20,max:48},glow:["boss","spitter"]};var zo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ji=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},EM=new Yi(-1,1,1,-1,0,1),ad=class extends We{constructor(){super(),this.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ue([0,2,0,0,2,0],2))}},TM=new ad,Oo=class{constructor(t){this._mesh=new Ee(TM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,EM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ko=class extends Ji{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ks.clone(t.uniforms),this.material=new be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Oo(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var pl=class extends Ji{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let r=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},Zh=class extends Ji{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Kh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new se);this._width=n.width,this._height=n.height,e=new on(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:en}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ko(zo),this.copyPass.material.blending=Ir,this.timer=new qa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}pl!==void 0&&(o instanceof pl?n=!0:o instanceof Zh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Jh=class extends Ji{constructor(t,e,n=null,r=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Pt}render(t,e,n){let r=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=r}};var Ym={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Pt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Bo=class i extends Ji{constructor(t,e=1,n,r){super(),this.strength=e,this.radius=n,this.threshold=r,this.resolution=t!==void 0?new se(t.x,t.y):new se(256,256),this.clearColor=new Pt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new on(s,o,{type:en,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new on(s,o,{type:en,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new on(s,o,{type:en,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}let a=Ym;this.highPassUniforms=ks.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new be({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new se(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ks.clone(zo.uniforms),this.blendMaterial=new be({uniforms:this.copyUniforms,vertexShader:zo.vertexShader,fragmentShader:zo.fragmentShader,premultipliedAlpha:!0,blending:ci,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Pt,this._oldClearAlpha=1,this._basic=new Xn,this._fsQuad=new Oo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),r=Math.round(e/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new se(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,e,n,r,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let r=[],s=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;r.push((o*a+(o+1)*l)/c),s.push(c)}return new be({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Bo.BlurDirectionX=new se(1,0);Bo.BlurDirectionY=new se(0,1);function $m(){let e=new Uint8Array(1769472),n=a=>{let l=new Float32Array(a*a*a),c=1234+a;for(let h=0;h<l.length;h++)c=Math.imul(c,1664525)+1013904223>>>0,l[h]=c/4294967296;return l},r=[16,32,64].map(a=>{let l=n(a),c=new Int32Array(96),h=new Int32Array(96),u=new Float32Array(96);for(let f=0;f<96;f++){let m=f/96*a,x=Math.floor(m),p=m-x;c[f]=x%a,h[f]=(x+1)%a,u[f]=p*p*(3-2*p)}return(f,m,x)=>{let p=c[f],d=h[f],g=c[m]*a,y=h[m]*a,b=c[x]*a*a,v=h[x]*a*a,E=u[f],w=u[m],_=u[x],M=(C,P,R)=>C+(P-C)*R;return M(M(M(l[p+g+b],l[d+g+b],E),M(l[p+y+b],l[d+y+b],E),w),M(M(l[p+g+v],l[d+g+v],E),M(l[p+y+v],l[d+y+v],E),w),_)}}),s=0;for(let a=0;a<96;a++)for(let l=0;l<96;l++)for(let c=0;c<96;c++){let h=r[0](c,l,a);e[s++]=255*(h*.5+r[1](c,l,a)*.28+r[2](c,l,a)*.18+.02),e[s++]=255*h}let o=new is(e,96,96,96);return o.format=Ni,o.wrapS=o.wrapT=o.wrapR=ns,o.magFilter=Be,o.minFilter=ni,o.generateMipmaps=!0,o.unpackAlignment=1,o.needsUpdate=!0,o}var gs=`
uniform sampler3D tN3;
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float fbm(vec3 p){return texture(tN3,p/16.).r;}
float vn(vec3 p){return texture(tN3,p/16.).g;}`,Mn={min:[-60,0,-60],size:[160,14,120],cell:1};var jh="uniform sampler3D tVC,tVD;",Zm=i=>`{
  vec3 vq=(vWP+normalize(vWN)*.4-vec3(${Mn.min.map(t=>t.toFixed(1)).join()}))/vec3(${Mn.size.map(t=>t.toFixed(1)).join()});
  if(all(greaterThan(vq.xz,vec2(0.)))&&all(lessThan(vq.xz,vec2(1.)))){
    vec3 vc=texture(tVC,vq).rgb*(1.-smoothstep(.85,1.1,vq.y)),vd=texture(tVD,vq).xyz*2.-1.,wn=normalize(vWN);
    reflectedLight.directDiffuse+=diffuseColor.rgb*vc*RECIPROCAL_PI*max(dot(wn,vd)*.85+.15,0.);
    ${i?"vec3 hv=normalize(normalize(cameraPosition-vWP)+normalize(vd+.0001));float gl=1.-roughnessFactor;reflectedLight.directSpecular+=vc*pow(max(dot(wn,hv),0.),mix(6.,90.,gl))*gl*gl*.22;":""}
  }}`;var AM=new ae,RM=new de,CM=new q,PM=new q,IM=new q,DM=new En,LM=new On,Km=new Map,NM=i=>{if(typeof i!="string")return new Pt(i);let t=Km.get(i);return t||Km.set(i,t=new Pt(i)),t},Jm=i=>{let t=i.index?i.toNonIndexed():i;return t.computeVertexNormals(),t},zi=i=>i.index?i.toNonIndexed():i,UM={box:zi(new _i(1,1,1).translate(0,.5,0)),cyl:zi(new li(.5,.5,1,14).translate(0,.5,0)),cyl6:zi(new li(.5,.5,1,6).translate(0,.5,0)),taper:zi(new li(.36,.5,1,6).translate(0,.5,0)),cone:zi(new Na(.5,1,7).translate(0,.5,0)),ball:zi(new Pr(.5,2)),ball1:zi(new Pr(.5,1)),ball0:zi(new Pr(.54,0)),taper4:zi(new li(.4,.54,1,4,1,!0).translate(0,.5,0)),rock:Jm(new Pr(.5,1)),ring:zi(new Co(.5,.07,8,28).rotateX(Math.PI/2)),ringthin:zi(new Co(.5,.014,6,64).rotateX(Math.PI/2)),puff:(()=>{let i=new Pr(.5,4),t=i.attributes.position,e=new q;for(let o=0;o<t.count;o++){e.fromBufferAttribute(t,o);let a=e.clone().normalize(),l=Math.sin(a.x*7+1)*Math.sin(a.y*6+2)*Math.sin(a.z*7)+.5*Math.sin(a.x*13)*Math.sin(a.y*14+1)*Math.sin(a.z*12+2);e.multiplyScalar(1+l*.2),t.setXYZ(o,e.x,e.y,e.z)}i.computeVertexNormals();let n=i.attributes.normal,r=new Map,s=o=>[t.getX(o),t.getY(o),t.getZ(o)].map(a=>a.toFixed(4)).join();for(let o=0;o<t.count;o++){let a=r.get(s(o))??new q;a.x+=n.getX(o),a.y+=n.getY(o),a.z+=n.getZ(o),r.set(s(o),a)}for(let o=0;o<t.count;o++){let a=r.get(s(o)).clone().normalize();n.setXYZ(o,a.x,a.y,a.z)}return zi(i)})(),hull:(()=>{let i=new _i(1,1,1).translate(0,.5,0),t=i.attributes.position;for(let e=0;e<t.count;e++)t.getY(e)>.5&&(t.setX(e,t.getX(e)*.78),t.setZ(e,t.getZ(e)*.8));return Jm(i)})()},Si=class{constructor(t={}){this.swap=t,this.parts={},this.stack=[new ae]}get top(){return this.stack[this.stack.length-1]}push(t=0,e=0,n=0,r=0,s=0,o=0,a=1){let l=new ae().compose(new q(t,e,n),new En().setFromEuler(new On(s,r,o,"YXZ")),new q(a,a,a));return this.stack.push(this.top.clone().multiply(l)),this}pop(){return this.stack.pop(),this}add(t,e,n,r,s,o,a,l,c,h=0,u=0,f=0){let m=this.parts[t]??={p:[],n:[],c:[]},x=AM.compose(CM.set(r,s,o),DM.setFromEuler(LM.set(u,h,f,"YXZ")),PM.set(a,l,c)).premultiply(this.top),p=UM[this.swap[e]??e],d=RM.getNormalMatrix(x),g=p.attributes.position.array,y=p.attributes.normal.array,b=IM,{r:v,g:E,b:w}=NM(n),{p:_,n:M,c:C}=m;for(let P=0;P<g.length;P+=3)b.set(g[P],g[P+1],g[P+2]).applyMatrix4(x),_.push(b.x,b.y,b.z),b.set(y[P],y[P+1],y[P+2]).applyMatrix3(d).normalize(),M.push(b.x,b.y,b.z),C.push(v,E,w);return this}box(t,e,n,r,s,o,a,l,c,h,u){return this.add(t,"box",e,n,r,s,o,a,l,c,h,u)}bar(t,e,n,r,s,o="cyl6"){let a=new q(...n),l=new q(...r).sub(a),c=l.length(),h=new On().setFromQuaternion(new En().setFromUnitVectors(new q(0,1,0),l.normalize()),"YXZ");return this.add(t,o,e,...n,s*2,c,s*2,h.y,h.x,h.z)}geometry(t){let e=this.parts[t];if(!e)return null;let n=new We;return n.setAttribute("position",new ue(e.p,3)),n.setAttribute("normal",new ue(e.n,3)),n.setAttribute("color",new ue(e.c,3)),n}};function nn(i){let t=i>>>0,e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.range=(n,r)=>n+e()*(r-n),e.pick=n=>n[Math.floor(e()*n.length)],e}var Gs=$m(),Ho={};function eg(i,{color:t="",rough:e="",emit:n=""}){return i.onBeforeCompile=r=>{r.uniforms.tN3={value:Gs},Object.assign(r.uniforms,Ho),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 wq=vec4(position,1.);vec3 wn=normal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=wn;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+jh+gs).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+e).replace("#include <color_fragment>",`#include <color_fragment>
`+t).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+n).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+Zm(i.isMeshStandardMaterial))},i.customProgramCacheKey=()=>t+e+n,i}var ui=(i,t)=>eg(new Li({vertexColors:!0,...i}),t),ng=`float side=1.-abs(normalize(vWN).y);float n=fbm(vWP*.9);float st=fbm(vec3(vWP.x*2.6,vWP.y*.16,vWP.z*2.6));
  diffuseColor.rgb*=mix(.55,1.18,n);diffuseColor.rgb*=mix(1.,smoothstep(.2,.62,st)*.65+.42,side);diffuseColor.rgb*=mix(.6,1.,smoothstep(0.,2.2,vWP.y));
  float pl=smoothstep(.6,.66,fbm(vWP*.45+11.));vec2 bu=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)*2.6,vWP.y*6.);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);
  float br=step(bf.x,.45)*step(bf.y,.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.10,.07)*(.55+.6*h31(vec3(floor(bu),1.)))*(.45+.55*br),pl*side*.85);`,jm=i=>ng+`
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
  }`,Qm=i=>`totalEmissiveRadiance+=diffuseColor.rgb*${i}+vec3(.35,.5,.7)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.)*${i};`,tg="roughnessFactor*=.55+.6*fbm(vWP*1.3);",HA={wall:ui({roughness:.92},{color:ng}),facade:ui({roughness:.9},{color:jm(.15),emit:"totalEmissiveRadiance+=fEm;"}),facadeDark:ui({roughness:.9},{color:jm(0),emit:"totalEmissiveRadiance+=fEm;"}),ground:ui({roughness:.62},{color:"float n=fbm(vWP*vec3(.5,1.,.5));diffuseColor.rgb*=mix(.4,1.35,n)*(.82+.36*vn(vWP*7.))*mix(.7,1.2,vn(vWP*.11+3.));float ck=abs(fbm(vWP*.33+5.)-.5);diffuseColor.rgb*=mix(.5,1.,smoothstep(.0,.012,ck));",rough:"roughnessFactor=mix(.34,.85,smoothstep(.3,.72,fbm(vWP*vec3(.33,1.,.33)+20.)));"}),metal:ui({roughness:.42,metalness:.35},{color:"float n=fbm(vWP*2.2);diffuseColor.rgb*=mix(.5,1.2,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.075,.035),smoothstep(.62,.74,fbm(vWP*3.1+4.))*.6);",rough:tg}),soft:ui({roughness:.75},{color:"diffuseColor.rgb*=mix(.55,1.2,fbm(vWP*3.));",rough:tg}),leaf:ui({roughness:.6,flatShading:!0},{color:"diffuseColor.rgb*=mix(.35,1.5,fbm(vWP*4.));"}),tower:ui({roughness:.8},{color:"diffuseColor.rgb*=mix(.7,1.1,fbm(vec3(vWP.x*1.6,vWP.y*.3,vWP.z*1.6)));",emit:"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.82,.58)*mix(.62,.30,smoothstep(10.,38.,vWP.y))*(.55+.45*abs(normal.z));"}),cloth:ui({roughness:.7,side:Fe},{color:"diffuseColor.rgb*=mix(.5,1.1,fbm(vWP*2.));"}),glass:ui({roughness:.12,metalness:.3},{}),flesh:ui({roughness:.38},{color:"float n=fbm(vWP*1.6);diffuseColor.rgb*=mix(.35,1.45,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.28,.03,.03),smoothstep(.55,.7,fbm(vWP*2.7+9.))*.6);"}),water:ui({roughness:.16,metalness:.2},{color:"diffuseColor.rgb*=.6+.7*fbm(vWP*vec3(.5,1.,1.4));",rough:"roughnessFactor=mix(.12,.4,fbm(vWP*vec3(.8,1.,2.)));"}),uMetal:ui({roughness:.42,metalness:.2},{color:"diffuseColor.rgb*=mix(.65,1.15,fbm(vWP*2.2));",emit:Qm(".26")}),uSoft:ui({roughness:.75},{color:"diffuseColor.rgb*=mix(.7,1.15,fbm(vWP*3.));",emit:Qm(".13")}),horde:eg(new ss({vertexColors:!0}),{color:"diffuseColor.rgb*=mix(.5,1.15,fbm(vWP*5.))*mix(.3,1.,smoothstep(0.,1.5,vWP.y));"}),glow:new Xn({vertexColors:!0,color:new Pt(1.7,1.7,1.7)}),ring:new Xn({vertexColors:!0,color:new Pt(.9,.9,.9)}),eyes:new Xn({color:new Pt(3,3,3)})};var GA=nn(42),FM=i=>{let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=nn(i);for(let r=0;r<46;r++){let s=n()*6.28,o=Math.pow(n(),.7)*34,a=64+Math.cos(s)*o,l=64+Math.sin(s)*o,c=n.range(9,27),h=e.createRadialGradient(a,l,0,a,l,c);h.addColorStop(0,"rgba(255,255,255,.16)"),h.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=h,e.fillRect(0,0,128,128)}return new Cr(t)},VA=[1,2,3,4].map(FM),WA=["#fff0c0","#ffc05a","#ff7a22","#c23a10"].map(i=>new Pt(i).multiplyScalar(1.6));var ig={orange:"#ff7a1a",cyan:"#19c3e6",lime:"#a6e22e",pink:"#ff4f9a"},Qh={A:{name:"\u96E8\u591C\u5199\u5B9E",outer:!0,team:ig,pal:{walls:["#8d8375","#7a5546","#6f7674","#8a7a62","#5f666b","#75695f"],trim:"#a39a8b",shutter:"#3f5650",roof:"#4b4a49",concrete:"#77756f",asphalt:"#2c2e31",patch:"#1f2124",lane:"#b9b4a4",side:"#5d5d5b",curb:"#7c7a74",paving:"#6a655e",joint:"#3b3936",glass:"#10161c",lit:["#ffb765","#ffd092","#ff9a4a"],neon:["#ff5a3c","#39d5ff","#ffcf6b"],sign:["#ff5a3c","#ff5a3c","#ffd9a8","#ff5a3c","#ff5a3c"],lamp:"#ffb060",litRate:.13,metal:"#6d7274",dark:"#1d1f21",tank:"#5a4a3c",solar:"#1a2740",rust:"#6b3a22",awning:["#7d2f28","#2f5a5c","#8a6a2c"],white:"#b8b2a6",tyre:"#141416",tail:"#7a1510",cars:["#7b2a22","#8b8c8a","#2d4a5c","#a08a4c","#3b3d3f"],bus:"#a8792c",wood:"#5a4431",trunk:"#3a2d22",leaf:["#2f3d27","#3a4a2c","#28351f"],sand:["#8d7f63","#7c7058","#978a70"],crate:"#6d5a3a",barrier:["#8b8982","#b5562a"],rubble:["#8d8375","#6f6a62","#7a5546","#55524d"],water:"#1b2a30",vehicle:"#6b705f",vehicleDark:"#26292a",head:"#fff2d8",sensor:"#7dffb0",uniform:"#59604f",uniformDark:"#3a3f37",skinHuman:"#a87f63",skinDead:["#8f9a86","#a3a392","#7d8a7c","#98907f"],hair:"#5a5450",shirts:["#6b3d38","#48586a","#8b8574","#4b5a45","#7a6a4a","#38383e","#9a9488","#5d4660"],trousers:["#2b3140","#3a352f","#24262a","#4b463c"],eyes:"#ffd27a",boss:["#6d4a48","#7c5650","#5a3f42"],bossDark:"#1c1012",bone:"#b9ab8e",sac:"#ffb03a"}},B:{name:"\u684C\u9762\u6C99\u76D8",outer:!1,team:ig,pal:{walls:["#ead9b5","#d98a66","#a9c0a4","#efc77e","#8fb3bd","#e3b2a0"],trim:"#f6efdf",shutter:"#3f8a80",roof:"#b9a48a",concrete:"#c9c0b0",asphalt:"#6b6a6c",patch:"#5e5d60",lane:"#f3e6b8",side:"#cfc3ae",curb:"#e6dcc9",paving:"#dcc6a0",joint:"#bda680",glass:"#4f7f93",lit:["#ffdf8f","#ffe9b0"],neon:["#e8503a","#2f9fb8","#f2b632"],sign:["#e8503a","#fff3da","#e8503a","#fff3da","#e8503a"],lamp:"#fff1c4",litRate:.05,metal:"#b7bdbd",dark:"#3d3a3b",tank:"#c0683c",solar:"#34507a",rust:"#a4552d",awning:["#d9432f","#2d8f8a","#e8a22c"],white:"#fbf6ea",tyre:"#38363a",tail:"#d23a2a",cars:["#d2412f","#f1ead9","#3c8fb0","#f0b93a","#6da86a"],bus:"#f2b22e",wood:"#a87646",trunk:"#8a5f3b",leaf:["#7fa64a","#94b956","#6a9440"],sand:["#dcc592","#cdb582","#e6d2a4"],crate:"#c79a58",barrier:["#ece6d8","#e8643a"],rubble:["#ead9b5","#c9c0b0","#d98a66","#b9a48a"],water:"#5fb7c4",vehicle:"#8a9a6a",vehicleDark:"#4a5040",head:"#fff6d6",sensor:"#7dffb0",uniform:"#7f8f5c",uniformDark:"#5d6b45",skinHuman:"#e0a883",skinDead:["#a3b795","#b5c3a3","#93a988","#c0c6a8"],hair:"#7a6f66",shirts:["#c4554a","#5a7fa6","#e3d6b8","#7a9a62","#d9a24a","#5a5762","#b98aa8","#6fa8a4"],trousers:["#4a5a7a","#6a5a48","#4a484e","#8a7a5c"],eyes:"#fff7d0",boss:["#a65a5c","#b96d68","#8f4c55"],bossDark:"#4a2028",bone:"#f3e4bd",sac:"#ffc23c"}},C:{name:"\u58A8\u7EBF\u6F2B\u753B",outer:!0,team:{orange:"#ff8a00",cyan:"#00c2e0",lime:"#b4e600",pink:"#ff3f8e"},pal:{walls:["#efe0c2","#d9694a","#6fa39c","#e9b44c","#3f6f78","#c9b79a"],trim:"#fbf1da",shutter:"#2f5a5c",roof:"#d6c4a0",concrete:"#d8cab0",asphalt:"#b7a78c",patch:"#a59579",lane:"#fff6df",side:"#e2d3b4",curb:"#fbf1da",paving:"#e9d9b8",joint:"#b9a582",glass:"#22304a",lit:["#ffd34d","#ffd34d"],neon:["#ff3b2f","#ffd34d","#ff3b2f"],sign:["#ff3b2f","#fff6df","#ff3b2f","#fff6df","#ff3b2f"],lamp:"#ffd34d",litRate:.1,metal:"#cfd2c4",dark:"#232338",tank:"#d9694a",solar:"#2c3f66",rust:"#d9694a",awning:["#ff3b2f","#2f7f86","#e9b44c"],white:"#fff6df",tyre:"#1b1b2c",tail:"#ff3b2f",cars:["#ff5a3c","#fff6df","#3f8f9c","#e9b44c","#8a8a9c"],bus:"#ffc233",wood:"#b07a4a",trunk:"#6a4632",leaf:["#5f8a5a","#76a066","#4a7450"],sand:["#e9d9a8","#dcc88f","#f3e6bd"],crate:"#d29a4a",barrier:["#fff6df","#ff5a3c"],rubble:["#efe0c2","#d8cab0","#d9694a","#c9b79a"],water:"#5fb3b8",vehicle:"#7f9a78",vehicleDark:"#2b3344",head:"#fff6df",sensor:"#00ffc8",uniform:"#8aa57c",uniformDark:"#4c6656",skinHuman:"#f0b48c",skinDead:["#c6e3a8","#d3e8b4","#b4d79a"],hair:"#4a4a66",shirts:["#8f7fc0","#6f8fc4","#b86f9a","#7f86b8","#c98a7a","#6c6a9c","#8fb0c4"],trousers:["#4a4a78","#565690","#3f4a70"],eyes:"#fffbe0",boss:["#a8325a","#c03f62","#8a2a52"],bossDark:"#2a0f26",bone:"#fff0c4",sac:"#ffd000"}}};var zM=i=>{try{return localStorage.getItem(i)}catch{return null}},ce=(()=>{if(typeof document>"u"||!document.getElementById("start"))return!1;let i=new URLSearchParams(location.search).get("time");return(i==="day"||i==="night"?i:zM("ls.time"))==="day"})(),Ur=new q(-.7,.574,.424).normalize(),KA=[-Ur.x/Ur.y,-Ur.z/Ur.y],fi={bg:"#a99474",haze:"#a99474",sky:"#a4b6da",soil:"#94775a",hemi:1.42,sun:"#ffdcb0",sunK:5.3,ex:.9,fogK:.0015,sat:.9,won:{haze:"#dcb67c",sun:"#ffc582",sunK:6.6,ex:1,fogK:.001,sat:1.06},lost:{haze:"#85694a",sunK:1,hemi:.95,ex:.97,fogK:.0028}},Me={...Qh.A.pal,walls:["#d3bf9c","#c2a072","#b98a55","#a8694a","#cbb89a","#bf9c7c"],plaster:["#d9cdb6","#cbb48e","#bd9a68","#a8694a","#c7a58b","#d6c8ac","#9fa08c","#b4845c","#b9836a","#cfc0a2"],trim:"#cbbb9d",roof:"#b7a381",roofs:["#b5a384","#c6b698","#9c9284","#a87f5f","#8c867d","#b89a72","#a5967f","#7f766c"],concrete:"#a39782",shutter:"#2f7268",asphalt:"#6f675d",lane:"#efe6cf",side:"#b7a585",curb:"#c9bb9e",paving:"#c0ab88",metal:"#9a9b92",dark:"#3a352f",tank:"#46606c",tanks:["#d9d2c0","#2b2d2d","#3f6679","#c9c0aa","#8a4b33"],solar:"#22314a",rust:"#7a4426",neon:["#a8402c","#2f6f78","#c08a34"],sign:["#a8402c"],lamp:"#cfc6b0",awning:["#b23b2c","#2f648c","#3f7a4c"],white:"#e8dec8",cars:["#d6cbb4","#8e3527","#4d7078","#b08a45","#77766c","#c9bda4"],trunk:"#7d6244",leaf:["#4f6b34","#5d773a","#456030"],wood:"#8a6840",crate:"#a27a48",sand:["#c0a677","#b39a6d","#cbb287"],barrier:["#b8ab94","#b5562a"],water:"#7f9d90",cloth:["#b23b2c","#2f648c","#c9963a","#e8dec8","#3f7a4c","#8d4f6a","#d08a5a"]};var ld=(i,t,e)=>{let n=new an(new Uint8Array([i,t,e,255]),1,1);return n.needsUpdate=!0,n},Zn={tDust:{value:ld(0,0,0)},tGround:{value:ld(0,0,0)},tStain:{value:ld(0,0,0)},tSh:{value:null},uShM:{value:new ae},uShK:{value:0},uHaze:{value:new Pt(fi.haze)},uPall:{value:new Pt(.128,.081,.044)},uDBox:{value:new Ne(-264,-264,1/528,1/528)}},cd=800,ml=`uniform vec4 uBeam;uniform vec2 uBeamK,uTw;
float ray(vec2 d,vec2 q){float al=dot(d,q);if(al<=0.)return 0.;float ac=(q.x*d.y-q.y*d.x)/(4.+al*.155);return exp(-2.2*ac*ac)*smoothstep(8.,46.,al)*(1.-smoothstep(150.,262.,al));}
float beamAt(vec2 p){vec2 q=p-uTw;return uBeamK.x*ray(uBeam.xy,q)+uBeamK.y*ray(uBeam.zw,q);}`,rg=`${ml}
uniform sampler2D tDyn,tDynD,tDust;uniform vec4 uDB,uDBox;uniform float uClk,uShK;uniform mat4 uShM;uniform sampler2DShadow tSh;uniform vec3 uHaze,uPall;
float outside(vec2 p){return max(max(abs(p.x)-206.,-206.-p.y),p.y-146.);}`,sg=`
  vec2 dzW=texture(tN3,vec3(vWP.xz*.0047+uClk*vec2(.0016,-.001),uClk*.003)).rg-.5;
  float dz=texture(tDust,(vWP.xz+dzW*vec2(34.,22.)-uDBox.xy)*uDBox.zw).r,dh=dz*exp(-max(vWP.y-16.,0.)*.045); // dh: tall things (the lighthouse) rise out of it into the sun
`,og="diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.55,.15)))*vec3(1.05,.9,.72),dh*.72);",ag=i=>`{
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
  }}`,lg=i=>`{
  float b=texture(tN3,vec3(vWP.xz*.0031+uClk*vec2(.0042,-.0026),uClk*.004)).r;
  float k=dz*${[".66",".40",".27"][+i]}*(.45+.95*smoothstep(.36,.62,b))*exp(-max(vWP.y-3.,0.)*.018);
  outgoingLight=mix(outgoingLight,uPall*(.55+.95*b),min(k,.86));
  outgoingLight=mix(outgoingLight,uHaze,smoothstep(14.,190.,outside(vWP.xz))*.86);}`,OM=`vec3 tl(vec2 p,float s,float o){return vec3(p.x*s,dot(p,vec2(.371,.233))*s+o,p.y*s);}
`,kM=`{vec4 bl=texture(tStain,(P-uDBox.xy)*uDBox.zw);if(bl.r+bl.a>.012){float q=fbm(tl(P,1.9,3.)),e=fbm(tl(P,.52,9.)),pool=smoothstep(.36,.60,bl.a+(q-.5)*.62),old=smoothstep(.06,.62,bl.r+(e-.5)*.55)*(.42+.58*smoothstep(.36,.60,q))*smoothstep(.02,.10,bl.r);
  vec3 dry=mix(vec3(.150,.052,.032),vec3(.105,.026,.017),pool),wet=vec3(.135,.012,.010);diffuseColor.rgb=mix(diffuseColor.rgb,mix(dry,wet,bl.g*pool)*(.65+.7*q),max(pool*.90,old*.76));}}`,BM=`vec2 P=vWP.xz;float n=fbm(tl(P,.5,0.)),m=fbm(tl(P,.085,7.)),big=vn(tl(P,.021,3.)),fine=vn(tl(P,5.5,1.));vec4 gm=texture(tGround,P/${cd.toFixed(1)}+.5);float ao=smoothstep(.02,.55,gm.r);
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
  diffuseColor.rgb*=1.-.52*ao;${kM}`,cg=`float side=step(.5,1.-abs(normalize(vWN).y));float n=fbm(vWP*.83),m=fbm(vWP*.17+3.);
  if(side>.5){
    float st=fbm(vec3(vWP.x*2.3,vWP.y*.13,vWP.z*2.3));diffuseColor.rgb*=mix(.80,1.14,n)*mix(.86,1.12,m)*(smoothstep(.22,.55,st)*.30+.72);
    float ft=1.-smoothstep(0.,2.6,vWP.y+(n-.5)*2.4);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.60,.50,.40),ft*.8);
    float pf=fbm(vWP*.41+11.)+.05*fbm(vWP*2.7);float pl=smoothstep(.695,.705,pf),rim=smoothstep(.675,.695,pf)*(1.-pl);
    vec2 bu=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)*2.4,vWP.y*5.5);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);float br=step(bf.x,.45)*step(bf.y,.40);
    diffuseColor.rgb=mix(diffuseColor.rgb*(1.+.25*rim),vec3(.30,.185,.120)*(.65+.6*h31(vec3(floor(bu),1.)))*(.55+.45*br),pl);
  }`,HM=cg+`else{
    vec2 P=vWP.xz;float a=fbm(tl(P,.36,2.)),b=fbm(tl(P,.11,9.)),c=vn(tl(P,3.6,4.));
    diffuseColor.rgb*=mix(.66,1.20,a)*(.86+.24*c);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.43,.34,.23),smoothstep(.50,.66,b)*.45);
    vec2 g=P/2.45,cc=floor(g),ff=abs(fract(g)-.5),w=fwidth(g);diffuseColor.rgb*=.90+.17*h31(vec3(cc,7.));diffuseColor.rgb*=1.-.30*max(smoothstep(.478-w.x,.49,ff.x),smoothstep(.478-w.y,.49,ff.y))*smoothstep(.36,.6,a)*(1.-smoothstep(.12,.4,max(w.x,w.y)));
    diffuseColor.rgb*=1.-.42*smoothstep(.56,.70,fbm(tl(P,.27,41.)));
  }`,GM=cg+`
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
  }`,VM="float up=smoothstep(.35,.9,normalize(vWN).y);",hg={wall:{color:HM},facade:{color:GM},ground:{color:BM},metal:{color:VM+"float n=fbm(vWP*2.2);diffuseColor.rgb*=mix(.72,1.18,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.085,.035),smoothstep(.60,.72,fbm(vWP*2.6+4.))*.65);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.35,.22),up*smoothstep(.40,.66,fbm(vWP*.7+9.))*.42);",rough:"roughnessFactor*=.8+.5*fbm(vWP*1.3);"},soft:{color:"diffuseColor.rgb*=mix(.70,1.22,fbm(vWP*3.));"},leaf:{color:"diffuseColor.rgb*=mix(.55,1.35,fbm(vWP*2.4));"},tower:{color:"diffuseColor.rgb*=mix(.80,1.08,fbm(vec3(vWP.x*1.6,vWP.y*.3,vWP.z*1.6)));float tp=smoothstep(.61,.63,fbm(vWP*.8+4.));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.43,.38,.31),tp*.6);"},cloth:{color:"float cn=fbm(vWP*2.1);diffuseColor.rgb*=mix(.74,1.16,cn);if(dz>.3&&fbm(vWP*1.25+4.)>.86-dz*.34)discard;"},glass:{},water:{color:"diffuseColor.rgb*=.7+.6*fbm(vWP*vec3(.35,1.,1.1)+vec3(uClk*.05,0.,uClk*.02));"},uMetal:{color:"diffuseColor.rgb*=mix(.8,1.12,fbm(vWP*2.2));"},horde:{color:"diffuseColor.rgb*=mix(.62,1.2,fbm(vWP*4.))*mix(.42,1.,smoothstep(0.,1.4,vWP.y));"},glow:{emit:"totalEmissiveRadiance+=diffuseColor.rgb*(vWP.y>30.?1.2:.05);"}},ug=`
uniform sampler2D tGround,tStain;
`+OM;var Ti=ce?{time:"day",sprayColor:[.56,.44,.29],dustColor:[.56,.44,.29],smokeColor:[.13,.11,.095]}:{time:"night",sprayColor:[.3,.36,.44],dustColor:[.1,.085,.07],smokeColor:[.03,.034,.042]},gl=(i,t,e)=>{let n=new an(new Uint8Array([i,t,e,255]),1,1);return n.needsUpdate=!0,n},Vo=64;var ud=27,vl=37,pg=38,fd=39,mg=new Uint8Array(Vo*4).fill(127),dd=new an(mg,Vo,1);dd.needsUpdate=!0;var Ue={uClk:{value:0},tCirc:{value:dd},tLamp:{value:gl(127,127,0)},uLB:{value:new Ne(0,0,1,1)},uDay:{value:0},uBeam:{value:new Ne(0,1,0,-1)},uBeamK:{value:new se(0,0)},uTw:{value:new se(2,0)},tDyn:{value:gl(0,0,0)},tDynD:{value:gl(0,0,0)},uDB:{value:new Ne(0,0,1,1)},uXr:{value:new Ne(0,0,50,0)},tWalk:{value:gl(0,0,0)},tBlood:{value:gl(0,0,0)}},WM=`${ml}
uniform sampler2D tLamp,tDyn,tDynD,tBlood;uniform vec4 uLB,uDB;uniform float uDay,uClk;
float outside(vec2 p){return max(max(abs(p.x)-206.,-206.-p.y),p.y-146.);}`,qM=(i,t)=>`{
  vec3 wn=normalize(vWN);vec2 pw=texture(tLamp,(vWP.xz-uLB.xy)*uLB.zw).rg*2.;float amb=mix(mix(${t?".34,1.":".62,1.55"},min(pw.g,1.)),1.,uDay);
  amb*=1.-.68*smoothstep(0.,45.,outside(vWP.xz))*(1.-uDay);
  reflectedLight.directDiffuse*=amb;reflectedLight.indirectDiffuse*=amb;reflectedLight.directSpecular*=amb;
  vec3 eye=normalize(cameraPosition-vWP);
  vec3 vq=(vWP+wn*.4-vec3(${Mn.min.map(e=>e.toFixed(1)).join()}))/vec3(${Mn.size.map(e=>e.toFixed(1)).join()});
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
  }}`,pd=`
uniform vec4 uXr;uniform sampler2D tWalk;`,hd=(i="1.6",t="uXr.z")=>`if(uXr.w>0.&&vWP.y>${i}){vec3 xr=vWP-cameraPosition;vec2 xg=vWP.xz+xr.xz*((.8-vWP.y)/xr.y);float xm=distance(vWP.xz,uTw)<11.?15.:${t},xk=texture2D(tWalk,xg/640.+.5).r*(1.-smoothstep(xm*.72,xm,distance(xg,uXr.xy)))*uXr.w;
  float xn=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));if(xk>.46+xn*.03)discard;}`,md={true:hd(),high:hd("9."),near:hd("1.6","12.")};function gg(i){let t=new _i(1,1,1).translate(.5,.5,.5),e=new un;e.index=t.index,e.setAttribute("position",t.attributes.position),e.instanceCount=i.length,e.setAttribute("at",new Yn(new Float32Array(i.flatMap(r=>[r.x0,r.z0,r.x1-r.x0,r.z1-r.z0])),4)),e.setAttribute("high",new Yn(new Float32Array(i.map(r=>r.h)),1));let n=new Ee(e,new be({transparent:!0,depthWrite:!1,uniforms:{uXr:Ue.uXr,tWalk:Ue.tWalk},vertexShader:"attribute vec4 at;attribute float high;varying vec3 vWP;void main(){vWP=vec3(at.x+position.x*at.z,position.y*high,at.y+position.z*at.w);gl_Position=projectionMatrix*viewMatrix*vec4(vWP,1.);}",fragmentShader:`varying vec3 vWP;uniform vec4 uXr;uniform sampler2D tWalk;void main(){if(uXr.w<=0.||vWP.y<1.6)discard;vec3 xr=vWP-cameraPosition;vec2 xg=vWP.xz+xr.xz*((.8-vWP.y)/xr.y);float xk=texture2D(tWalk,xg/640.+.5).r*(1.-smoothstep(uXr.z*.72,uXr.z,distance(xg,uXr.xy)))*uXr.w;
      float a=smoothstep(.45,.51,xk)*mix(${ce?".34,.14":".46,.20"},smoothstep(.55,1.,xk));if(a<.01)discard;gl_FragColor=vec4(${ce?"vec3(.075,.056,.040)":"vec3(.0045,.0075,.013)"},a);}`}));return n.frustumCulled=!1,n.layers.set(1),n.renderOrder=2,n.name="ghosts",n}var eu=`
attribute float aZ;uniform sampler2D tCirc;varying float vPow;`,nu=`
vPow=texelFetch(tCirc,ivec2(int(aZ+.5),0),0).r*2.;`;function yl(i,{color:t="",rough:e="",emit:n=""},{xray:r=!1,power:s=!1,dusk:o=!0,thin:a=!1}={}){return ce?YM(i,{color:t,rough:e,emit:n},{xray:r,thin:a}):(i.onBeforeCompile=l=>{l.uniforms.tN3={value:Gs},Object.assign(l.uniforms,Ho,Ue),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+(s?eu:"")).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 wq=vec4(position,1.);vec3 wn=normal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=wn;`+(s?nu:"")),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+(s?"varying float vPow;":"")+jh+WM+gs+(r?pd:"")).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+(r?md[r]:"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+e).replace("#include <color_fragment>",`#include <color_fragment>
`+t).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+n).replace("#include <opaque_fragment>",(o?`outgoingLight=mix(outgoingLight,vec3(.0035,.0062,.011),smoothstep(35.,165.,outside(vWP.xz))*.96*(1.-uDay));
`:"")+"#include <opaque_fragment>").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+qM(i.isMeshStandardMaterial,!o))},i.customProgramCacheKey=()=>"game"+t+e+n+r+s+o,i)}var XM=/tGround|tl\(/;function YM(i,{color:t,rough:e,emit:n},{xray:r,thin:s}){return i.onBeforeCompile=o=>{o.uniforms.tN3={value:Gs},Object.assign(o.uniforms,Ue,Zn),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 wq=vec4(position,1.);vec3 wn=normal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=wn;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+rg+gs+(XM.test(t)?ug:"")+(r?pd:"")).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+(r?md[r]:"")+sg).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+e).replace("#include <color_fragment>",`#include <color_fragment>
`+t).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+og+n).replace("#include <opaque_fragment>",lg(s)+`
#include <opaque_fragment>`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+ag(s===2?"1.45":"1."))},i.customProgramCacheKey=()=>"day"+t+e+n+r+s,i}var xl={xray:!0},tu={xray:"high"},vn=(i,t,e)=>yl(new Li({vertexColors:!0,...i}),t,e),xg=`float side=1.-abs(normalize(vWN).y);float n=fbm(vWP*.9);float st=fbm(vec3(vWP.x*2.6,vWP.y*.16,vWP.z*2.6));
  diffuseColor.rgb*=mix(.55,1.18,n);diffuseColor.rgb*=mix(1.,smoothstep(.2,.62,st)*.65+.42,side);diffuseColor.rgb*=mix(.6,1.,smoothstep(0.,2.2,vWP.y));
  float pl=smoothstep(.6,.66,fbm(vWP*.45+11.));vec2 bu=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)*2.6,vWP.y*6.);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);
  float br=step(bf.x,.45)*step(bf.y,.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.10,.07)*(.55+.6*h31(vec3(floor(bu),1.)))*(.45+.55*br),pl*side*.85);`,$M=i=>xg+`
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
  }`,ZM=i=>`totalEmissiveRadiance+=diffuseColor.rgb*${i}+vec3(.35,.5,.7)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.)*${i};`,fg="roughnessFactor*=.55+.6*fbm(vWP*1.3);",KM=(i,t)=>{let e=new Xn({vertexColors:!0});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,Ue),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`+eu).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=(modelMatrix*vec4(position,1.)).xyz;`+nu),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying float vPow;uniform vec2 uTw;`+pd).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+md.high).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=max(vPow*${i.toFixed(2)},.03);`)},e.customProgramCacheKey=()=>"gameglow"+i,e},JM="vec4 bl=texture(tBlood,(vWP.xz-uLB.xy)*uLB.zw);float bk=0.;",jM=`if(bl.r+bl.a>.012){vec2 bp=vWP.xz;float q=fbm(vec3(bp.x*1.9,dot(bp,vec2(.70,.44))+3.,bp.y*1.9))*.62+fbm(vec3(bp.x*6.1,dot(bp,vec2(2.26,1.42)),bp.y*6.1))*.38,e=fbm(vec3(bp.x*.52,dot(bp,vec2(.19,.12))+9.,bp.y*.52));
  float s=bl.a+(q-.5)*1.05,pool=smoothstep(.30,.62,s),deep=smoothstep(.52,1.02,s),old=smoothstep(.04,.62,bl.r+(e-.5)*.55)*(.30+.70*smoothstep(.36,.62,q))*smoothstep(.02,.10,bl.r);
  vec3 film=diffuseColor.rgb*vec3(.52,.058,.052)+vec3(.010,.0,.0);bk=max(pool,old*.82);diffuseColor.rgb=mix(diffuseColor.rgb,mix(film,vec3(.050,.0032,.0036),max(deep*.92,old*.45)),bk);}`,QM=()=>({wall:vn({roughness:.92},{color:xg},xl),facade:vn({roughness:.9},{color:$M(.15),emit:"totalEmissiveRadiance+=fEm*vPow;"},{xray:!0,power:!0}),ground:vn({roughness:.62},{color:JM+"float n=fbm(vWP*vec3(.5,1.,.5));diffuseColor.rgb*=mix(.4,1.35,n)*(.82+.36*vn(vWP*7.))*mix(.7,1.2,vn(vWP*.11+3.));float ck=abs(fbm(vWP*.33+5.)-.5);diffuseColor.rgb*=mix(.5,1.,smoothstep(.0,.012,ck));"+jM,rough:"roughnessFactor=mix(.34,.85,smoothstep(.3,.72,fbm(vWP*vec3(.33,1.,.33)+20.)));roughnessFactor=mix(roughnessFactor,mix(.42,.20,bl.g),bk);"}),metal:vn({roughness:.42,metalness:.35},{color:"float n=fbm(vWP*2.2);diffuseColor.rgb*=mix(.5,1.2,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.075,.035),smoothstep(.62,.74,fbm(vWP*3.1+4.))*.6);",rough:fg},tu),soft:vn({roughness:.75},{color:"diffuseColor.rgb*=mix(.55,1.2,fbm(vWP*3.));",rough:fg}),leaf:vn({roughness:.6,flatShading:!0},{color:"diffuseColor.rgb*=mix(.35,1.5,fbm(vWP*4.));"},{xray:"near"}),tower:vn({roughness:.8},{color:"diffuseColor.rgb*=mix(.7,1.1,fbm(vec3(vWP.x*1.6,vWP.y*.3,vWP.z*1.6)));",emit:"totalEmissiveRadiance+=vPow*diffuseColor.rgb*vec3(1.,.82,.58)*mix(.62,.30,smoothstep(10.,38.,vWP.y))*(.55+.45*abs(normal.z));"},{xray:!0,power:!0}),cloth:vn({roughness:.7,side:Fe},{color:"diffuseColor.rgb*=mix(.5,1.1,fbm(vWP*2.));"},xl),glass:vn({roughness:.12,metalness:.3},{}),water:vn({roughness:.16,metalness:.2},{color:"diffuseColor.rgb*=.6+.7*fbm(vWP*vec3(.5,1.,1.4)+vec3(uClk*.12,0.,uClk*.05));",rough:"roughnessFactor=mix(.12,.4,fbm(vWP*vec3(.8,1.,2.)+vec3(0.,uClk*.5,uClk*.16)));"}),uMetal:vn({roughness:.42,metalness:.2},{color:"diffuseColor.rgb*=mix(.65,1.15,fbm(vWP*2.2));",emit:ZM(".26")}),horde:yl(new ss({vertexColors:!0}),{color:"diffuseColor.rgb*=mix(.5,1.15,fbm(vWP*5.))*mix(.3,1.,smoothstep(0.,1.5,vWP.y));"},{dusk:!1}),glow:KM(1.7),eyes:new Xn({color:new Pt(3,3,3)})}),dg={side:Fe},Ei=hg,t3=()=>({wall:vn({roughness:.95},Ei.wall,xl),facade:vn({roughness:.92},Ei.facade,xl),ground:vn({roughness:.97},Ei.ground),metal:vn({roughness:.6,metalness:.15},Ei.metal,tu),soft:vn({roughness:.88},Ei.soft),leaf:vn({roughness:.75,...dg},Ei.leaf,{xray:"near"}),tower:vn({roughness:.85},Ei.tower,xl),cloth:vn({roughness:.85,...dg},Ei.cloth,tu),glass:vn({roughness:.18,metalness:.3},Ei.glass),water:vn({roughness:.3,metalness:.1},Ei.water),uMetal:vn({roughness:.55,metalness:.1},Ei.uMetal,{thin:2}),horde:yl(new ss({vertexColors:!0}),Ei.horde,{thin:1}),glow:vn({roughness:.6},Ei.glow,tu),eyes:new Xn({color:"#000000"})}),Je=ce?t3():QM();function vg(i,t){let e=Mn.cell,[n,r,s]=Mn.size.map(A=>Math.round(A/e)),[o,a,l]=Mn.min,c=new Uint16Array(n*r*s*4),h=new Uint8Array(n*r*s*4),u=new Float32Array(n*r*s*7),f=rs.toHalfFloat,m=(A,z,I)=>{let D=Math.min(1,Math.max(0,(I-A)/(z-A)));return D*D*(3-2*D)},x=(A,z)=>Math.max(0,Math.floor((A-z)/e)),p=(A,z,I)=>Math.min(I-1,Math.floor((A-z)/e)),d=4,g=new Uint8Array(n*s*d).fill(255),y=new Float32Array(n*s*d),b=new Pt,v=new q;for(let A of i){b.set(A.c);let z=b.r*A.k,I=b.g*A.k,D=b.b*A.k,B=!!A.to,O=Math.cos(A.ang??0),st=Math.cos((A.ang??0)*(1-(A.pen??0)));B&&v.set(...A.to).sub(new q(...A.p)).normalize();let L=Math.min(A.r,Math.sqrt(A.k/.02));for(let F=x(A.p[2]-L,l);F<=p(A.p[2]+L,l,s);F++)for(let G=x(A.p[0]-L,o);G<=p(A.p[0]+L,o,n);G++){let it=0;for(let lt=x(A.p[1]-L,a);lt<=p(A.p[1]+L,a,r);lt++){let K=A.p[0]-(o+(G+.5)*e),vt=A.p[1]-(a+(lt+.5)*e),V=A.p[2]-(l+(F+.5)*e),ut=K*K+vt*vt+V*V;if(ut>L*L)continue;let ht=Math.sqrt(ut)||1,Mt=Math.pow(1-Math.pow(ht/A.r,4),2)/Math.max(ut,2)-.02/A.k;if(B&&(Mt*=m(O,st,-(K*v.x+vt*v.y+V*v.z)/ht)),Mt<=0)continue;let $t=(F*r*n+lt*n+G)*7,Rt=Mt*A.k;u[$t]+=z*Mt,u[$t+1]+=I*Mt,u[$t+2]+=D*Mt,u[$t+3]+=K/ht*Rt,u[$t+4]+=vt/ht*Rt,u[$t+5]+=V/ht*Rt,u[$t+6]+=Rt,lt<3&&(it+=Rt)}if(it>0){let lt=(F*n+G)*d,K=-1,vt=0;for(let V=0;V<d;V++){if(g[lt+V]===A.circ||g[lt+V]===255){K=V;break}y[lt+V]<y[lt+vt]&&(vt=V)}if(K<0){if(y[lt+vt]>it)continue;K=vt,y[lt+K]=0}g[lt+K]=A.circ,y[lt+K]+=it}}}for(let A=0,z=0;A<c.length;A+=4,z+=7){let I=u[z+6]||1;for(let D=0;D<3;D++)c[A+D]=f(u[z+D]),h[A+D]=127.5+127.5*u[z+3+D]/I;c[A+3]=f(1)}let E=(A,z)=>{let I=new is(A,n,r,s);return I.type=z,I.format=Hn,I.minFilter=I.magFilter=Be,I.needsUpdate=!0,I};Object.assign(Ho,{tVC:{value:E(c,en)},tVD:{value:E(h,Bn)}});let w=new Uint8Array(n*s*5),_=[[0,0],[3,0],[-3,0],[0,3],[0,-3]];for(let A=0;A<s;A++)for(let z=0;z<n;z++)_.forEach(([I,D],B)=>{w[(A*n+z)*5+B]=t(o+(z+.5)*e+I,l+(A+.5)*e+D)});let M=new Uint8Array(n*s*4),C=new an(M,n,s);C.minFilter=C.magFilter=Be,Ue.tLamp.value=C,Ue.uLB.value.set(o,l,1/Mn.size[0],1/Mn.size[2]);let P=new Float32Array(Vo).fill(1);P[fd]=0;let R=!0;return{power:P,set(A,z){Math.abs(P[A]-z)>.004&&(P[A]=z,R=!0)},flush(){if(R){R=!1;for(let A=0;A<Vo;A++)mg[A*4]=Math.min(255,P[A]*127.5);dd.needsUpdate=!0;for(let A=0,z=n*s;A<z;A++){let I=0,D=0;for(let O=A*d,st=O+d;O<st&&g[O]!==255;O++)I+=y[O],D+=y[O]*P[g[O]];let B=0;for(let O=A*5,st=O+5;O<st;O++){let L=w[O];B+=L===255?.7:P[L]<1?P[L]:1}M[A*4]=I>0?Math.min(255,D/I*127.5):127,M[A*4+1]=B*25.5}C.needsUpdate=!0}}}}var Go=(i,t,e,n)=>i.setAttribute(t,new Yn(new Float32Array(e),n));function yg(i){let t=new li(.12,5,7.3,24,1,!0).translate(0,-3.65,0),e=new un;e.index=t.index,e.setAttribute("position",t.attributes.position),e.setAttribute("normal",t.attributes.normal),Go(e,"ip",i.flatMap(r=>r.p),3),Go(e,"aZ",i.map(r=>r.circ),1),e.instanceCount=i.length;let n=new Ee(e,new be({transparent:!0,depthWrite:!1,blending:ci,side:Fe,uniforms:{tCirc:Ue.tCirc,c:{value:new Pt("#ff9d45").multiplyScalar(.13)}},vertexShader:"attribute vec3 ip;varying float t;varying vec3 n,v;"+eu+"void main(){"+nu+"t=-position.y/7.3;vec4 q=viewMatrix*vec4(position+ip,1.);n=normalMatrix*normal;v=-q.xyz;gl_Position=vPow<.01?vec4(2.,2.,2.,1.):projectionMatrix*q;}",fragmentShader:"varying float t,vPow;varying vec3 n,v;uniform vec3 c;void main(){float e=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c*vPow*pow(clamp(e,0.,1.),2.2)*pow(clamp(1.-t,0.,1.),1.3)*smoothstep(0.,.03,t),1.);}"}));return n.frustumCulled=!1,n.layers.set(1),n}function _g(i){let t=new un;t.setAttribute("position",new ue([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),t.setIndex([0,2,1,0,3,2]),Go(t,"ip",i.flatMap(n=>n.p),3),Go(t,"ic",i.flatMap(n=>new Pt(n.c).multiplyScalar(n.k).toArray()),3),Go(t,"is",i.flatMap(n=>[n.w,n.l]),2),Go(t,"aZ",i.map(n=>n.circ),1),t.instanceCount=i.length;let e=new Ee(t,new be({transparent:!0,depthWrite:!1,side:Fe,blending:ci,uniforms:{tN3:{value:Gs},tCirc:Ue.tCirc,uT:Ue.uClk},vertexShader:"attribute vec3 ip,ic;attribute vec2 is;varying vec2 q;varying vec3 c,w;"+eu+"void main(){"+nu+"vec2 C=cameraPosition.xz,P=mix(C,ip.xz,cameraPosition.y/(cameraPosition.y+ip.y)),d=normalize(P-C),s=vec2(-d.y,d.x);P+=s*position.x*is.x+d*position.z*is.y;q=position.xz;c=ic*vPow;w=vec3(P.x,.035,P.y);gl_Position=vPow<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`varying vec2 q;varying vec3 c,w;uniform float uT;${gs}
      void main(){float pud=1.-smoothstep(.36,.6,fbm(w*vec3(.33,1.,.33)+20.));float wob=(vn(w*4.+vec3(0.,uT*1.4,0.))-.5)*.5;float f=exp(-pow(abs(q.x+wob)*2.2,2.))*pow(max(1.-abs(q.y),0.),1.6);gl_FragColor=vec4(c*f*mix(.25,1.,pud)*(.6+.8*vn(w*6.)),1.);}`}));return e.frustumCulled=!1,e.layers.set(1),e}function bg(i,t,e,n,r,s){i.box("wall",t.roof,0,s,0,n-.3,.1,r-.3);for(let a of[-1,1])i.box("wall",t.trim,0,s,a*(r/2-.15),n+.2,.85,.34),i.box("wall",t.trim,a*(n/2-.15),s,0,.34,.85,r+.2);let o=2+Math.floor(n*r/60);for(let a=0;a<o;a++){let l=e.range(-n/2+1.8,n/2-1.8),c=e.range(-r/2+1.8,r/2-1.8),h=e();if(h<.3){i.add("metal","cyl",e.pick([t.tank,t.metal]),l,s+.7,c,1.9,1.9,1.9),i.add("metal","cone",t.dark,l,s+2.6,c,2.1,.6,2.1);for(let[u,f]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])i.box("metal",t.dark,l+u,s,c+f,.12,.8,.12)}else if(h<.6)i.box("metal",t.metal,l,s+.1,c,1.7,1,1.2,e()*.3),i.add("metal","cyl",t.dark,l,s+1.1,c,.9,.08,.9);else if(h<.75)i.box("wall",t.walls[1],l,s,c,2.8,2.5,2.6),i.box("wall",t.trim,l,s+2.5,c,3.1,.16,2.9),i.box("metal",t.dark,l,s,c+1.32,.9,1.9,.06);else if(h<.88)i.box("metal",t.solar,l,s+.5,c,2.6,.08,1.5,0,.45);else{i.box("metal",t.dark,l,s,c,.08,3.4,.08);for(let u=0;u<4;u++)i.box("metal",t.dark,l,s+1.8+u*.4,c,1.3-u*.2,.04,.04)}}}function Mg(i,t,e,n,r,s,o){i.push(e,0,n,r),i.add("metal","cyl6",t.dark,0,0,0,.5,.5,.5),i.add("metal","cyl6",t.dark,0,0,0,.17,7.2,.17),i.bar("metal",t.dark,[0,7.1,0],[0,7.5,2.1],.07),i.box("metal",t.dark,0,7.42,2.3,.42,.16,1),i.box(s?"glow":"glass",s?t.lamp:t.glass,0,7.34,2.3,.32,.09,.8),i.pop(),s&&o.push([e+Math.sin(r)*2.3,7.3,n+Math.cos(r)*2.3])}function gd(i,t,e,n,r,s){i.add("soft","taper",t.trunk,n,0,r,.5*s,2.6*s,.5*s);for(let o=0;o<9;o++){let a=e()*6.28,l=e.range(0,1.2)*s;i.add("leaf","rock",e.pick(t.leaf),n+Math.cos(a)*l,(2.7+e()*1.9)*s,r+Math.sin(a)*l,e.range(1.3,2.1)*s,e.range(1.1,1.6)*s,e.range(1.3,2.1)*s,e()*3)}}var e3={role:{name:"\u804C\u8D23\u8272\uFF08\u8C01\u4E5F\u4E0D\u8BB8\u632A\u7528\uFF0C\u89C1 ls-art-style\uFF09",of:{me:["#ff7a1a","\u81EA\u5DF1"],mate:["#19c3e6","\u540C\u5173\u53E3\u7684\u961F\u53CB"],other:["#d9dde0","\u5176\u4ED6\u961F\u53CB"],acid:["#6cff10","\u55B7\u5410\u8005\u7684\u5149\u3002\u5168\u6E38\u620F\u53EA\u6709\u5B83\u662F\u7EFF\u7684"],acidCore:["#78ff12","\u55B7\u5410\u8005\u56CA\u4F53\u91CC\u9762\u7684\u5149"],furnace:["#ff5a14","Boss \u80F8\u53E3\u7684\u7089\u706B"]}},light:{name:"\u706F\u548C\u706B",of:{headlight:["#ffe2b0","\u8F66\u706F\u3001\u63A2\u7167\u706F\u706F\u9762"],lantern:["#ff9836","\u706F\u82AF\u80CC\u4E0A\u7684\u63D0\u706F"],tailRed:["#ff2a16","\u5C3E\u706F"],warnAmber:["#ffa11f","\u8B66\u793A\u706F"],searchlight:["#fff0d0","\u6E38\u96BC\u673A\u8179\u63A2\u7167\u706F"],droneLamp:["#ffe9c8","\u5C0F\u961F\u65E0\u4EBA\u673A\u7684\u7167\u660E\u706F"],navRed:["#ff2414","\u5DE6\u7FFC\u5C16\u822A\u706F"],navWhite:["#eaf2ff","\u53F3\u7FFC\u5C16\u822A\u706F"],flood:["#e4eeff","\u8DEF\u969C\u6CDB\u5149\u706F"],relayLit:["#ff8f24","\u914D\u7535\u7BB1\uFF1A\u4EAE\u7740"],relayOut:["#ff2a14","\u914D\u7535\u7BB1\uFF1A\u65AD\u7535"],markAmber:["#ffc070","\u91CD\u751F\u70B9\u7684\u5149\u5708"],beacon:["#fff2d0","\u706F\u5854\u706F\u5BA4"],mastRed:["#ff3020","\u9AD8\u697C\u9876\u7684\u822A\u7A7A\u969C\u788D\u706F"]}},vehicle:{name:"\u8F66\u4F53\u548C\u88C5\u5907",of:{hullOlive:["#4c5446","\u8F66\u4F53\u4E3B\u8272"],hullOliveDark:["#3c433a","\u8F66\u4F53\u6697\u4E00\u6863\u7684\u9762\u3001\u519B\u670D"],hullDeep:["#262b28","\u8F66\u4F53\u6700\u6697\u5904\u3001\u88E4\u5B50"],gunmetal:["#2b3033","\u67AA\u70AE\u3001\u652F\u67B6"],steel:["#596063","\u88F8\u94A2\u3001\u5C65\u5E26"],pitch:["#0d0f10","\u5B54\u6D1E\u3001\u683C\u6805\u5E95"],rubber:["#121314","\u8F6E\u80CE\u3001\u5C65\u5E26\u80F6\u9762"],canvas:["#5b5342","\u5E06\u5E03\u3001\u80CC\u5305"],glassDark:["#0c1419","\u8F66\u7A97"],humanSkin:["#a07a60","\u58EB\u5175\u7684\u8138"],rotorBlur:["#5c6b78","\u65CB\u7FFC\u865A\u5F71"],helmetPale:["#8a9180","\u6B65\u5175\u5934\u76D4\uFF1A\u6BD4\u519B\u670D\u4EAE\uFF0C\u4ECE\u4E0A\u9762\u5148\u770B\u5230\u5934"],gunPale:["#a8b0b2","\u6B65\u5175\u67AA\u7BA1\uFF1A\u591C\u91CC\u4E5F\u770B\u5F97\u51FA\u4E00\u6761\u7EBF"],gunGrey:["#737b7e","\u6B65\u5175\u67AA\u8EAB"],brass:["#8a6a34","\u5F39\u94FE\u3001\u706B\u7BAD\u5F39\u5934"],medicWhite:["#c3c8c0","\u533B\u7597\u5175\u7684\u767D\u5341\u5B57\uFF08\u4E0D\u7528\u7EA2\u5341\u5B57\uFF09"]}},foe:{name:"\u654C\u4EBA",of:{bruteSkin:["#a19e93","\u5DE8\u6C49\uFF1A\u76AE\u80A4"],bruteCloth:["#2c3038","\u5DE8\u6C49\uFF1A\u7834\u88E4\u5B50"],bruteFist:["#6f5a54","\u5DE8\u6C49\uFF1A\u62F3\u5934"],bruteBack:["#6f6964","\u5DE8\u6C49\uFF1A\u80CC\u810A"],bruteEye:["#ff9a3c","\u5DE8\u6C49\uFF1A\u773C"],bruteTooth:["#b5a88c","\u5DE8\u6C49\uFF1A\u7360\u7259"],maw:["#140b0c","\u5634\u91CC"],spitSkin:["#6e5f62","\u55B7\u5410\u8005\uFF1A\u76AE\u80A4"],spitSac:["#2f3018","\u55B7\u5410\u8005\uFF1A\u56CA\u58C1"],spitClaw:["#3a3032","\u55B7\u5410\u8005\uFF1A\u722A\u548C\u811A"],spitEye:["#ffb45a","\u55B7\u5410\u8005\uFF1A\u773C"],bossHide:["#18171a","Boss\uFF1A\u76AE"],bossHideTop:["#232225","Boss\uFF1A\u671D\u4E0A\u7684\u76AE\uFF0C\u4EAE\u4E00\u6863"],bossRib:["#17100f","Boss\uFF1A\u80F8\u53E3\u7684\u808B\u6761"],bossTooth:["#6d6152","Boss\uFF1A\u7259"],bossPole:["#5a6267","Boss\uFF1A\u80CC\u4E0A\u7684\u706F\u6746"],bossPoleRust:["#6a5040","Boss\uFF1A\u9508\u4E86\u7684\u706F\u6746"],bossLampHead:["#4b5358","Boss\uFF1A\u706D\u4E86\u7684\u706F\u5934"],bossCable:["#101214","Boss\uFF1A\u65AD\u7535\u7EBF"],bossSlab:["#34353a","Boss\uFF1A\u957F\u8FDB\u80CC\u91CC\u7684\u8DEF\u9762"],bossSlabPale:["#4b4a48","Boss\uFF1A\u957F\u8FDB\u80CC\u91CC\u7684\u8DEF\u7F18\u77F3"],bossLane:["#8f8c80","Boss\uFF1A\u8DEF\u9762\u788E\u5757\u4E0A\u6B8B\u7559\u7684\u8F66\u9053\u7EBF"]}},prop:{name:"\u8DEF\u969C\u3001\u914D\u7535\u7BB1\u3001\u8857\u4E0A\u7269\u4EF6",of:{sandA:["#6a5f49","\u6C99\u888B\u4E00"],sandB:["#5b5140","\u6C99\u888B\u4E8C"],sandC:["#72664e","\u6C99\u888B\u4E09"],jersey:["#6e6e69","\u6C34\u6CE5\u9694\u79BB\u58A9"],hazard:["#a34a20","\u9694\u79BB\u58A9\u6A59\u6761"],hazardPale:["#8d8a80","\u9694\u79BB\u58A9\u767D\u6761"],wreckDark:["#30353a","\u5E9F\u8F66\u4E0B\u534A"],wreck:["#4d5a62","\u5E9F\u8F66\u8F66\u8EAB"],wreckRust:["#5a3322","\u5E9F\u8F66\u5F15\u64CE\u76D6\u9508"],wreckTail:["#4a1410","\u5E9F\u8F66\u706D\u4E86\u7684\u5C3E\u706F"],crossRust:["#54483f","\u94A2\u67B6\u62D2\u9A6C"],wire:["#8b9498","\u94C1\u4E1D\u7F51"],drumRust:["#5a3a2a","\u6CB9\u6876"],drumRustLight:["#6b4530","\u6CB9\u6876\u4EAE\u4E00\u6863"],drumLid:["#2a2422","\u6CB9\u6876\u76D6"],mastFoot:["#5c5b57","\u706F\u67B6\u5E95\u5EA7"],debrisA:["#5f5e5a","\u788E\u5757\u4E00"],debrisB:["#4a4844","\u788E\u5757\u4E8C"],debrisC:["#3a3431","\u788E\u5757\u4E09"],boxGrey:["#5d6260","\u914D\u7535\u7BB1\u7BB1\u4F53"],boxGreyDark:["#4a4f4e","\u914D\u7535\u7BB1\u6697\u9762"],boxPlinth:["#66645f","\u914D\u7535\u7BB1\u5E95\u5EA7"],boxDoor:["#6b706d","\u914D\u7535\u7BB1\u95E8"],boxSign:["#a5742a","\u914D\u7535\u7BB1\u8B66\u793A\u724C"],crateRed:["#7a3326","\u96C6\u88C5\u7BB1\u7EA2"],crateTeal:["#2f5a66","\u96C6\u88C5\u7BB1\u9752"],crateOchre:["#8a6a2c","\u96C6\u88C5\u7BB1\u9EC4"],crateGrey:["#54585a","\u96C6\u88C5\u7BB1\u7070"],fenceA:["#5a6468","\u94C1\u76AE\u56F4\u680F\u4E00"],fenceB:["#4b5357","\u94C1\u76AE\u56F4\u680F\u4E8C"],fenceC:["#6a5a48","\u94C1\u76AE\u56F4\u680F\u4E09"],fenceD:["#54606a","\u94C1\u76AE\u56F4\u680F\u56DB"],carGlass:["#10161c","\u505C\u7740\u7684\u8F66\uFF1A\u8F66\u7A97"],carUnder:["#1d1f21","\u505C\u7740\u7684\u8F66\uFF1A\u5E95\u76D8"],carTyre:["#141416","\u505C\u7740\u7684\u8F66\uFF1A\u8F6E\u80CE"],carLamp:["#b8b2a6","\u505C\u7740\u7684\u8F66\uFF1A\u706D\u4E86\u7684\u524D\u706F"],carTail:["#7a1510","\u505C\u7740\u7684\u8F66\uFF1A\u5C3E\u706F"],white:["#ffffff","\u7559\u7ED9\u5B9E\u4F8B\u989C\u8272\u7684\u767D"]}},landmark:{name:"\u5730\u6807",of:{towerRed:["#a34632","\u706F\u5854\u7EA2\u6761\u3001\u5854\u9876"],towerPale:["#b9b2a2","\u706F\u5854\u767D\u6761"],towerHouse:["#8a8170","\u706F\u5854\u4E0B\u7684\u77F3\u5C4B"],hospitalNight:["#9a978c","\u533B\u9662\u5916\u5899\uFF08\u591C\uFF09"],hospitalDay:["#d9d0bc","\u533B\u9662\u5916\u5899\uFF08\u663C\uFF09"]}},roof:{name:"\u8857\u533A\u5916\u7684\u5C4B\u9876\uFF08\u591C\uFF09",of:{roofFarA:["#1c2024",""],roofFarB:["#23262a",""],roofFarC:["#171b1f",""],roofFarD:["#282725",""]}},ui:{name:"\u754C\u9762\uFF08\u5199\u8FDB\u9875\u9762\u7684 CSS \u53D8\u91CF\uFF09",of:{uiAmber:["#ffb25a","\u754C\u9762\u4E3B\u8272\uFF0C\u5B88\u4F4F\u7684"],uiCyan:["#39cdea","\u961F\u53CB"],uiMe:["#ff8a2e","\u81EA\u5DF1"],uiRed:["#ff5a48","\u5371\u9669"],uiInk:["#eef2f5","\u6B63\u6587"],uiDim:["#aab6c2","\u6B21\u8981\u6587\u5B57"]}}},n3=Object.fromEntries(Object.values(e3).flatMap(i=>Object.entries(i.of).map(([t,[e]])=>[t,e]))),mt=new Proxy(n3,{get(i,t){if(typeof t=="string"&&!(t in i)&&t!=="then"&&t!=="toJSON")throw new Error(`\u989C\u8272\u8868\u91CC\u6CA1\u6709\u300C${t}\u300D`);return i[t]}}),i3={me:mt.me,mate:mt.mate,other:mt.other};function iu(i,t={}){let e={};for(let[n,r]of Object.entries(i?.params??{}))e[n]="color"in r?mt[t[n]??r.color]:t[n]??r.v;return e}var me=(i,t,e)=>new q(i,t,e),_l=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),bl=(i,t,e)=>i+(t-i)*e,r3={metal:[.42,.3,.15,0],paint:[.5,.12,.17,0],dark:[.5,.3,.1,0],rubber:[.72,0,.07,0],cloth:[.8,0,.15,0],glass:[.1,.4,.05,0],conc:[.85,0,.05,0],glow:[1,0,0,1.9],glowS:[1,0,0,1],eye:[1,0,2.6,0],hide:[.5,0,.05,0],bone:[.6,0,.08,0]},s3=i=>i.reduce((t,[e,n],r)=>{let[s,o]=i[(r+1)%i.length];return t+e*o-s*n},0)/2;function wg(i,t){if(!t)return i;let e=i.length,n=Math.sign(s3(i)),r=i.map(([s,o],a)=>{let[l,c]=i[(a+1)%e],h=Math.hypot(l-s,c-o),u=-(c-o)/h*n,f=(l-s)/h*n;return[u,f,u*s+f*o+t]});return i.map((s,o)=>{let[a,l,c]=r[(o+e-1)%e],[h,u,f]=r[o],m=a*u-l*h;return Math.abs(m)<1e-6?[i[o][0]+h*t,i[o][1]+u*t]:[(c*u-l*f)/m,(a*f-c*h)/m]})}var Vs=(i,t,e)=>{let n=Math.sqrt(i);return([r,s])=>n===1?[r,s]:[t+(r-t)*n,e+(s-e)*n]},Cn=(i,t,e,n,r=0)=>r?[[i+r,e],[t-r,e],[t,e+r],[t,n-r],[t-r,n],[i+r,n],[i,n-r],[i,e+r]]:[[i,e],[t,e],[t,n],[i,n]];function o3(i,t,e){let n=i.map(()=>new Float64Array(10)),r=i.map(()=>new Set),s=me(),o=me(),a=me();t.forEach((f,m)=>{s.subVectors(i[f[1]],i[f[0]]),o.subVectors(i[f[2]],i[f[0]]),a.crossVectors(s,o);let x=a.length()||1e-9;a.divideScalar(x);let p=-a.dot(i[f[0]]),d=[a.x*a.x,a.x*a.y,a.x*a.z,a.x*p,a.y*a.y,a.y*a.z,a.y*p,a.z*a.z,a.z*p,p*p];for(let g of f){r[g].add(m);for(let y=0;y<10;y++)n[g][y]+=d[y]*x}});let l=t.length,c=(f,m)=>f[0]*m.x*m.x+2*f[1]*m.x*m.y+2*f[2]*m.x*m.z+2*f[3]*m.x+f[4]*m.y*m.y+2*f[5]*m.y*m.z+2*f[6]*m.y+f[7]*m.z*m.z+2*f[8]*m.z+f[9],h=(f,m,x)=>{for(let p of r[f]){let d=t[p];if(d.includes(m))continue;let[g,y,b]=d.map(M=>i[M]),[v,E,w]=d.map(M=>M===f?x:i[M]);a.crossVectors(s.subVectors(y,g),o.subVectors(b,g));let _=me().crossVectors(s.subVectors(E,v),o.subVectors(w,v));if(a.dot(_)<.25*a.length()*_.length()||_.length()<1e-7)return!0}return!1},u=f=>{let m=new Set;for(let x of r[f])for(let p of t[x])p!==f&&m.add(p);return m};for(let f=0;l>e&&f<60;f++){let m=[],x=new Set,p=new Set,d=0;t.forEach(y=>{if(y)for(let b=0;b<3;b++){let v=Math.min(y[b],y[(b+1)%3]),E=Math.max(y[b],y[(b+1)%3]),w=v*1e6+E;if(x.has(w))continue;x.add(w);let _=n[v].map((P,R)=>P+n[E][R]),M=i[v].distanceToSquared(i[E]),C=null;for(let P of[i[v].clone().lerp(i[E],.5),i[v].clone(),i[E].clone()]){let R=c(_,P)+M*M*.002;(!C||R<C[0])&&(C=[R,v,E,P])}m.push(C)}}),m.sort((y,b)=>y[0]-b[0]);let g=Math.max(20,m.length*.12);for(let[,y,b,v]of m){if(l<=e||d>g)break;if(p.has(y)||p.has(b))continue;let E=u(y),w=u(b),_=0;for(let M of E)w.has(M)&&_++;if(!(_!==2||h(y,b,v)||h(b,y,v))){i[y]=v;for(let M=0;M<10;M++)n[y][M]+=n[b][M];for(let M of r[b]){let C=t[M];if(C.includes(y)){for(let P of C)r[P]?.delete(M);t[M]=null,l--}else C[C.indexOf(b)]=y,r[y].add(M)}r[b]=new Set;for(let M of E)p.add(M);for(let M of w)p.add(M);p.add(y),d++}}if(!d)break}return t.filter(Boolean)}var cn=class extends Si{constructor(){super(),this.bones=[{name:"root",parent:-1,at:me(0,0,0)}],this.cur=0,this.a={p:[],n:[],c:[],s:[],i:[],w:[]},this.f={p:[],n:[],c:[],k:[],i:[],w:[]}}bone(t,e,n,r,s){return this.bones.push({name:t,parent:this.idx(e),at:me(n,r,s).applyMatrix4(this.top)}),this.cur=this.bones.length-1,this}idx(t){let e=this.bones.findIndex(n=>n.name===t);if(e<0)throw new Error("no part "+t);return e}on(t){return this.cur=this.idx(t),this}vert(t,e,n,r,s,o){let a=this.a;a.p.push(t.x,t.y,t.z),a.n.push(e.x,e.y,e.z),a.c.push(n.r,n.g,n.b),a.s.push(...r),a.i.push(...s??[this.cur,0,0,0]),a.w.push(...o??[1,0,0,0])}emit(t,e){let n=this.top,r=new de().getNormalMatrix(n),s=r3[t],o=new Pt,a=me();for(let[l,c,h,u,f]of e){let m=[l,c,h].map(x=>x.clone().applyMatrix4(n));a.subVectors(m[1],m[0]).cross(me().subVectors(m[2],m[0])),!(a.lengthSq()<1e-12)&&(a.normalize(),o.set(u),m.forEach((x,p)=>this.vert(x,f?f[p].clone().applyMatrix3(r).normalize():a,o,s)))}return this}loft(t,e,n,r={}){let s=n.map(p=>p.map(d=>me(...d))),o=s[0].length,a=[],l=s.map(p=>p.reduce((d,g)=>d.add(g),me()).divideScalar(o)),c=p=>Array.isArray(e)?e[Math.min(p,e.length-1)]:e;for(let p=0;p+1<s.length;p++)for(let d=0;d<o;d++){let g=(d+1)%o,y=[s[p][d],s[p][g],s[p+1][g],s[p+1][d]],b=r.smooth?[[p,d],[p,g],[p+1,g],[p+1,d]].map(([E,w])=>s[E][w].clone().sub(l[E]).normalize()):null,v=c(p);a.push([y[0],y[1],y[2],v,b&&[b[0],b[1],b[2]]],[y[0],y[2],y[3],v,b&&[b[0],b[2],b[3]]])}let h=(p,d,g)=>{let y=s[p],b=me().subVectors(y[1],y[0]).normalize(),v=me();for(let _=0;_<o;_++)v.add(me().crossVectors(me().subVectors(y[_],l[p]),me().subVectors(y[(_+1)%o],l[p])));v.normalize();let E=me().crossVectors(v,b),w=y.map(_=>new se(_.clone().sub(l[p]).dot(b),_.clone().sub(l[p]).dot(E)));for(let[_,M,C]of Oa.triangulateShape(w,[]))a.push(g?[y[_],y[C],y[M],d]:[y[_],y[M],y[C],d])},u=a.length;h(s.length-1,r.cap||"#000",!1);let f=a.length;h(0,r.base||"#000",!0);let m=0;for(let[p,d,g]of a)m+=p.dot(me().crossVectors(d,g));if(m<0)for(let p of a)[p[1],p[2]]=[p[2],p[1]],p[4]&&([p[4][1],p[4][2]]=[p[4][2],p[4][1]]);let x=a.filter((p,d)=>d<u||(d<f?r.cap!==!1:!!r.base));for(let p=u;p<a.length;p++)p<f&&!r.cap&&(a[p][3]=c(99));return this.emit(t,x)}plan(t,e,n,r,s){return this.loft(t,e,r.map(([o,a,l=0])=>wg(n,a).map(([c,h])=>[c,o,h+l])),s)}side(t,e,n,r,s,o=0,a={}){let l=o?[[r,o],[r+o,0],[s-o,0],[s,o]]:[[r,0],[s,0]];return this.loft(t,e,l.map(([c,h])=>wg(n,h).map(([u,f])=>[c,f,u])),{base:Array.isArray(e)?e[0]:e,...a})}cbox(t,e,n,r,s,o,a,l,c=.05,h={}){return this.plan(t,e,Cn(n-o/2,n+o/2,s-l/2,s+l/2,h.cut),c?[[r,0],[r+a-c,0],[r+a,c]]:[[r,0],[r+a,0]],h)}lathe(t,e,n,r,s={}){let o=(l,c,h)=>{let u=(h+(s.off??0))/r*Math.PI*2;return me(Math.cos(u)*l,c,Math.sin(u)*l)},a=[];for(let l=0;l+1<n.length;l++){let[c,h]=n[l],[u,f]=n[l+1],m=Array.isArray(e)?e[Math.min(l,e.length-1)]:e,x=c-u,p=f-h;for(let d=0;d<r;d++){let g=o(c,h,d),y=o(c,h,d+1),b=o(u,f,d+1),v=o(u,f,d),E=o(p,x,d),w=o(p,x,d+1),_=s.flat?null:1;u>1e-4?a.push([g,b,y,m,_&&[E,w,w]],[g,v,b,m,_&&[E,E,w]]):a.push([g,v,y,m,_&&[E,E,w]]),c<1e-4&&a.splice(-2,2,[g,v,b,m,_&&[E,E,w]])}}return this.emit(t,a)}tube(t,e,n,r,s,o=s,a=6,l=!1,c){let h=me(...n),u=me(...r).sub(h),f=u.length(),m=new En().setFromUnitVectors(me(0,1,0),u.normalize());return this.stack.push(this.top.clone().multiply(new ae().compose(h,m,me(1,1,1)))),this.lathe(t,c?[e,c]:e,l?[[s,0],[o,f],[0,f]]:[[s,0],[o,f]],a),this.pop()}sculpt(t,{cell:e,tris:n=1e9,k:r=.15,cut:s=[],ck:o=.1,lump:a=0,lumpF:l=3,paint:c,soft:h=.12}){let u=t.map(([V,ut,ht,Mt,$t,Rt={}])=>({bone:this.idx(V),a:me(...ut),d:me(...ht).sub(me(...ut)),ra:Mt,rb:$t,k:Rt.k??r,sq:Rt.sq})),f=s.map(([V,ut,ht,Mt])=>({a:me(...V),d:me(...ut).sub(me(...V)),ra:ht,rb:Mt})),m=me(),x=(V,ut)=>{m.copy(ut).sub(V.a),V.sq&&(m.x/=V.sq[0],m.y/=V.sq[1],m.z/=V.sq[2]);let ht=V.d.lengthSq(),Mt=ht?_l(m.dot(V.d)/ht):0,$t=m.x-V.d.x*Mt,Rt=m.y-V.d.y*Mt,le=m.z-V.d.z*Mt;return(Math.sqrt($t*$t+Rt*Rt+le*le)-bl(V.ra,V.rb,Mt))*(V.sq?Math.min(...V.sq):1)},p=(V,ut,ht)=>{let Mt=Math.max(ht-Math.abs(V-ut),0)/ht;return Math.min(V,ut)-Mt*Mt*ht*.25},d=V=>{let ut=1e9;for(let ht of f)ut=p(ut,x(ht,V),o);return ut},g=V=>{let ut=1e9;for(let ht of u)ut=p(ut,x(ht,V),ht.k);return a&&(ut+=a*Math.sin(V.x*l+1)*Math.sin(V.y*l*1.1+2)*Math.sin(V.z*l*.9)),f.length&&(ut=-p(-ut,d(V),o)),ut},y=me(1e9,1e9,1e9),b=me(-1e9,-1e9,-1e9);for(let V of u)for(let[ut,ht]of[[V.a,V.ra],[V.a.clone().add(V.sq?V.d.clone().multiply(me(...V.sq)):V.d),V.rb]]){let Mt=ht*Math.max(1,...V.sq??[1])+e*1.5;y.min(ut.clone().addScalar(-Mt)),b.max(ut.clone().addScalar(Mt))}let v=me().subVectors(b,y).divideScalar(e).ceil(),[E,w,_]=[v.x+1,v.y+1,v.z+1],M=new Float32Array(E*w*_),C=(V,ut,ht)=>(ht*w+ut)*E+V,P=me();for(let V=0;V<_;V++)for(let ut=0;ut<w;ut++)for(let ht=0;ht<E;ht++)M[C(ht,ut,V)]=g(P.set(y.x+ht*e,y.y+ut*e,y.z+V*e));let R=V=>{let ut=e*.3,ht=me();for(let Mt of["x","y","z"]){let $t=V[Mt];V[Mt]=$t+ut;let Rt=g(V);V[Mt]=$t-ut,ht[Mt]=Rt-g(V),V[Mt]=$t}return ht.normalize()},A=new Map,z=[],I=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],D=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],B=(V,ut,ht)=>{let Mt=C(V,ut,ht);if(A.has(Mt))return A.get(Mt);let $t=me(),Rt=0;for(let[le,re]of D){let Qt=I[le],Te=I[re],Ie=M[C(V+Qt[0],ut+Qt[1],ht+Qt[2])],Oe=M[C(V+Te[0],ut+Te[1],ht+Te[2])];if(Ie<0==Oe<0)continue;let Nt=Ie/(Ie-Oe);$t.x+=bl(Qt[0],Te[0],Nt),$t.y+=bl(Qt[1],Te[1],Nt),$t.z+=bl(Qt[2],Te[2],Nt),Rt++}return $t.divideScalar(Rt),z.push(me(y.x+(V+$t.x)*e,y.y+(ut+$t.y)*e,y.z+(ht+$t.z)*e)),A.set(Mt,z.length-1),z.length-1},O=V=>{let ut=R(V);V.addScaledVector(ut,-_l(g(V),-e*.5,e*.5)),ut=R(V);let ht=0;for(let Nt of[1,2.2,4])ht+=_l(1-g(P.copy(V).addScaledVector(ut,Nt*e))/(Nt*e))/Nt;let Mt=_l(1-ht*.62,.12)*bl(.45,1,_l(ut.y*.5+.62)),$t=new Map,Rt=1e9,le=u.map(Nt=>[Nt.bone,x(Nt,V)]);for(let[,Nt]of le)Rt=Math.min(Rt,Nt);for(let[Nt,ke]of le)$t.set(Nt,Math.max($t.get(Nt)??0,Math.exp(-(ke-Rt)/h)));let re=[...$t].sort((Nt,ke)=>ke[1]-Nt[1]).slice(0,4),Qt=re.reduce((Nt,ke)=>Nt+ke[1],0);for(;re.length<4;)re.push([0,0]);let[Te,Ie]=c(V,ut,this.bones[re[0][0]].name,f.length?d(V):1e9),Oe=new Pt(Te).multiplyScalar(Ie[3]>.5?1:Mt);return{P:V,N:ut,C:Oe,s:Ie,bi:re.map(Nt=>Nt[0]),bw:re.map(Nt=>Nt[1]/Qt)}},st=this.top,L=new de().getNormalMatrix(st),F=V=>{this.vert(V.P.clone().applyMatrix4(st),V.N.clone().applyMatrix3(L).normalize(),V.C,V.s,V.bi,V.bw)},G=[],it=(V,ut,ht)=>G.push([V,ut,ht]),lt=(V,ut,ht,Mt,$t)=>{V&&([ht,$t]=[$t,ht]);let Rt=(le,re)=>z[le].distanceToSquared(z[re]);Rt(ut,Mt)<Rt(ht,$t)?(it(ut,ht,Mt),it(ut,Mt,$t)):(it(ut,ht,$t),it(ht,Mt,$t))};for(let V=1;V<_-1;V++)for(let ut=1;ut<w-1;ut++)for(let ht=1;ht<E-1;ht++){let Mt=M[C(ht,ut,V)]<0;M[C(ht+1,ut,V)]<0!==Mt&&lt(!Mt,B(ht,ut-1,V-1),B(ht,ut,V-1),B(ht,ut,V),B(ht,ut-1,V)),M[C(ht,ut+1,V)]<0!==Mt&&lt(Mt,B(ht-1,ut,V-1),B(ht,ut,V-1),B(ht,ut,V),B(ht-1,ut,V)),M[C(ht,ut,V+1)]<0!==Mt&&lt(!Mt,B(ht-1,ut-1,V),B(ht,ut-1,V),B(ht,ut,V),B(ht-1,ut,V))}G=o3(z,G,n);let K=new Map,vt=V=>(K.has(V)||K.set(V,O(z[V].clone())),K.get(V));for(let V of G)for(let ut of V)F(vt(ut));return this.sculpted=this.a.p.length/3,this}fxTri(t,e,n,r,s){let o=this.top,a=Array.isArray(r)?{r:r[0],g:r[0],b:r[0]}:r;t.forEach((l,c)=>{let h=me(...l).applyMatrix4(o),u=this.f;u.p.push(h.x,h.y,h.z);let f=s?s[c]:[0,1,0];u.n.push(...f),u.c.push(a.r,a.g,a.b),u.k.push(...e[c],n),u.i.push(this.cur,0,0,0),u.w.push(1,0,0,0)})}decal(t,e,n,r,s,o,a,l){let c=t===0?[n]:new Pt(e).multiplyScalar(n),h=[[-1,-1],[-1,1],[1,1],[1,-1]],u=f=>[r+h[f][0]*a,s,o+h[f][1]*l];for(let f of[[0,1,2],[0,2,3]])this.fxTri(f.map(u),f.map(m=>h[m]),t,c);return this}halo(t,e,n,r,s,o,a=0){let l=new Pt(t).multiplyScalar(e),c=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let h of[[0,1,2],[0,2,3]])this.fxTri(h.map(()=>[n,r,s]),h.map(u=>c[u]),5+a*20,l,h.map(()=>[o,0,0]));return this}shadow(t,e,n,r,s=.62,o=.045){return this.decal(0,null,s,t,o,e,n,r)}pool(t,e,n,r,s,o,a=.06){return this.decal(1,t,e,n,a,r,s,o)}throwLight(t,e,n,r,s,o,a=.065){let l=new Pt(t).multiplyScalar(e),c=[[-1,0],[-1,1],[1,1],[1,0]];for(let h of[[0,1,2],[0,2,3]])this.fxTri(h.map(u=>[n+c[u][0]*s,a,r+c[u][1]*o]),h.map(u=>c[u]),3,l);return this}shaft(t,e,n,r,s,o,a=14){let l=me(...n),c=me(...r).sub(l),h=c.length(),u=new En().setFromUnitVectors(me(0,0,1),c.normalize()),f=new Pt(t).multiplyScalar(e),m=(p,d)=>{let g=p/a*Math.PI*2,y=d?o:s;return me(Math.cos(g)*y,Math.sin(g)*y,d*h).applyQuaternion(u).add(l).toArray()},x=p=>{let d=p/a*Math.PI*2;return me(Math.cos(d),Math.sin(d),0).applyQuaternion(u).toArray()};for(let p=0;p<a;p++)this.fxTri([m(p,0),m(p+1,0),m(p+1,1)],[[0,0],[0,0],[0,1]],2,f,[x(p),x(p+1),x(p+1)]),this.fxTri([m(p,0),m(p+1,1),m(p,1)],[[0,0],[0,1],[0,1]],2,f,[x(p),x(p+1),x(p)]);return this}scaled(t,e,n,r,s,o,a,l=0,c=0,h=0){return this.stack.push(this.top.clone().multiply(new ae().compose(me(t,e,n),new En().setFromEuler(new On(c,l,h,"YXZ")),me(r,s,o)))),a(this),this.pop()}occlude(t=.2,e=.75){let n=this.a.p,r=this.a.n,s=this.a.c,o=new Set,a=(x,p,d)=>Math.floor(x/t)*73856093^Math.floor(p/t)*19349663^Math.floor(d/t)*83492791,l=me(),c=me(),h=me();for(let x=0;x<n.length;x+=9){l.fromArray(n,x),c.fromArray(n,x+3).sub(l),h.fromArray(n,x+6).sub(l);let p=Math.min(60,Math.ceil(Math.max(c.length(),h.length(),c.distanceTo(h))/t*1.3)+1);for(let d=0;d<=p;d++)for(let g=0;g<=p-d;g++){let y=d/p,b=g/p;o.add(a(l.x+c.x*y+h.x*b,l.y+c.y*y+h.y*b,l.z+c.z*y+h.z*b))}}let u=Array.from({length:22},(x,p)=>{let d=1-(p+.5)/11,g=Math.sqrt(1-d*d),y=p*2.39996;return me(Math.cos(y)*g,d,Math.sin(y)*g)}),f=new Map,m=me();for(let x=this.sculpted?this.sculpted*3:0;x<n.length;x+=3){let p=[n[x],n[x+1],n[x+2],r[x],r[x+1],r[x+2]].map(g=>Math.round(g*50)).join(),d=f.get(p);if(d===void 0){m.fromArray(r,x),l.fromArray(n,x).addScaledVector(m,t*1.45);let g=0,y=0;for(let b of u){let v=b.dot(m);if(!(v<.1)){y+=v;for(let E=0;E<5;E++){let w=t*1.2*E,_=l.y+b.y*w;if(_<0){g+=v*.5;break}if(o.has(a(l.x+b.x*w,_,l.z+b.z*w))){g+=v*(1-E*.16);break}}}}d=1-e*g/y,f.set(p,d)}this.a.s[x/3*4+3]<.01&&(s[x]*=d,s[x+1]*=d,s[x+2]*=d)}return this}done(t="hard",{rest:e={},at:n={}}={}){let r=new We,s=(c,h,u)=>r.setAttribute(c,new ue(h,u)),o=this.a;s("position",o.p,3),s("normal",o.n,3),s("color",o.c,3),s("aS",o.s,4),r.setAttribute("skinIndex",new Mo(o.i,4)),s("skinWeight",o.w,4),r.computeBoundingSphere();let a=t==="hard"?this.bones.length:0;if(a){let c=r.attributes.skinIndex.array;for(let h=3;h<c.length;h+=4)c[h]=a;for(let h=3;h<this.f.i.length;h+=4)this.f.i[h]=a}let l=null;if(this.f.p.length){l=new We;let c=this.f;for(let[h,u,f]of[["position",c.p,3],["normal",c.n,3],["color",c.c,3],["aF",c.k,3],["skinWeight",c.w,4]])l.setAttribute(h,new ue(u,f));l.setAttribute("skinIndex",new Mo(c.i,4)),l.computeBoundingSphere()}return{g:r,fg:l,mat:t,rest:e,at:n,par:a,bones:this.bones,inv:this.bones.map(c=>new ae().makeTranslation(-c.at.x,-c.at.y,-c.at.z)),tris:o.p.length/9,fxTris:this.f.p.length/9}}};var vd={value:0},Sg="vec4 par=vec4(0.,0.,1.,0.);if(skinIndex.w>.5){int pj=int(skinIndex.w+.5)*4,pw=textureSize(boneTexture,0).x;par=texelFetch(boneTexture,ivec2(pj%pw,pj/pw),0);}";function ru(i,t,e,n){let r=new Li({vertexColors:!0,roughness:1,metalness:1}),s={value:new Pt(e)};return r.onBeforeCompile=(o,a)=>{i.onBeforeCompile(o,a),o.uniforms.uT=vd,o.uniforms.uGlow=s,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aS;varying vec4 vS;varying vec3 vOP;flat varying vec4 vPar;`).replace("vWP=(modelMatrix*wq).xyz;vWN=wn;","").replace("#include <skinning_vertex>",`#include <skinning_vertex>
vWP=(modelMatrix*vec4(transformed,1.)).xyz;vWN=mat3(modelMatrix)*objectNormal;vOP=position;vS=aS;{`+Sg+"vPar=par;}");let l=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vS;varying vec3 vOP;flat varying vec4 vPar;uniform float uT;uniform vec3 uGlow;`);for(let[c,h]of Object.entries(t))l=l.replace(new RegExp(`#include <${c}>[^#]*`),`#include <${c}>
${h}
`);o.fragmentShader=l},r.customProgramCacheKey=()=>n,r.userData.glow=s.value,r}var Eg="float rimF=pow(clamp(1.-abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);",a3={color_fragment:"float gA=vS.w*vPar.z;float nA=fbm(vOP*2.2+3.),nB=fbm(vOP*.7+7.);diffuseColor.rgb*=mix(1.,mix(.62,1.22,nA)*mix(.8,1.15,nB),step(gA,.01));float rainS=smoothstep(.45,.62,fbm(vec3(vOP.x*3.4,vOP.y*.35,vOP.z*3.4)))*(1.-abs(normalize(vWN).y));diffuseColor.rgb*=1.-.35*rainS;float chA=smoothstep(.1,.5,vPar.x*1.3-nA*.9+.12);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.013,.012,.011)*(.4+1.4*nA),chA);",roughnessmap_fragment:"roughnessFactor=clamp(vS.x*(.6+.75*fbm(vOP*1.3)),.05,1.);",metalnessmap_fragment:"metalnessFactor=vS.y;",emissivemap_fragment:Eg+"if(gA>.01){totalEmissiveRadiance+=diffuseColor.rgb*gA;diffuseColor.rgb*=.1;}else totalEmissiveRadiance+=diffuseColor.rgb*vS.z+vec3(.35,.5,.7)*rimF*vS.z*.8*(1.-.7*chA);if(vPar.y>.01)totalEmissiveRadiance+=vec3(1.1,.23,.03)*vPar.y*vPar.y*chA*(1.-smoothstep(0.,.013,abs(fbm(vOP*1.9+5.)-.5)))*smoothstep(.42,.62,fbm(vOP*1.1+vec3(0.,uT*.3,uT*.2)));if(vPar.w>.01)totalEmissiveRadiance+=vPar.w*(diffuseColor.rgb*2.2+vec3(1.,.82,.55)*(.12+.8*rimF));"},l3={color_fragment:"float nA=fbm(vOP*1.7),nB=fbm(vOP*5.);diffuseColor.rgb*=mix(.55,1.3,nA)*mix(.75,1.2,nB);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.17,.045,.04),smoothstep(.54,.68,fbm(vOP*1.5+9.))*BLO);float gA=smoothstep(.42,.58,vS.w+(nB-.5)*.55);float vein=(1.-smoothstep(.0,.035,abs(fbm(vOP*2.1+5.)-.5)))*smoothstep(.06,.4,vS.w);",normal_fragment_maps:"if(vS.y<.01){vec3 q=vOP*BF,e=vec3(.12,0.,0.);float h0=fbm(q);vec3 gB=vec3(fbm(q+e.xyy),fbm(q+e.yxy),fbm(q+e.yyx))-h0;gB=(viewMatrix*vec4(gB,0.)).xyz;normal=normalize(normal-(gB-normal*dot(gB,normal))*BA*smoothstep(1.,.4,vS.w));}",roughnessmap_fragment:"roughnessFactor=clamp(vS.x*(.55+.8*nB),.05,1.);",metalnessmap_fragment:"metalnessFactor=vS.y;",emissivemap_fragment:Eg+"float heat=fbm(vOP*HF+vec3(0.,-uT*.9,uT*.2));vec3 gl=mix(uGlow*.35,uGlow*1.15+vec3(.25)*uGlow.g,smoothstep(.3,.62,heat+(vS.w-.86)*COOL));float face=mix(1.,pow(clamp(dot(normal,normalize(vViewPosition)),0.,1.),1.6)*1.1+.08,MEM);face*=mix(1.,.3+.7*smoothstep(.015,.09,abs(fbm(vOP*4.5+2.)-.5)),MEM);totalEmissiveRadiance+=gl*GAIN*face*max(gA,vein*.7)+(diffuseColor.rgb*vS.z+vec3(.35,.5,.7)*rimF*vS.z)*(1.-gA);diffuseColor.rgb*=1.-.85*gA;"},xd=(i,t,e,n="0.",r="1.3",s="0.",o=".45")=>Object.fromEntries(Object.entries(l3).map(([a,l])=>[a,l.replaceAll("GAIN",i).replaceAll("BF",t).replaceAll("BA",e).replaceAll("MEM",n).replaceAll("HF",r).replaceAll("BLO",s).replaceAll("COOL",o)])),Tg={hard:ru(Je.uMetal,a3,"#ffffff","kit-hard"),brute:ru(Je.uMetal,xd("0.","3.","3.","0.","1.3",".55"),"#000000","kit-flesh0"),spitter:ru(Je.uMetal,xd(".8","5.","2.","1.","4."),mt.acidCore,"kit-flesh1"),boss:ru(Je.uMetal,xd("1.75","1.1","4.","0.",".8","0.","1.5"),mt.furnace,"kit-flesh2")},su=new be({transparent:!0,depthWrite:!1,side:Fe,blending:ar,blendSrc:Zi,blendDst:Dr,uniforms:{tN3:{value:Gs},uT:vd},vertexShader:`attribute vec3 aF;varying vec3 vF,vC,vN,vV,vWP;
    #include <common>
    #include <skinning_pars_vertex>
    void main(){vec3 transformed=position,objectNormal=normal;
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <skinning_vertex>
    vWP=(modelMatrix*vec4(transformed,1.)).xyz;vec4 q=viewMatrix*vec4(vWP,1.);vF=aF;${Sg}if(aF.z<1.5||(aF.z>2.5&&aF.z<3.5)||aF.z>5.6)q.xyz*=1.-.4/max(length(q.xyz),1.);
    if(aF.z>4.99&&aF.z<5.5){float sz=length(objectNormal);if(sz>.001)sz=max(sz,-q.z*(aF.z-5.)*.1/projectionMatrix[1][1]);q.xyz*=1.-.6/max(length(q.xyz),1.);q.xy+=aF.xy*sz;}vC=color;if(aF.z>.5)vC*=par.z;vN=normalMatrix*objectNormal;vV=-q.xyz;gl_Position=par.z<.04&&aF.z>.5?vec4(2.,2.,2.,1.):projectionMatrix*q;}`,vertexColors:!0,fragmentShader:`varying vec3 vF,vC,vN,vV,vWP;uniform float uT;${gs}
    void main(){vec2 q=vF.xy;float k=vF.z;
      if(k>6.5){float a=q.x*(k>7.5?smoothstep(22.,45.,distance(cameraPosition,vWP)):1.);gl_FragColor=vec4(vC*a,a);return;}                     // paint: covers instead of adding light (q.x = opacity), so it keeps its colour in daylight; 8 = only from playing distance, not in portraits
      if(k<.5){vec2 a=max(abs(q)-.45,0.)/.55;float s=max(1.-dot(a,a),0.);gl_FragColor=vec4(0.,0.,0.,s*s*vC.r);return;}
      float wetN=mix(.55,1.25,1.-smoothstep(.36,.6,fbm(vWP*vec3(.33,1.,.33)+20.)))*(.75+.5*vn(vWP*5.));
      if(k<1.5){float r=max(1.-dot(q,q),0.);gl_FragColor=vec4(vC*r*r*r*wetN,0.);return;}
      if(k<2.5){float e=abs(dot(normalize(vN),normalize(vV)));gl_FragColor=vec4(vC*e*e*pow(max(1.-q.y,0.),1.6)*smoothstep(0.,.05,q.y),0.);return;}
      if(k<3.5){float w=mix(.16,1.,q.y),r=q.x/w;float f=max(1.-r*r,0.);gl_FragColor=vec4(vC*f*f*smoothstep(0.,.14,q.y)*pow(max(1.-q.y,0.),1.5)*wetN,0.);return;}
      if(k<4.5){float r=length(q);if(r>1.)discard;float a=atan(q.y,q.x);float s=.5+.5*sin(a*5.+uT*21.);gl_FragColor=vec4(vC*(.5+.5*s)*smoothstep(.12,.7,r),(.10+.16*s)*smoothstep(.1,.3,r));return;}
      if(k<5.5){float r=length(q);if(r>1.)discard;gl_FragColor=vec4(vC*(pow(1.-r,3.)+.9*exp(-r*r*60.)),0.);return;}
      gl_FragColor=vec4(vC*wetN,0.);}`});function ou(i){let t=new ti,e={},n=i.bones.map(l=>{let c=new So;return c.name=l.name,c.position.copy(l.at),l.parent>=0&&c.position.sub(i.bones[l.parent].at),e[l.name]=c,c});i.bones.forEach((l,c)=>(l.parent>=0?n[l.parent]:t).add(n[c]));for(let[l,c]of Object.entries(i.rest))e[l].rotation.set(...c,"YXZ");let r=new Eo(i.par?[...n,null]:n,i.par?[...i.inv,new ae]:i.inv),s=new ae,o=(l,c)=>{let h=new Ds(l,c);return h.bind(r,s),h.boundingSphere=l.boundingSphere.clone(),h.boundingSphere.radius*=1.35,t.add(h),h};if(i.par){let l=t.userData.par=new Float32Array([0,0,1,0]);r.update=function(){Eo.prototype.update.call(this),this.boneMatrices.set(l,i.par*16)}}let a=o(i.g,Tg[i.mat]);if(a.castShadow=a.receiveShadow=!0,i.fg){let l=o(i.fg,su);l.layers.set(1),l.renderOrder=2,t.userData.fx=l}return n.forEach(l=>{l.userData.p0=l.position.clone(),l.userData.r0=l.rotation.clone()}),Object.assign(t.userData,{parts:e,body:a,at:i.at,tris:i.tris,fxTris:i.fxTris}),t}var Ml=[-1,1],au=Math.PI;function yd(i,{team:t}){let e=new cn;e.shadow(0,0,3.1,4.3,.8),e.throwLight(i.lamp,i.lampThrow,-1.55,3.3,2.6,9),e.throwLight(i.lamp,i.lampThrow,1.55,3.3,2.6,9),e.pool(i.tail,i.tailPool,0,-4.1,2.6,1.3);for(let o of Ml){e.side("rubber",mt.rubber,[[-3.15,.5],[-2.8,.08],[2.45,.08],[3.25,.62],[3.3,.95],[2.95,1.2],[-3.05,1.2],[-3.3,.9]],Math.min(o*1.3,o*2.06),Math.max(o*1.3,o*2.06),.05);for(let a of[2.7,-2.68]){e.bone("link"+(a>0?"F":"R")+(o<0?"L":"R"),"root",o*1.68,.7,a);for(let l=0;l<7;l++)e.push(o*1.68,.7,a,0,l/7*au*2).cbox("dark",i.steel,0,.53,0,.8,.13,.2,0).pop()}e.on("root")}e.bone("hull","root",0,.55,0);for(let o of Ml)[[-2.42,1.5],[-.86,1.5],[.7,1.5],[2.22,1.42]].forEach(([a,l],c)=>{let h=o<0&&c===2;e.push(o*2.2,h?.5:.42,a,0,h?.05:0,o*(h?.2:.07)).plan("paint",c%2?i.hullDark:i.hull,Cn(-.05,.05,-l/2,l/2),[[0,0],[.8*i.skirt,0],[.86*i.skirt,.02]]).pop()}),e.plan("paint",i.hullDark,[[o*1.25,-2.95],[o*2.2,-2.95],[o*2.2,2.4],[o*1.98,2.86],[o*1.25,2.86]],[[1.18,0],[1.27,0],[1.3,.04]]),e.cbox("dark",i.metal,o*1.68,1.28,2.62,.46,.3,.4,.06),e.cbox("glow",i.lamp,o*1.68,1.36,2.83,.3,.15,.04,0),e.halo(i.lamp,i.lampHalo,o*1.68,1.43,2.94,.5,.003),e.cbox("glow",i.tail,o*1.85,1.3,-2.94,.26,.1,.05,0),e.cbox("paint",i.hullDark,o*1.8,1.28,-2.1,.62,.3,1.35,.05);e.side("paint",[i.deep,i.hull,i.deep],[[-3.05,.45],[2.5,.45],[3.42,.98],[3.3,1.16],[1.75,1.62],[-2.7,1.62],[-3.25,1.35]],-1.32,1.32,.1),e.cbox("paint",i.hull,1.86,1.28,.55,.5,.22,1.5,.04);for(let o=-2;o<=2;o++)e.push(o*.37,1.42,2.42,0,.285).cbox("dark",i.metal,0,0,0,.3,.12,.42,.03).pop();for(let o of Ml)e.push(o*.92,1.06,3.38,0,1.2).cbox("dark",i.steel,0,-.05,0,.14,.16,.22,0).pop();e.push(-.72,1.62,1.28).lathe("paint",[i.deep,i.hullDark],[[.34,0],[.34,.08],[0,.1]],9).pop(),e.cbox("dark",mt.pitch,.62,1.6,1.25,.95,.03,.62,0);for(let o=0;o<4;o++)e.push(.62,1.63,1.02+o*.155,0,-.5).cbox("dark",i.steel,0,0,0,.9,.02,.09,0).pop();e.tube("dark",i.metal,[-1.5,1.34,2.5],[-1.62,1.34,-1.4],.045,.045,4),e.cbox("dark",mt.pitch,0,1.45,-3.02,1.9,.16,.3,0);let n=-.85;e.bone("turret","hull",0,1.62,n),e.push(0,1.62-1.62*i.turret,n,0,0,0,i.turret),e.push(0,1.58,0).lathe("dark",mt.pitch,[[1.35,0],[1.35,.16]],14).pop();let r=[[-.72,1.72],[-1.52,.62],[-1.6,-1.15],[-1.12,-1.85],[1.12,-1.85],[1.6,-1.15],[1.52,.62],[.72,1.72]];e.plan("paint",[i.hullDark,i.hull,i.hull],r,[[1.7,.3],[1.98,0],[2.38,.22],[2.44,.3]],{cap:i.hull});let s=[[-.98,.82],[-1.2,.4],[-1.22,-1],[-.82,-1.5],[.82,-1.5],[1.22,-1],[1.2,.4],[.98,.82]].map(Vs(i.teamArea,0,-.34));e.plan("paint",t,s,[[2.43,0],[2.49,.03]]),e.plan("paint",i.hullDark,[[-.8,.72],[.8,.72],[.5,1.3],[-.5,1.3]],[[2.42,0],[2.56,.05]]),e.push(-.5,2.44,-1).lathe("dark",[i.metal,i.hullDark,i.deep],[[.36,0],[.34,.18],[.25,.24],[0,.24]],9).pop(),e.cbox("paint",i.hullDark,0,2.46,-.12,2.1,.05,.1,0),e.cbox("dark",i.metal,1.16,2.2,.42,.36,.42,.5,.05),e.push(1.16,2.6,.5,0,au/2+.1).lathe("dark",[i.metal,i.steel],[[.13,-.2],[.17,.1],[.14,.13]],7).pop(),e.push(1.16,2.6,.5,0,au/2+.1).lathe("glow",i.lamp,[[.14,.11],[0,.12]],7).pop();for(let o of Ml)e.push(o*1.55,2,.35,-o*.55,0,0).cbox("dark",i.metal,0,0,0,.2,.26,.5,.04).pop();e.cbox("dark",i.deep,0,1.92,-2.12,2,.34,.5,.04),e.tube("cloth",i.cloth,[-.92,2.36,-2.1],[.5,2.36,-2.1],.2,.2,7),e.cbox("cloth",i.hullDark,.8,2.24,-2.12,.4,.26,.42,.06),e.tube("dark",i.metal,[-1.2,2.35,-1.55],[-1.36,4.3,-2.1],.022,.01,3),e.bone("gun","turret",0,2.04,1.1),e.cbox("dark",i.metal,0,1.76,1.55,1.66,.56,.62,.1);for(let o of Ml)e.bone(o<0?"barrelL":"barrelR","gun",o*.45,2.05,1.7),e.push(o*.45,2.05,1.75,0,au/2).lathe("metal",[i.hull,i.hull,i.steel,i.steel,i.steel,i.metal,i.steel,mt.pitch],[[.25,0],[.23,1.45],[.15,1.5],[.13,4.1],[.23,4.14],[.23,4.75],[.17,4.8],[0,4.7]].map(([a,l])=>[a*i.gunThick,l*i.gunLength]),7).pop();return e.pop(),e.occlude(.2).done("hard",{at:{muzzle:[0,0,4.9*i.gunLength*i.turret]}})}var Fr=[-1,1],lu=Math.PI;function _d(i,{team:t}){let e=new cn;e.shadow(0,0,1.9,5,.8),e.throwLight(i.lamp,i.lampThrow,-.8,4.2,2.1,9),e.throwLight(i.lamp,i.lampThrow,.8,4.2,2.1,9),e.pool(i.warn,i.warnPool,0,-4.6,2.6,1.7),e.bone("hull","root",0,.75,0),e.cbox("dark",i.metal,0,.8,-.2,.95,.3,8,.04),e.side("paint",[i.deep,i.hull,i.deep],[[2.25,.82],[4.2,.82],[4.4,1.2],[4.32,1.72],[3.62,2.5],[2.5,2.58],[2.25,2.4]],-1.16,1.16,.1),e.loft("glass",mt.glassDark,[[[-.98,1.8,4.28],[.98,1.8,4.28],[.86,2.43,3.71],[-.86,2.43,3.71]],[[-.98,1.84,4.32],[.98,1.84,4.32],[.86,2.47,3.75],[-.86,2.47,3.75]]]);for(let l of Fr)e.plan("glass",mt.glassDark,[[l*1.1,2.75],[l*1.18,2.75],[l*1.18,3.65],[l*1.1,3.65]],[[1.75,0],[2.3,0]]),e.cbox("dark",i.metal,l*1.34,1.85,3.75,.16,.42,.1,0),e.cbox("glow",i.lamp,l*.82,1.08,4.4,.26,.16,.08,0),e.halo(i.lamp,i.lampHalo,l*.82,1.16,4.52,.5,.003),e.cbox("dark",i.metal,l*1,.62,4.3,.42,.28,.42,.05);e.cbox("dark",i.metal,0,.7,4.42,2.2,.3,.2,.05),e.plan("paint",t,Cn(-.8,.8,2.62,3.42,.1).map(Vs(i.teamArea,0,3.02)),[[2.52,0],[2.6,.03]]),e.cbox("dark",i.deep,0,2.5,2.44,1.5,.14,.16,.03),e.cbox("dark",i.deep,0,1.08,.55,1.9,.14,3.1,.03),e.push(-.32,1.22,.95).lathe("rubber",[mt.rubber,mt.rubber,i.steel],[[.6,0],[.6,.24],[.4,.33],[0,.24]],11).pop();for(let l of Fr)e.tube("dark",i.metal,[l*.98,1.1,1.95],[l*.98,2.75,1.9],.1,.09,6,!0,mt.pitch);e.push(-1,.72,.15,0,lu/2).lathe("metal",[i.hullDark,i.metal],[[.32,0],[.32,1.7],[0,1.72]],9).pop(),e.push(-1,.72,.15,0,lu/2).lathe("metal",i.metal,[[0,0],[.32,0]],9).pop(),e.cbox("paint",i.hullDark,1,.72,1,.52,.62,1.6,.05),e.cbox("cloth",i.cloth,.72,1.22,-.3,.55,.34,.8,.07),e.cbox("paint",i.hull,.78,1.22,1.25,.55,.3,.6,.05);for(let l of Fr)e.plan("paint",i.hullDark,[[l*.72,-3.75],[l*1.36,-3.55],[l*1.36,-.85],[l*.72,-.65]],[[1.3,0],[1.38,0],[1.42,.04]]),e.cbox("glow",i.tail,l*1.08,1.12,-4.12,.2,.1,.05,0),e.push(l*1.05,.3,-4,0,0,l*.12).cbox("dark",i.steel,0,0,0,.16,1,.18,0).pop(),e.cbox("dark",i.metal,l*1.12,.2,-4,.4,.1,.4,.03);e.push(0,1.05,-2.3).lathe("dark",[mt.pitch,i.metal],[[.95,0],[.95,.22],[.7,.3]],12).pop(),[3.05,-1.45,-2.95].forEach((l,c)=>Fr.forEach(h=>{e.bone("wheel"+c+(h<0?"L":"R"),"root",h*1,.63,l);let u=h*(c?.82:.95);e.push(u,.63,l,0,0,-h*lu/2).lathe("rubber",[mt.rubber,mt.rubber,i.metal],[[.63,0],[.63,.34],[.46,.42],[0,.34]],10).cbox("dark",i.steel,0,.34,0,.16,.07,.8,0).pop()})),e.bone("launcher","hull",0,1.35,-2.3),e.cbox("dark",i.deep,0,1.32,-2.75,1.5,.5,1.5,.08);for(let l of Fr)e.side("dark",i.metal,[[-3.75,1.4],[-2.2,1.4],[-2.9,2.3],[-3.6,2.3]],Math.min(l*.8,l*.98),Math.max(l*.8,l*.98));for(let l of Fr)e.tube("metal",i.steel,[l*.55,1.75,-2.25],[l*.55,3,-1.35],.09,.07,5);e.bone("box","launcher",0,1.8,-3.3),e.push(0,1.8-1.8*i.box,-3.3+3.3*i.box,0,0,0,i.box);let n=-4.05,r=-.35,s=1.32,o=1.55;e.side("paint",i.hullDark,[[n,o],[r-.1,o],[r-.1,o+1.42],[n,o+1.42]],-s,s,.07);for(let l of Fr)e.cbox("paint",i.hull,l*(s+.02),o+.5,-2.6,.1,.4,2.2,.03);e.plan("paint",t,Cn(-1.08,1.08,-3.75,-1.95,.16).map(Vs(i.teamArea,0,-2.85)),[[o+1.39,0],[o+1.45,.03]]);for(let l of Fr)e.cbox("dark",i.metal,l*.98,o+1.4,-1.2,.12,.09,1.1,.02);e.cbox("dark",mt.pitch,0,o+.1,r-.16,2.42,1.22,.1,0),e.cbox("dark",i.metal,0,o-.06,r-.62,2.78,1.56,.2,.05);let a=[];[5,4,5].forEach((l,c)=>{for(let h=0;h<l;h++)a.push([(h-(l-1)/2)*.49,o+.29+c*.42])});for(let[l,c]of a)e.push(l,c,r-.1,0,lu/2).lathe("dark",[i.steel,mt.pitch],[[.235*i.tube,.1],[.175*i.tube,.13],[0,-.02]],6,{off:.5}).pop();e.cbox("dark",mt.pitch,0,o+.12,n-.06,2.2,1.15,.1,0);for(let l of Fr)e.cbox("dark",i.metal,l*1.05,o+1.4,n+.16,.26,.07,.26,0),e.push(l*1.05,o+1.46,n+.16).lathe("glow",i.warn,[[.1,0],[.09,.13],[0,.17]],6).pop(),e.halo(i.warn,i.warnHalo,l*1.05,o+1.55,n+.16,.45,.003);return e.pop(),e.occlude(.2).done("hard",{rest:{box:[-.5,0,0]},at:{muzzle:[0,.45*i.box,3.1*i.box],breech:[0,.45*i.box,-1.1*i.box]}})}var cu={id:"unit.drone",note:"\u706F\u82AF\u5C0F\u961F\u7684\u65E0\u4EBA\u673A\uFF1A\u6D45\u8272\u5341\u5B57\u673A\u8EAB\u3001\u56DB\u4E2A\u5706\u5F62\u6868\u5F71\u3001\u80CC\u4E0A\u4E00\u6761\u961F\u4F0D\u8272\u3001\u673A\u8179\u4E00\u76CF\u6696\u767D\u706F\u3002\u5B83\u548C\u5C0F\u961F\u662F\u540C\u4E00\u4E2A\u6A21\u578B\uFF0C\u4E0D\u591A\u5360\u4E00\u6B21\u7ED8\u5236\uFF1B\u6539\u5B8C\u8981\u8FDE unit.wick \u4E00\u8D77\u91CD\u65B0\u70D8\u7119\u3002",params:{hull:{name:"\u673A\u8EAB",color:"gunPale"},arm:{name:"\u673A\u81C2",color:"gunGrey"},dark:{name:"\u7535\u673A\u3001\u955C\u5934\u3001\u67AA",color:"gunmetal"},blur:{name:"\u6868\u5F71",color:"rotorBlur"},lamp:{name:"\u673A\u8179\u706F",color:"droneLamp"},span:{name:"\u673A\u8EAB\u5BF9\u89D2\u5BBD\uFF08\u7C73\uFF09",v:1.9,min:1.2,max:3,step:.05},body:{name:"\u673A\u8EAB\u5927\u5C0F",v:1.15,min:.7,max:1.8,step:.05},rotor:{name:"\u6868\u5F71\u534A\u5F84\uFF08\u7C73\uFF09",v:.5,min:.3,max:.9,step:.01},blurK:{name:"\u6868\u5F71\u6D53\u6DE1",v:.32,min:0,max:1,step:.01},lampHalo:{name:"\u706F\u7684\u5149\u6655\u4EAE\u5EA6",v:.7,min:0,max:2,step:.05},lampSize:{name:"\u706F\u7684\u5149\u6655\u5927\u5C0F\uFF08\u7C73\uFF09",v:.34,min:.1,max:1,step:.01}}};function bd(i,t,e,n,r,s,o){let a=t.span/2,l=a*.72,c=t.body;i.push(n,r,s),i.plan("paint",[t.hull,t.hull],[[-.2,.42],[.2,.42],[.27,.1],[.2,-.46],[-.2,-.46],[-.27,.1]].map(([h,u])=>[h*c,u*c]),o?[[-.1*c,0],[.14*c,.05]]:[[-.12*c,.04],[.04*c,0],[.16*c,.07]]),i.cbox("paint",e,0,.15*c,-.1*c,.16*c,.04,.5*c,0);for(let[h,u]of[[-1,1],[1,1],[-1,-1],[1,-1]])i.tube("metal",t.arm,[h*.16*c,.05,u*.2*c],[h*l,.08,u*l],.055,.04,3),o||i.push(h*l,.02,u*l).lathe("dark",[t.dark,t.dark],[[.09,0],[.08,.16],[0,.18]],4).pop(),i.decal(4,t.blur,t.blurK,h*l,.2,u*l,t.rotor,t.rotor);return i.cbox("dark",t.dark,0,-.26*c,.2*c,.2*c,.16*c,.22*c,0),o||i.tube("metal",t.dark,[.1,-.16*c,.2*c],[.1,-.16*c,.82*c],.035,.03,3),i.cbox("glowS",t.lamp,0,-.2*c,.33*c,.15,.11,.06,0),i.halo(t.lamp,t.lampHalo,0,-.14*c,.4*c,t.lampSize,.0016),i.pop()}var Md=iu(cu);function wd(i,{team:t,lite:e}){let n=new cn;return n.bone("drone","root",0,0,0),bd(n,i,t,0,0,0,e),n.occlude(.13,.6).done("hard",{at:{}})}var h3=[-1,1],wl=Math.PI,hu=[[.5,2.5,0],[-2.75,-.1,1],[2.8,-.45,1],[-.65,-2.8,0]];var Sd=[2.2,4.1,-1.3];function u3(i,t,e,n,r,s){let o=new Pt(t),a=(c,h)=>[Math.cos(h/s*2*wl)*c,.07,Math.sin(h/s*2*wl)*c],l=[[e,0],[e,0],[e,0]];for(let c=0;c<s;c++)i.fxTri([a(n,c),a(r,c+1),a(r,c)],l,7,o),i.fxTri([a(n,c),a(n,c+1),a(r,c+1)],l,7,o)}function Ag(i,t,e,n,r,s,o){let a=(c,h)=>new q(...e).addScaledVector(n,c).addScaledVector(r,h),l=(c,h,u,f)=>[[a(c,u),a(h,u),a(h,f),t],[a(c,u),a(h,f),a(c,f),t]];i.emit("cloth",[...l(-o,o,-s,s),...l(-s,-o,-o,o),...l(o,s,-o,o)])}function Ed(i,{team:t,lite:e}){let n=new cn,r=[],s=null,o=null,a=null,l=null,c=(...m)=>new q(...m),h=e?3:4,u=(m,x,p,d,g)=>(n.cbox("metal",i.gunBody,m,x-.08,p+.3*d,.14,.17,.78*d,0),g!==null&&!e&&n.cbox("dark",i.metal,m,x-.26,p+.3*d,.08,.2,.12,0),g&&!e&&n.cbox("dark",i.metal,m,x+.09,p+.3*d,.08,.08,.26,0),n.tube("metal",i.barrel,[m,x+.02,p+.68*d],[m,x+.02,p+1.28*d],.058,.05,3),[m,x+.02-1.36,p+1.3*d-.05]);hu.forEach(([m,x],p)=>{let d=p===0,g=p===1,y=p===2,b=p===3,v="m"+p,E=d?i.gunnerWide:g?i.rocketSlim:1,w=i.helmet,_=i.gun,M=R=>R*E;n.push(m,0,x,0,0,0,i.size),n.bone(v,"root",0,0,0),n.shadow(0,0,.95,.95,.7),n.pool(i.lantern,i.lanternPool,0,-.25,1.6,1.6),u3(n,t,i.ring,.74,.86,e?8:12),n.bone(v+"body",v,0,0,0);for(let R of h3){let A=R<0?"L":"R",z=M(.15);n.bone(v+"thigh"+A,v+"body",R*.13,.9,0),n.loft("cloth",i.deep,[Cn(R*z-.12,R*z+.12,-.13,.13),Cn(R*z-.09,R*z+.09,-.1,.11)].map((I,D)=>I.map(([B,O])=>[B,D?.44:.98,O])),{cap:!1}),n.bone(v+"shin"+A,v+"thigh"+A,R*.14,.48,0),n.loft("cloth",i.deep,[Cn(R*z-.1,R*z+.1,-.1,.1),Cn(R*z-.075,R*z+.075,-.08,.08)].map((I,D)=>I.map(([B,O])=>[B,D?.1:.5,O])),{cap:!1}),e||n.cbox("rubber",mt.pitch,R*z,0,.05,.18,.15,.37,0)}n.bone(v+"torso",v+"body",0,.92,0),n.loft("cloth",i.jacket,[Cn(-M(.23),M(.23),-.16,.17),Cn(-M(.27),M(.27),-.17,.18)].map((R,A)=>R.map(([z,I])=>[z,A?1.26:.84,I])),{cap:!1}),n.plan("cloth",[i.jacket,t],Cn(-M(.49),M(.49),-.36,.3,.13),[[1.12,-.03],[1.46-.2*i.teamBand,.02],[1.54,.15]],{cap:i.jacket});let C=b?i.medicDark:i.helmetCol;if(n.push(0,0,.04).lathe("paint",[mt.humanSkin,mt.pitch,C,C],[[.12,1.48],[.17*w,1.62],[.29*w,1.66],[.23*w,1.66+.17*w],[0,1.66+.28*w]],e?5:6).pop(),b&&Ag(n,i.cross,[0,1.7+.28*w,.04],c(1,0,0),c(0,0,-1),.26*w,.085*w),d)n.push(0,1.17,-.3,0,-wl/2).lathe("metal",[i.drum,i.drum,i.drumLid],[[.36*i.drumSize,0],[.4*i.drumSize,.1],[.36*i.drumSize,.26],[0,.28]],6,{flat:!0}).pop(),n.bone("belt",v+"torso",M(.34),1.08,-.36),n.tube("metal",i.brass,[M(.34),1.08,-.36],[M(.52),.98,.06],.065,.06,3),n.tube("metal",i.brass,[M(.52),.98,.06],[.32,1.14,.5],.06,.055,3),n.on(v+"torso");else if(y){n.cbox("paint",i.pack,0,1,-.38,.5,.5,.24,e?0:.05),n.tube("metal",i.steel,[-.18,1.45,-.4],[-.24,2.2,-.46],.026,.02,3),e||n.tube("metal",i.steel,[-.24,2.2,-.46],[-.42,1.5+i.aerial,-.8],.02,.014,3);let R=[[-.33,1.5+.66*i.aerial,-.63],[-.42,1.5+i.aerial,-.8],[-.5,1.5+.8*i.aerial,-1.5]].map(A=>c(...A));n.emit("cloth",[[R[0],R[1],R[2],t],[R[0],R[2],R[1],t]])}else if(b){let R=i.medicPack,A=.33*R,z=1.42-.74*R,I=1.5,D=-.2,B=D-.38*R;n.loft("cloth",i.medicDark,[[[-A,z,D],[A,z,D],[A,z,B-.06],[-A,z,B-.06]],[[-A,I,D],[A,I,D],[A,I,B+.08],[-A,I,B+.08]]],{cap:i.cross});let O=c(0,I-z,.14).normalize();Ag(n,i.cross,[0,(z+I)/2,B+.01-.015],c(-1,0,0),O,A*.92,A*.3)}else n.cbox("cloth",i.pack,0,.92,-.32,.34,.5,.18,0);{let R=d?-M(.34):.24,A=d?-.34:-.5,z=d?1.6:1.34;b||(n.cbox("glowS",i.lantern,R,z,A,.12,.16,.12,0),e||n.cbox("dark",mt.pitch,R,z+.16,A,.16,.05,.16,0),n.halo(i.lantern,i.lanternHalo,R,z+.08,A,i.lanternSize,.0024))}n.bone(v+"arms",v+"torso",0,1.36,.05);let P=(R,A,z)=>{n.tube("cloth",i.jacket,[R*M(.34),1.4,.02],A,.105,.085,h),n.tube("cloth",i.jacket,A,z,.085,.06,h)};if(d){P(-1,[-M(.44),1.14,.22],[-.02,1.2,.74]),P(1,[M(.46),1.08,.1],[.18,1.12,.34]),n.bone("rifle",v+"torso",.1,1.22,.3+.3),r[p]=u(.1,1.22,.3,_*.92,null);let R=.14,A=1.12,z=_,I=.42;n.bone("gat",v+"torso",R,A,I+.12),n.cbox("paint",i.gunBody,R,A-.17*z,I+.12,.3*z,.34*z,.62,e?0:.05),e||n.cbox("dark",i.metal,R,A+.17*z,I+.02,.08,.1,.34,0);let D=1.12*z,B=I+.43,O=.105*z;n.bone("barrels","gat",R,A,B);let st=e?3:6;for(let F=0;F<st;F++){let G=F/st*wl*2,it=Math.cos(G)*O,lt=Math.sin(G)*O,K=e?1.6:1;n.tube("metal",F%2?i.barrel:i.metal,[R+it,A+lt,B],[R+it,A+lt,B+D],.05*z*K,.048*z*K,3,!e,mt.pitch)}for(let F of e?[.93]:[.34,.93])n.tube("metal",i.steel,[R,A,B+D*F],[R,A,B+D*F+.07],O*1.5,O*1.5,e?5:6,F>.5,i.steel);o=[R,A-1.36,B+D],s=[R-.2*z,A-1.4,I+.1],n.bone("stand",v,R,0,1);let L=[R,.78,1];for(let[F,G]of[[-.5,.42],[.5,.42],[0,-.55]])n.tube("metal",i.metal,L,[R+F,0,1+G],.045,.03,3);e||n.cbox("dark",i.metal,R,.72,1,.16,.14,.2,0)}else if(g){P(1,[M(.46),1.1,.14],[.16,1.18,.36]),P(-1,[-M(.42),1.1,.2],[-.02,1.2,.3+.36*_]),n.bone("rifle1",v+"torso",.1,1.22,.3+.3),r[p]=u(.1,1.22,.3,_,null);let I=.34,D=1.62,B=-.95*i.tube,O=.82*i.tube,st=i.bore,L=e?5:6;n.bone("tube",v+"torso",I,D,.1),n.tube("paint",i.tubeCol,[I,D,B],[I,D,O],st,st,L),n.tube("dark",i.metal,[I,D,B],[I,D,B-.26],st,st*1.75,L,!0,mt.pitch),e||(n.tube("paint",i.brass,[I,D,O*.28],[I,D,O*.28+.16],st*1.16,st*1.16,L),n.cbox("dark",i.metal,I-.14,D+.08,.3,.07,.2,.16,0)),n.cbox("dark",i.metal,.2,1.16,.34,.09,D-1.18,.11,0),e||n.cbox("dark",i.metal,.14,1.18,.76,.09,D-1.2,.1,0),n.bone("round","tube",I,D,O),n.push(I,D,O,0,wl/2).lathe("metal",[i.brass,i.brass,i.metal],[[st*.8,-.02],[st*1.75,.2],[st*1.5,.34],[0,.74]],L).pop(),a=[I,D-1.36,O+.6],l=[I,D-1.36,B-.3]}else{let R=_*(y?.8:.86),A=.1,z=1.22,I=.3;P(1,[M(.42),1.1,.14],[.14,1.16,.36]),y&&n.bone("sign",v+"arms",-.34,1.38,.04),P(-1,[-M(.4),1.1,.2],[-.02,1.2,.3+.36*R]),b?n.bone("rifle3",v+"torso",A,z,I+.3):n.on(v+"arms"),r[p]=u(A,z,I,R,b?null:!1)}{let R=[.1,1.12,.3+.85*_];n.on(v+"arms"),n.halo(Md.lamp,i.torchGlow,...R,.16)}n.pop()});{let m=n.f,x=m.p.length/3,p=[0,1,3,0,3,2],d=new Pt(t);for(let g=0;g<6;g+=3)n.fxTri(p.slice(g,g+3).map(y=>[hu[y][0],.055,hu[y][1]]),[0,1,2].map(()=>[i.field,0]),8,d);p.forEach((g,y)=>{m.i[(x+y)*4]=n.idx("m"+g)})}n.bone("drone","root",...Sd),bd(n,Md,t,...Sd,e);let f=m=>m.map(x=>x*i.size);return n.occlude(.13,.75).done("hard",{at:{size:i.size,muzzle:r.map(f),big:f(o),eject:f(s),tube:f(a),breech:f(l),perch:Sd}})}var Rg=[-1,1],Ws=Math.PI;function Td(i,{team:t}){let e=i.ductOut,n=i.duct,r=new cn;r.bone("ground","root",0,0,0),r.shadow(0,0,4.4,2.6,.5),r.pool(i.beam,i.beamPool,0,2.2,4.4,4.4),r.bone("body","root",0,0,0);let s=(o,a,l,c,h=.32)=>{let u=c-l,f=l+u*.5;return[[-a*.55,l,o],[a*.55,l,o],[a,f-u*h*.5,o],[a,f+u*h*.35,o],[a*.5,c,o],[-a*.5,c,o],[-a,f+u*h*.35,o],[-a,f-u*h*.5,o]]};r.loft("paint",[i.hullDark,i.hull,i.hull,i.hullDark,i.hullDark,i.metal],[s(3.15,.16,-.42,-.12),s(2.7,.42,-.62,.12),s(1.5,.66,-.75,.66),s(-.3,.74,-.7,.78),s(-1.7,.5,-.42,.6),s(-2.5,.2,0,.42),s(-6.4,.09,.22,.4)]),r.loft("glass",mt.glassDark,[[[-.24,.12,2.72],[.24,.12,2.72],[.45,.24,2.3],[.33,.72,1.5],[-.33,.72,1.5],[-.45,.24,2.3]],[[-.18,.22,2.6],[.18,.22,2.6],[.36,.36,2.2],[.25,.84,1.42],[-.25,.84,1.42],[-.36,.36,2.2]]]),r.plan("paint",t,[[-.3,.95],[.3,.95],[.36,-.9],[.12,-1.9],[-.12,-1.9],[-.36,-.9]].map(Vs(i.teamArea,0,-.4)),[[.74,0],[.84,.05]]),r.cbox("dark",mt.pitch,0,.83,.55,.36,.1,.5,.02);for(let o of Rg){let a=o*e;r.loft("paint",i.hullDark,[[-.55,.1,-.25,.1],[.55,.1,.55,.1]].map((l,c)=>{let h=c?o*.95:o*.5;return[[h,.05,.8-c*.25],[h,.38,.6-c*.2],[h,.38,-.75+c*.2],[h,.05,-.9+c*.25]]}),{cap:!1}),r.push(a,0,0),r.bone(o<0?"ductL":"ductR","body",0,0,0),r.lathe("paint",[i.hullDark,i.hull,t,i.deep,mt.pitch],[[n-.14,-.34],[n,.02],[n-.05,.36],[n-.27,.46],[n-.36,.3],[n-.3,-.34]],22);for(let l=0;l<3;l++){let c=l*2*Ws/3+(o>0?.5:-.5)+Ws/2;r.tube("dark",i.metal,[0,-.12,0],[Math.cos(c)*(n-.3),-.12,Math.sin(c)*(n-.3)],.06,.05,4)}r.lathe("dark",[i.metal,i.metal],[[.26,-.3],[.3,.1]],8),r.cbox("glow",o<0?mt.navRed:mt.navWhite,o*(n+.02),.02,0,.1,.14,.24,0),r.halo(o<0?mt.navRed:mt.navWhite,i.navHalo,o*(n+.1),.09,0,.4,.003),r.pop(),r.bone(o<0?"rotorL":"rotorR",o<0?"ductL":"ductR",a,.16,0),r.push(a,.16,0);for(let l=0;l<4;l++){let c=l*Ws/2;r.push(0,0,0,c),r.loft("dark",i.metal,[[[.2,.09,-.1],[.2,.13,-.1],[.2,0,.14],[.2,-.04,.14]],[[n-.4,.05,-.17],[n-.4,.08,-.17],[n-.4,0,.16],[n-.4,-.03,.16]]]),r.pop()}r.lathe("dark",[i.steel,t],[[.3,-.02],[.24,.2],[0,.3]],8),r.decal(4,mt.rotorBlur,.1,0,.1,0,n-.32,n-.32),r.pop(),r.on("body"),r.push(o*.1,.3,-6.05,0,0,-o*.75).loft("paint",i.hull,[[[-.03,0,.45],[.03,0,.45],[.03,0,-.4],[-.03,0,-.4]],[[-.03,1.25,-.25],[.03,1.25,-.25],[.03,1.25,-.75],[-.03,1.25,-.75]]]).pop(),r.cbox("paint",i.hullDark,o*.82,-.52,.1,.62,.12,.7,.03),r.push(o*1.12,-.8,-.85,0,Ws/2).lathe("paint",[i.hullDark,i.hull,i.hull,t,i.metal],[[0,0],[.24,.08],[.36,.3],[.36,1.55],[.36,1.75],[.33,1.8]],10).lathe("dark",mt.pitch,[[.33,1.8],[0,1.77]],10).pop();for(let l=0;l<7;l++){let c=l*Ws/3,h=l?.21:0;r.push(o*1.12+Math.cos(c)*h,-.8+Math.sin(c)*h,.93,0,Ws/2).lathe("metal",i.steel,[[.085,0],[.07,.05]],6).pop()}}r.cbox("dark",mt.pitch,0,-.86,1.15,.4,.16,.4,0),r.push(0,-.84,1.15,0,Ws).lathe("glow",i.beam,[[.17,0],[.15,.08],[0,.1]],8).pop(),r.bone("gun","body",0,-.62,2.1),r.push(0,-.95,2.1).lathe("dark",[mt.pitch,i.metal,i.metal],[[0,0],[.2,.04],[.26,.2],[.2,.36]],8).pop();for(let o of Rg)r.tube("metal",i.steel,[o*.09,-.8,2.2],[o*.09,-.8,3.9],.055,.045,5,!0,mt.pitch);return r.bone("beam","root",0,-.8,1.15),r.shaft(i.beam,i.beamShaft,[0,-.8,1.15],[0,-1.8,1.15],.14,1,18),r.occlude(.2).done("hard",{at:{muzzle:[0,-.18,1.9],podL:[-1.12,-.8,1.1],podR:[1.12,-.8,1.1]}})}var Ad=[-1,1];function Rd(){let i=new cn,t=mt.bruteSkin,e=mt.bruteCloth;i.shadow(0,.15,1.7,1.35,.78),i.bone("hips","root",0,1.02,-.2).bone("spine","hips",0,1.2,-.15).bone("head","spine",0,1.95,.5);for(let r of Ad){let s=r<0?"L":"R",o=r<0?1:1.12;i.bone("arm"+s,"spine",r*.8,1.98,.15).bone("fore"+s,"arm"+s,r*1.12*o,1.2,.38).bone("thigh"+s,"hips",r*.3,1,-.2).bone("shin"+s,"thigh"+s,r*.4,.55,-.02)}let n=[["hips",[-.18,1.02,-.24],[.18,1.02,-.24],.3,.3],["spine",[0,1.2,-.1],[0,1.5,.05],.4,.42,{sq:[1.15,1,1]}],["spine",[-.36,2,-.16],[.36,2.02,-.16],.47,.47],["spine",[0,2.3,-.3],[0,1.75,-.42],.3,.28],["head",[0,1.92,.5],[0,1.88,.8],.26,.21],["head",[0,1.88,.92],[0,1.72,1.04],.2,.15,{k:.07}]];for(let r of Ad){let s=r<0?"L":"R",o=r<0?1:1.12;n.push(["spine",[r*.3,1.74,.3],[r*.5,1.8,.24],.26,.26],["spine",[r*.25,2.28,.14],[r*.7,2.18,.08],.22,.26],["arm"+s,[r*.84,2.05,.1],[r*.86,2.02,.12],.37,.37],["arm"+s,[r*.92,1.75,.22],[r*1.04,1.4,.34],.26,.22],["fore"+s,[r*1.08*o,1.24,.38],[r*1.14*o,.92,.5],.2,.33*o],["fore"+s,[r*1.14*o,.92,.5],[r*1.14*o,.55,.62],.33*o,.25*o],["fore"+s,[r*1.12*o,.38,.72],[r*1.08*o,.34,.82],.28*o,.26*o]);for(let a=0;a<3;a++)n.push(["fore"+s,[r*(.9+a*.2)*o,.32,.98],[r*(.9+a*.2)*o,.16,.92],.13,.12,{k:.05}]);n.push(["thigh"+s,[r*.28,1,-.22],[r*.42,.58,.02],.27,.19],["shin"+s,[r*.42,.52,0],[r*.44,.16,-.16],.18,.13],["shin"+s,[r*.44,.1,-.14],[r*.5,.08,.22],.13,.11])}i.sculpt(n,{cell:.115,tris:540,k:.1,soft:.06,paint:(r,s,o)=>{let a=/hips|thigh|shin/.test(o)&&r.y>.26&&r.y<1.25,l=o.startsWith("fore")&&r.y<.5;return[a?e:l?mt.bruteFist:r.z<-.3&&Math.abs(r.x)<.28?mt.bruteBack:t,a?[.8,0,.04,0]:[.42,0,.09,0]]}}),i.on("head");for(let r of Ad)i.cbox("eye",mt.bruteEye,r*.085,1.915,1.1,.04,.03,.04,0),i.push(r*.07,1.7,1.17).lathe("bone",mt.bruteTooth,[[.03,0],[0,.1]],4).pop();return i.cbox("hide",mt.maw,0,1.68,1.1,.24,.07,.1,0),i.done("brute")}var Cg=[-1,1],f3=(i,t,e)=>i+(t-i)*Math.max(0,e);function Cd(){let i=new cn,t=mt.spitSkin,e=[[.03,1.4,.2,.3],[-.13,1.18,.24,.27],[.16,1.1,.2,.22],[-.02,1,.3,.17],[0,2.02,.27,.2],[.06,1.9,.3,.17],[-.17,1.86,-.2,.17],[.16,1.64,-.24,.14]];i.shadow(0,0,.95,.85,.6),i.pool(mt.acid,.07,0,.4,2.3,2.3),i.bone("hips","root",0,1.04,0).bone("spine","hips",0,1.1,-.05).bone("head","spine",0,1.95,-.02);let n=[["hips",[-.1,1.02,-.05],[.1,1.02,-.05],.13,.13],["spine",[0,1.1,-.08],[0,1.85,-.12],.13,.15],["spine",[-.3,1.84,-.08],[.3,1.84,-.08],.1,.1],["head",[0,1.95,-.05],[0,2.3,.06],.09,.1,{k:.06}],["head",[0,2.36,.06],[0,2.4,.26],.13,.09,{k:.05}],["head",[0,2.26,.12],[0,2.24,.3],.07,.055,{k:.03}]];e.forEach(([s,o,a,l],c)=>n.push([c===4||c===5?"head":"spine",[s,o,a],[s,o-l*.25,a],l,l*1.05,{k:.07}])),i.sculpt(n,{cell:.075,tris:350,k:.09,soft:.06,paint:(s,o)=>{let a=0;for(let[l,c,h,u]of e){let f=Math.hypot(s.x-l,s.y-c+u*.12,s.z-h)/u;a=Math.max(a,1-Math.abs(f-1)*3.2)}return a=Math.max(0,a)*f3(.95,.5,o.y),[a>.35?mt.spitSac:t,[a>.35?.2:.48,0,.06,Math.min(.72,a)]]}});let r=(s,o,a,l,c)=>{i.on(s),i.tube("hide",t,o,a,l,c,5)};for(let s of Cg){let o=s<0?"L":"R";i.bone("arm"+o,"spine",s*.34,1.84,-.08),i.bone("fore"+o,"arm"+o,s*.56,1.34,0),r("arm"+o,[s*.32,1.86,-.08],[s*.57,1.32,0],.085,.055),r("fore"+o,[s*.56,1.38,-.02],[s*.64,.78,.3],.062,.042),i.tube("hide",mt.spitClaw,[s*.64,.82,.28],[s*.66,.5,.46],.07,.01,4),i.bone("thigh"+o,"hips",s*.12,1.04,-.04),i.bone("shin"+o,"thigh"+o,s*.22,.56,.12),r("thigh"+o,[s*.11,1.06,-.05],[s*.22,.52,.13],.1,.065),r("shin"+o,[s*.22,.58,.12],[s*.22,.06,-.08],.068,.045),i.cbox("hide",mt.spitClaw,s*.2,0,.04,.12,.08,.3,0)}i.on("head");for(let s of Cg)i.cbox("eye",mt.spitEye,s*.06,2.42,.33,.035,.03,.03,0);return i.on("spine"),i.halo(mt.acid,.13,0,1.5,.3,1,.006),i.done("spitter",{at:{muzzle:[0,.5,.3]}})}var qs=[-1,1],Pd=Math.PI;function Id(i){let t=new cn,e=nn(11),n=new Pt(i.hide),r=new Pt(i.hideTop),s=new Pt(i.fire).lerp(new Pt(i.fireCore),.45);t.push(0,0,0,0,0,0,i.size),t.shadow(0,-2.5,9.5,13,.9),t.bone("floor","root",0,0,8.5),t.pool(i.fire,i.firePool,0,8.5,10.5,9.5),t.pool(i.fireCore,i.firePool*.55,0,8.6,6,5,.075),t.bone("hips","root",0,7,-8).bone("spine","hips",0,8.2,-5.5).bone("chest","spine",0,9.2,-1.5).bone("head","chest",0,12.5,3.2).bone("jaw","head",0,11.3,4.1);for(let p of qs){let d=p<0?"L":"R";t.bone("arm"+d,"chest",p*5,11.2,1.6).bone("fore"+d,"arm"+d,p*6.6,6.2,1.6).bone("hand"+d,"fore"+d,p*5.7,1.5,4.4).bone("thigh"+d,"hips",p*2.7,7,-8.2).bone("shin"+d,"thigh"+d,p*4,4.1,-6.2).bone("foot"+d,"shin"+d,p*3.7,1,-8.8)}let o=[["chest",[0,9.1,-1.2],[0,7.7,4],4.2,3.5,{sq:[1.1,1,1]}],["chest",[-2.4,11.3,-.9],[2.3,11.9,-.8],2.9,2.75],["spine",[0,9.9,-2.6],[0,8.4,-7],3.5,2.7],["hips",[-1.4,7.4,-8.4],[1.4,7.4,-8.4],2.5,2.5],["hips",[0,6.9,-10],[0,5.2,-12.6],2.1,1.1],["hips",[0,5.1,-12.6],[0,1.9,-16.8],1,.3,{k:.4}],["head",[0,12.7,2.8],[0,12.4,4.9],1.6,1.2],["head",[0,12.2,5.2],[0,11.7,7.2],.95,.6,{k:.4}],["head",[-1,13.1,4.6],[-.55,12.9,6],.5,.3,{k:.3}],["head",[1,13.1,4.6],[.55,12.9,6],.5,.3,{k:.3}],["jaw",[0,10.8,4.6],[0,10.4,6.6],.8,.45,{k:.3}]];for(let p of qs){let d=p<0?"L":"R",g=p<0?1.1:1;o.push(["arm"+d,[p*4.6,11.2,.9],[p*5.4,10.4,1.6],2.75*g,2.5*g],["arm"+d,[p*5.6,9.6,1.6],[p*6.5,6.6,1.6],2.05*g,1.35*g],["fore"+d,[p*6.6,6.2,1.6],[p*5.8,2.3,4.1],1.3*g,1.75*g],["hand"+d,[p*5.7,1.35,4.3],[p*5.6,.95,6.6],1.55*g,1*g],["thigh"+d,[p*2.7,7,-8.2],[p*4,4.3,-6.4],2.35,1.6],["shin"+d,[p*4,4.1,-6.2],[p*3.7,1.6,-8.5],1.4,1.1],["foot"+d,[p*3.7,1,-9],[p*3.9,.85,-6.6],1.15,.95])}let a=i.wound,l=[[[0,10.4,6.2],[0,8.6,7.6],.95*a,2.05*a],[[0,8.6,7.6],[0,5.1,7],2.05*a,.8*a]];for(let p of qs)for(let[d,g]of[[-2.4,.1],[-4.3,-.7]])l.push([[p*3.3,11.5+g,d],[p*4.45+p*g*.45,9.9+g,d+.1],.16*a,.42*a],[[p*4.45+p*g*.45,9.9+g,d+.1],[p*4.35+p*g*.45,8.2+g,d+.5],.42*a,.14*a]);let c=new q(0,7.2,9.6),h=new q;t.sculpt(o,{cell:.46,tris:i.tris,k:.9,ck:.35,cut:l,lump:i.lump,lumpF:.78,soft:.5,paint:(p,d,g,y)=>{let b=/chest|spine|head|jaw/.test(g),v=Math.max(0,1-Math.max(0,y)/1.9),E=(d.y>.45?r:n).clone();h.subVectors(c,p);let w=h.length(),_=p.z<.5,M=Math.max(0,d.dot(h)/w)/(1+(w/5)**2)**1.5*1.5*i.fireLit;return[E.lerp(s,Math.min(.34,M*.5)),[.88,0,i.edge+M*.55,b?v>(_?.9:.82)?1:v*(_?.4:.55):0]]}}),t.on("chest");for(let p of qs)for(let d=0;d<5;d++){let g=9.7-d*1.05,y=[1.5,2.5,2.9,2.6,1.9][d],b=[6.6,7,7.1,6.9,6.5][d],v=.3-d*.012,E=[p*y*.72,g-.05,b+1.25],w=[p*(.28+(d*7+(p>0?3:0))%4*.16),g-.5,b+1.55];t.tube("bone",i.rib,[p*y,g+.35,b-.2],E,v*1.2,v,4),t.tube("bone",i.rib,E,w,v,.07,4)}t.on("head");for(let p of qs)for(let d=0;d<3;d++)t.push(p*(.34+d*.16),11.5,7.1-d*.8,0,Pd).lathe("bone",i.tooth,[[.17,0],[0,.75-d*.1]],4).pop();t.on("jaw");for(let p of qs)for(let d=0;d<2;d++)t.push(p*(.3+d*.14),10.75,6.5-d*.8).lathe("bone",i.tooth,[[.15,0],[0,.65]],4).pop();for(let p of qs){let d=p<0?"L":"R";t.on("hand"+d);for(let g of[-.95,0,.95])t.tube("bone",i.tooth,[p*5.6+g,.8,7-Math.abs(g)*.4],[p*5.6+g*1.35,.08,8.5-Math.abs(g)*.5],.36,.05,4)}[["chest",-1.4,13.6,-.9,-.15,.25,3.6,2.6],["chest",1.9,13.5,-.2,.2,-.35,2.8,3],["armL",-5.2,13.6,.9,.1,.5,3,2.6],["armR",5.5,13,1.1,.15,-.55,2.7,2.4],["armL",-7,11.2,1.2,.1,1.1,2.4,2.3],["armR",7,10.6,1.7,.2,-1.15,2.2,2],["spine",-.9,12.6,-3.9,-.35,.2,2.8,2.6],["spine",1.3,11.5,-5.9,-.35,-.3,2.6,2.3],["hips",-.7,9.8,-8.4,-.3,.25,2.7,2.2],["hips",.9,8.7,-10.4,-.6,-.2,2,1.9],["head",0,14.1,3.2,.15,.06,1.8,1.7],["foreL",-7.4,5,2.2,.3,1.35,1.9,1.7],["foreR",7,4.6,2.5,.3,-1.3,1.7,1.6]].forEach(([p,d,g,y,b,v,E,w],_)=>{t.on(p).push(d,g,y,e()*.8-.4,b,v);let M=.25+e()*.3;t.plan("conc",_%3?i.slab:i.slabPale,[[-E/2+M,-w/2],[E/2,-w/2+M*.6],[E/2-M*.7,w/2],[-E/2,w/2-M]],[[-.75,-.1],[.34,0],[.5,.16]]),(_===1||_===6)&&t.cbox("conc",i.lane,.1,.5,0,.34,.05,w*.78,0),t.pop()});let f=[["chest",-.9,13.2,-1.6,-.18,-.42,8,2],["chest",1.1,13.4,-1.2,.22,-.3,8.8,0],["chest",.1,13.4,.4,.02,.06,6.6,1],["chest",2.8,13,.3,.5,-.05,7.2,2],["chest",-2.8,13.2,.2,-.52,.02,7.8,0],["chest",2.4,12.6,-2.6,.42,-.8,7.2,1],["chest",-2.4,12.8,-2.4,-.5,-.72,7.4,1],["armL",-5.4,12.8,.2,-.5,-.3,6.4,2],["armR",5.6,12.4,.4,.48,-.25,6.6,0],["armR",6,11.8,2.2,.5,.5,4.8,1],["armL",-5.6,12.2,2.4,-.5,.55,5,0],["spine",.5,11.9,-4.8,.16,-.85,6.4,0],["spine",-1.4,11.2,-5.6,-.42,-.95,5.8,2],["hips",.9,9.6,-8.4,.3,-1.05,5,1],["hips",-.6,8.6,-10.2,-.2,-1.2,4.2,2]],m=i.lampThick;f.slice(0,i.lamps).forEach(([p,d,g,y,b,v,E,w],_)=>{let M=`lamps${w}${p}`;if(!t.bones.some(F=>F.name===M)){let F=t.bones[t.idx(p)].at;t.bones.push({name:M,parent:t.idx(p),at:F.clone()})}t.on(M);let C=E*i.lampLength,P=Math.hypot(b,1,v),R=[b/P,1/P,v/P],A=(F,G=0)=>R.map((it,lt)=>[d,g,y][lt]+it*F+(lt===1?0:[b,0,v][lt]*G)),z=1.9+e()*.8,I=A(C*.62),D=A(C,.1),B=Math.atan2(v+(e()-.5)*1.6,b+(e()-.5)*1.6),O=Math.abs(D[0])>6.5?(v>.2?1:-1)*(Pd/2-Math.sign(D[0])*.25):B,st=[D[0]+Math.cos(O)*z,D[1]+(_%3?.5:-.9),D[2]+Math.sin(O)*z],L=_%4?i.pole:i.poleRust;t.tube("metal",L,A(-1.6),I,.24*m,.18*m,4),t.tube("metal",L,I,D,.18*m,.15*m,4),t.tube("metal",L,D,st,.14*m,.11*m,4),t.push(...st,-O+Pd/2,_%3?0:.5,0).cbox("metal",i.lampHead,0,-.18,.6,.75,.34,1.8,0).pop()}),t.on("chest");for(let[p,d,g]of[[[-5.6,17,.2],[-3.6,13.8,-1.2],[-.8,18.6,-3.2]],[[1.6,19.4,-2.6],[3,14.8,-2],[6.2,17.2,.2]]]){let y=b=>p.map((v,E)=>v*(1-b)**2+2*d[E]*b*(1-b)+g[E]*b*b);for(let b=0;b<4;b++)t.tube("dark",i.cable,y(b/4),y((b+1)/4),.09,.09,3)}let x=p=>p.map(d=>d*i.size);return t.done("boss",{at:{size:i.size,muzzle:x([0,-1,3.8]),furnace:x([0,-1.6,9.2]),fire:i.fire}})}var uu=[-1,1],Sl=Math.PI,fu=mt.flood;function Dd(i,{w:t,st:e}){let n=new cn,r=nn(71),s=t/2,o=e===2?t*.24:e===1?1.5:0,a=e===1?-t*.1:0,l=(x,p=.5)=>o&&Math.abs(x-a)<o+p-.5,c=[mt.sandA,mt.sandB,mt.sandC],h=(x,p,d,g=0,y=0)=>n.scaled(x,p,d,.92,.95,.56,b=>b.lathe("cloth",r.pick(c),[[.44,0],[.5,.12],[.38,.27],[0,.31]],6),g+r.range(-.1,.1),y),u=(x,p,d,g,y,b=0)=>{n.push(x,b,p,d,g,y).side("conc",mt.jersey,[[-.36,0],[.36,0],[.34,.22],[.15,.42],[.11,1],[-.11,1],[-.15,.42],[-.34,.22]],-1.15,1.15,.03),n.cbox("paint",mt.hazard,0,.62,.13,.5,.16,.05,0),n.cbox("paint",mt.hazardPale,.5,.62,.13,.5,.16,.05,0),n.cbox("paint",mt.hazardPale,-.5,.62,.13,.5,.16,.05,0),n.pop()},f=Math.floor(t/2.55);for(let x=0;x<f;x++){let p=(x-(f-1)/2)*2.55,d=l(p,1.2);if(e===2&&d){x%2&&u(p*1.1,-1.6-r()*1.5,r.range(-1,1),Sl/2*.98,0,.35);continue}if(e===1&&d){u(p+.2,.1,.75,.25,0);continue}u(p,1.25,e?r.range(-.16,.16):r.range(-.03,.03),0,0)}for(let x=0;x<4;x++)for(let p=-s+.6+x%2*.42;p<s-.4;p+=.86){let d=Math.abs(p)>s*.52?4:Math.abs(p)>s*.2?3:2;if(!(x>=d||p>s*.22&&p<s*.22+4.6)){if(l(p,x*.5)){(e===1?r()<.5:r()<.35)&&h(p+r.range(-1,1),0,r.range(-2.6,2.4),r()*3);continue}e===1&&x===d-1&&r()<.45||(h(p,x*.27,.1+r.range(-.05,.05)),x===0&&h(p+.3,0,-.5))}}let m=s*.22+2.35+(e===2?1.6:0);n.push(m,0,e===2?-1.3:-.1,Sl/2+(e?.3:.06)+(e===2?.6:0),e===1?.06:0,e?-.12:0),n.side("paint",[mt.wreckDark,mt.wreck,mt.wreckDark],[[-2.15,.38],[2.1,.38],[2.2,.7],[2.05,.95],[.95,1.06],[-1.75,1.08],[-2.2,.95]],-.92,.92,.08),n.plan("glass",mt.glassDark,Cn(-.8,.8,-1.6,.85),[[1.05,0],[1.42,.2]]),n.plan("paint",mt.wreck,Cn(-.62,.62,-1.42,.5,.1),[[1.4,0],[1.5,.04]]),n.cbox("dark",mt.wreckRust,0,1,1.45,1.3,.06,.9,0);for(let x of uu)for(let p of[-1.35,1.35])n.push(x*.7,.33,p,0,0,-x*Sl/2).lathe("rubber",[mt.rubber,mt.steel],[[.34,0],[.34,.22],[0,.2]],8).pop();for(let x of uu)n.cbox("dark",mt.steel,x*.68,.62,2.12,.34,.16,.08,0),n.cbox("dark",mt.wreckTail,x*.72,.68,-2.14,.3,.14,.08,0);n.pop();for(let x of[-s*.62,-s*.02,s*.6]){if(e===2&&Math.abs(x)<s*.3)continue;let p=e?r.range(-.8,.8):0;n.push(x+p,.62,3.1+p*.4,r.range(0,1.5),e?r.range(-.5,.5):0);for(let[d,g]of[[[-.7,-.6,-.4],[.7,.6,.4]],[[.7,-.6,-.4],[-.7,.6,.4]],[[0,-.5,.8],[0,.6,-.8]]])n.tube("metal",mt.crossRust,d,g,.09,.09,4,!0);n.pop()}for(let x=-s+.4;x<s-.5;x+=.28*.5){if(l(x,.9))continue;let p=E=>{let w=E/.75*Sl*2,_=e?.15*Math.sin(E*2):0;return[E+.1*Math.sin(w*2),1.34+_+Math.cos(w)*.36,1.3+Math.sin(w)*.36]},d=p(x),g=p(x+.14),y=.016,b=d.map((E,w)=>new q(...d)),v=[new q(...d),new q(...g),new q(g[0],g[1]+y,g[2]+y),new q(d[0],d[1]+y,d[2]+y)];n.emit("metal",[[v[0],v[1],v[2],mt.wire],[v[0],v[2],v[3],mt.wire],[v[0],v[2],v[1],mt.wire],[v[0],v[3],v[2],mt.wire]])}if(e<2)for(let[x,p]of[[-s*.36,-1.35],[-s*.36+.75,-1.5]])n.push(x,e?.3:0,p,.4,e&&x<-s*.33?Sl/2:0).lathe("metal",[mt.drumRust,mt.drumRustLight,mt.drumRust,mt.drumLid],[[.3,0],[.3,.42],[.32,.45],[.3,.88],[0,.86]],9).pop();for(let x of uu){let p=e===2||e===1&&x<0,d=e===2?x<0?1.35:.5:e===1&&x<0?.22:0;n.push(x*(s-.1),0,-.55,0,e===2&&x<0?-d:0,e===2&&x<0?0:x*d),n.cbox("conc",mt.mastFoot,0,0,0,.7,.3,.7,.05),n.tube("dark",mt.gunmetal,[0,.3,0],[0,5.5,0],.1,.075,6),n.cbox("dark",mt.gunmetal,0,5.4,0,1.5,.1,.1,0);for(let g of uu)n.push(g*.45,5.45,.06,0,.5).cbox("dark",mt.gunmetal,0,0,0,.66,.46,.24,.05),n.cbox(p?"glass":"glow",p?mt.glassDark:fu,0,.05,.13,.54,.34,.03,0),n.pop();p||(n.halo(fu,.8,0,5.65,.35,1.3,.007),n.shaft(fu,.07,[0,5.6,.3],[-x*t*.16,.2,17],.5,5,16)),n.pop(),p||n.throwLight(fu,.13,x*s*.6,3,s*.75,24)}if(n.shadow(0,.4,s+.6,2.4,e===2?.3:.55),e===2)for(let x=0;x<26;x++){let p=r.range(-s*.8,s*.8);n.push(p,0,r.range(-3,3.2),r()*3,r.range(-.3,.3)).cbox(r()<.6?"conc":"dark",r.pick([mt.debrisA,mt.debrisB,mt.debrisC]),0,0,0,r.range(.15,.55),r.range(.08,.28),r.range(.15,.5),0).pop()}return n.occlude(.25,.7).done()}var d3=[-1,1],p3=Math.PI,m3=mt.relayLit,g3=mt.relayOut;function Ld(){let i=new cn,t=mt.boxGrey,e=mt.boxGreyDark;i.shadow(0,0,1.2,.9,.6),i.cbox("conc",mt.boxPlinth,0,0,0,1.5,.18,.85,.03),i.cbox("paint",[t,e],0,.18,0,1.25,1.4,.58,.05),i.plan("paint",e,Cn(-.7,.7,-.36,.4),[[1.56,0],[1.62,0],[1.7,.12]],{cap:t});for(let n of d3){i.cbox("paint",mt.boxDoor,n*.3,.3,.3,.54,1.16,.03,0);for(let r=0;r<3;r++)i.cbox("dark",mt.pitch,n*.3,1.12+r*.08,.32,.34,.03,.02,0)}i.cbox("metal",mt.steel,.07,.8,.33,.05,.22,.05,0),i.cbox("paint",mt.boxSign,-.3,.62,.32,.2,.2,.012,0),i.push(.95,0,-.05).lathe("dark",[mt.gunmetal,mt.gunmetal,mt.gunmetal],[[.17,0],[.17,.3],[.07,.38],[.055,4.7]],7).pop(),i.tube("dark",mt.gunmetal,[.95,.5,-.05],[.6,.5,-.05],.05,.05,5),i.push(.95,4.7,-.05).lathe("dark",mt.gunmetal,[[.05,0],[.2,.06],[.2,.1]],8).pop(),i.push(.95,5.2,-.05).lathe("dark",[mt.gunmetal,mt.hullDeep],[[.27,0],[.08,.16],[0,.18]],8).pop();for(let n=0;n<4;n++){let r=n*p3/2+.4;i.tube("dark",mt.gunmetal,[.95+Math.cos(r)*.2,4.78,-.05+Math.sin(r)*.2],[.95+Math.cos(r)*.2,5.22,-.05+Math.sin(r)*.2],.015,.015,3)}for(let[n,r]of[["lit",m3],["dark",g3]])i.bone(n,"root",.95,5,-.05),i.push(.95,4.8,-.05).lathe("glow",r,[[.13,0],[.16,.2],[.11,.4],[0,.42]],7).pop(),i.cbox("glow",r,.3,1.36,.325,.12,.05,.02,0),i.halo(r,n==="lit"?.9:.75,.95,5,-.05,1.2,.011),i.pool(r,.17,.7,.2,4,4,.2);return i.occlude(.14).done()}var Pg=Math.PI;function Nd(i,{r:t,y:e}){let n=new cn,r=(a,l)=>[Math.sin(a)*l,e+.03,Math.cos(a)*l],s=a=>new Pt(mt.markAmber).multiplyScalar(a),o=(a,l,c,h,u,f=1)=>{for(let m=0;m<f;m++){let x=a+(l-a)*m/f,p=a+(l-a)*(m+1)/f;n.fxTri([r(x,c),r(p,c),r(p,h)],[[0,0],[0,0],[0,0]],6,u),n.fxTri([r(x,c),r(p,h),r(x,h)],[[0,0],[0,0],[0,0]],6,u)}};for(let a=0;a<30;a++){let l=a/30*Pg*2,c=Pg/30,h=.74;o(l-c,l+c,t,t+.16,s(.55),2);let u=c*h;o(l-u,l-u+.012,t+.5,t+2.6,s(.34)),o(l+u-.012,l+u,t+.5,t+2.6,s(.34)),o(l-u,l+u,t+2.6,t+2.72,s(.34)),n.fxTri([r(l-u*.4,t+1.3),r(l+u*.4,t+1.3),r(l,t+1.95)],[[0,0],[0,0],[0,0]],6,s(.22)),n.push(...r(l,t-.3),l).cbox("dark",mt.gunmetal,0,-.03,0,.34,.1,.2,0).cbox("glowS",mt.markAmber,0,.07,0,.2,.02,.09,0).pop()}return n.done()}var Ig={id:"unit.anvil",note:"\u94C1\u7827\uFF1A\u5C65\u5E26\u70AE\u8F66\uFF0C\u5835\u8DEF\u53E3\u3002\u53C8\u5BBD\u53C8\u65B9\uFF0C\u957F\u70AE\u4F38\u51FA\u8F66\u5934\u3002",params:{hull:{name:"\u8F66\u4F53\u4E3B\u8272",color:"hullOlive"},hullDark:{name:"\u8F66\u4F53\u6697\u9762",color:"hullOliveDark"},deep:{name:"\u8F66\u4F53\u6700\u6697\u5904",color:"hullDeep"},metal:{name:"\u67AA\u70AE\u548C\u652F\u67B6",color:"gunmetal"},steel:{name:"\u88F8\u94A2",color:"steel"},cloth:{name:"\u5E06\u5E03",color:"canvas"},lamp:{name:"\u8F66\u706F",color:"headlight"},tail:{name:"\u5C3E\u706F",color:"tailRed"},turret:{name:"\u70AE\u5854\u5927\u5C0F",v:1,min:.7,max:1.4,step:.01},gunLength:{name:"\u70AE\u7BA1\u957F\u5EA6",v:1,min:.6,max:1.5,step:.01},gunThick:{name:"\u70AE\u7BA1\u7C97\u7EC6",v:1,min:.6,max:1.8,step:.01},skirt:{name:"\u4FA7\u88D9\u677F\u9AD8\u5EA6",v:1,min:.5,max:1.3,step:.01},teamArea:{name:"\u961F\u4F0D\u8272\u9762\u79EF",v:1,min:.4,max:1.6,step:.01},lampHalo:{name:"\u8F66\u706F\u5149\u6655\u4EAE\u5EA6",v:.7,min:0,max:2,step:.01},lampThrow:{name:"\u8F66\u706F\u7167\u5730\u4EAE\u5EA6",v:.34,min:0,max:1,step:.01},tailPool:{name:"\u5C3E\u706F\u7167\u5730\u4EAE\u5EA6",v:.07,min:0,max:.5,step:.01}}};var Dg={id:"unit.rain",note:"\u8FDE\u67B7\uFF1A\u516D\u8F6E\u706B\u7BAD\u8F66\u3002\u7EC6\u957F\u5361\u8F66\uFF0C\u540E\u9762\u4E00\u4E2A\u62AC\u8D77\u4E00\u89D2\u7684\u65B9\u5F62\u53D1\u5C04\u7BB1\u3002",params:{hull:{name:"\u8F66\u4F53\u4E3B\u8272",color:"hullOlive"},hullDark:{name:"\u8F66\u4F53\u6697\u9762",color:"hullOliveDark"},deep:{name:"\u8F66\u4F53\u6700\u6697\u5904",color:"hullDeep"},metal:{name:"\u67AA\u70AE\u548C\u652F\u67B6",color:"gunmetal"},steel:{name:"\u88F8\u94A2",color:"steel"},cloth:{name:"\u5E06\u5E03",color:"canvas"},lamp:{name:"\u8F66\u706F",color:"headlight"},tail:{name:"\u5C3E\u706F",color:"tailRed"},warn:{name:"\u8B66\u793A\u706F",color:"warnAmber"},box:{name:"\u53D1\u5C04\u7BB1\u5927\u5C0F",v:1,min:.7,max:1.4,step:.01},tube:{name:"\u53D1\u5C04\u7BA1\u7C97\u7EC6",v:1,min:.6,max:1.15,step:.01},teamArea:{name:"\u961F\u4F0D\u8272\u9762\u79EF",v:1,min:.4,max:1.4,step:.01},lampHalo:{name:"\u8F66\u706F\u5149\u6655\u4EAE\u5EA6",v:.7,min:0,max:2,step:.01},lampThrow:{name:"\u8F66\u706F\u7167\u5730\u4EAE\u5EA6",v:.32,min:0,max:1,step:.01},warnHalo:{name:"\u8B66\u793A\u706F\u5149\u6655\u4EAE\u5EA6",v:.7,min:0,max:2,step:.01},warnPool:{name:"\u8B66\u793A\u706F\u7167\u5730\u4EAE\u5EA6",v:.13,min:0,max:.6,step:.01}}};var Lg={id:"unit.wick",note:"\u706F\u82AF\uFF1A\u56DB\u4E2A\u4EBA\u3002\u673A\u67AA\u624B\u80CC\u52A0\u7279\u6797\u548C\u5706\u5F39\u9F13\uFF1B\u706B\u7BAD\u624B\u80CC\u4E00\u6839\u6BD4\u4EBA\u8FD8\u957F\u7684\u53D1\u5C04\u7B52\uFF1B\u65E0\u4EBA\u673A\u64CD\u4F5C\u5458\u80CC\u7535\u53F0\uFF0C\u5929\u7EBF\u4E0A\u6709\u4E00\u5C0F\u9762\u961F\u4F0D\u8272\u7684\u65D7\uFF1B\u533B\u7597\u5175\u6DF1\u8272\u5934\u76D4\u3001\u6DF1\u8272\u65B9\u80CC\u5305\uFF0C\u4E0A\u9762\u90FD\u662F\u767D\u5341\u5B57\u3002",params:{jacket:{name:"\u519B\u670D",color:"hullOlive"},deep:{name:"\u88E4\u5B50",color:"hullOliveDark"},helmetCol:{name:"\u5934\u76D4",color:"helmetPale"},pack:{name:"\u80CC\u5305\u3001\u7535\u53F0",color:"canvas"},metal:{name:"\u67AA\u7684\u6697\u90E8",color:"gunmetal"},gunBody:{name:"\u67AA\u8EAB",color:"gunGrey"},barrel:{name:"\u67AA\u7BA1",color:"gunPale"},steel:{name:"\u5929\u7EBF\u3001\u7B8D",color:"steel"},drum:{name:"\u673A\u67AA\u624B\u80CC\u4E0A\u7684\u5F39\u9F13",color:"steel"},drumLid:{name:"\u5F39\u9F13\u76D6",color:"gunmetal"},brass:{name:"\u5F39\u94FE\u3001\u706B\u7BAD\u5F39\u5934",color:"brass"},lantern:{name:"\u63D0\u706F",color:"lantern"},tubeCol:{name:"\u706B\u7BAD\u7B52",color:"gunGrey"},medicDark:{name:"\u533B\u7597\u5175\u7684\u5934\u76D4\u548C\u80CC\u5305",color:"hullDeep"},cross:{name:"\u767D\u5341\u5B57",color:"medicWhite"},size:{name:"\u4EBA\u7684\u5927\u5C0F\uFF081 = \u771F\u4EBA\uFF09",v:1.25,min:1,max:1.6,step:.01},helmet:{name:"\u5934\u76D4\u5927\u5C0F",v:1.06,min:.8,max:1.6,step:.01},gun:{name:"\u67AA\u7684\u5927\u5C0F",v:1.3,min:.8,max:1.6,step:.01},gunnerWide:{name:"\u673A\u67AA\u624B\u7684\u5BBD\u5EA6",v:1.22,min:1,max:1.6,step:.01},rocketSlim:{name:"\u706B\u7BAD\u624B\u7684\u5BBD\u5EA6",v:.86,min:.7,max:1.2,step:.01},drumSize:{name:"\u5F39\u9F13\u5927\u5C0F",v:1.05,min:.7,max:1.5,step:.01},tube:{name:"\u706B\u7BAD\u7B52\u957F\u5EA6",v:1,min:.7,max:1.5,step:.01},bore:{name:"\u706B\u7BAD\u7B52\u7C97\u7EC6\uFF08\u7C73\uFF09",v:.115,min:.06,max:.2,step:.005},medicPack:{name:"\u533B\u7597\u80CC\u5305\u5927\u5C0F",v:1,min:.7,max:1.4,step:.01},torchGlow:{name:"\u624B\u7535\u706F\u5934\u5149\u6655",v:.5,min:0,max:2,step:.05},aerial:{name:"\u64CD\u4F5C\u5458\u5929\u7EBF\u957F\u5EA6\uFF08\u7C73\uFF09",v:1.5,min:.6,max:2.4,step:.01},teamBand:{name:"\u80A9\u4E0A\u961F\u4F0D\u8272\u7684\u9AD8\u5EA6",v:1,min:.4,max:1.9,step:.01},lanternHalo:{name:"\u63D0\u706F\u5149\u6655\u4EAE\u5EA6",v:.8,min:0,max:3,step:.01},lanternSize:{name:"\u63D0\u706F\u5149\u6655\u5927\u5C0F\uFF08\u7C73\uFF09",v:.3,min:.1,max:1,step:.01},lanternPool:{name:"\u63D0\u706F\u7167\u5730\u4EAE\u5EA6",v:.05,min:0,max:.6,step:.01},ring:{name:"\u811A\u4E0B\u961F\u4F0D\u8272\u5706\u73AF\u7684\u6D53\u6DE1",v:.08,min:0,max:1,step:.01},field:{name:"\u56DB\u4EBA\u4E4B\u95F4\u961F\u4F0D\u8272\u7684\u6D53\u6DE1",v:.015,min:0,max:.3,step:.005}}};var Ng={id:"unit.owl",note:"\u6E38\u96BC\uFF1A\u53CC\u6DB5\u9053\u65CB\u7FFC\u673A\u3002\u4E24\u4E2A\u5927\u6DB5\u9053\u52A0\u4E00\u6839\u7EC6\u5C3E\u6881\uFF0C\u673A\u5934\u63A2\u7167\u706F\u659C\u7740\u7167\u5411\u524D\u65B9\u7784\u51C6\u7684\u5730\u65B9\uFF0C\u4E0D\u5782\u76F4\u5411\u4E0B\u3002",params:{hull:{name:"\u8F66\u4F53\u4E3B\u8272",color:"hullOlive"},hullDark:{name:"\u8F66\u4F53\u6697\u9762",color:"hullOliveDark"},deep:{name:"\u8F66\u4F53\u6700\u6697\u5904",color:"hullDeep"},metal:{name:"\u67AA\u70AE\u548C\u652F\u67B6",color:"gunmetal"},steel:{name:"\u88F8\u94A2",color:"steel"},beam:{name:"\u63A2\u7167\u706F",color:"searchlight"},duct:{name:"\u6DB5\u9053\u534A\u5F84\uFF08\u7C73\uFF09",v:2.2,min:1.6,max:2.6,step:.01},ductOut:{name:"\u6DB5\u9053\u79BB\u673A\u8EAB\u7684\u8DDD\u79BB\uFF08\u7C73\uFF09",v:2.6,min:2.2,max:3.4,step:.01},teamArea:{name:"\u673A\u80CC\u961F\u4F0D\u8272\u9762\u79EF",v:1,min:.4,max:2,step:.01},navHalo:{name:"\u822A\u706F\u5149\u6655\u4EAE\u5EA6",v:.6,min:0,max:2,step:.01},beamPool:{name:"\u63A2\u7167\u706F\u7167\u5730\u4EAE\u5EA6",v:.34,min:0,max:1,step:.01},beamShaft:{name:"\u5149\u67F1\u4EAE\u5EA6",v:.17,min:0,max:.3,step:.005}}};var Ug={id:"foe.boss",note:"\u566C\u706F\u8005\uFF1A\u56DB\u80A2\u7740\u5730\u7684\u9ED1\u5C71\uFF0C\u80A9\u9AD8 14 \u7C73\u3001\u957F 26 \u7C73\u3002\u80CC\u4E0A\u63D2\u7740\u62D4\u4E0B\u6765\u7684\u8DEF\u706F\uFF0C\u957F\u7740\u788E\u8DEF\u9762\uFF1B\u5589\u5499\u5230\u809A\u5B50\u88C2\u5F00\uFF0C\u91CC\u9762\u662F\u7089\u706B\u3002",params:{hide:{name:"\u76AE",color:"bossHide"},hideTop:{name:"\u671D\u4E0A\u7684\u76AE",color:"bossHideTop"},rib:{name:"\u808B\u6761",color:"bossRib"},tooth:{name:"\u7259\u548C\u722A",color:"bossTooth"},slab:{name:"\u957F\u8FDB\u80CC\u91CC\u7684\u8DEF\u9762",color:"bossSlab"},slabPale:{name:"\u957F\u8FDB\u80CC\u91CC\u7684\u8DEF\u7F18\u77F3",color:"bossSlabPale"},lane:{name:"\u8DEF\u9762\u4E0A\u7684\u8F66\u9053\u7EBF",color:"bossLane"},pole:{name:"\u706F\u6746",color:"bossPole"},poleRust:{name:"\u9508\u706F\u6746",color:"bossPoleRust"},lampHead:{name:"\u706D\u4E86\u7684\u706F\u5934",color:"bossLampHead"},cable:{name:"\u65AD\u7535\u7EBF",color:"bossCable"},fire:{name:"\u7089\u706B",color:"furnace"},fireCore:{name:"\u7089\u706B\u7167\u5728\u5730\u4E0A\u7684\u4E2D\u5FC3",color:"lantern"},size:{name:"\u6574\u4F53\u5927\u5C0F\uFF081 = \u80A9\u9AD8 14 \u7C73\uFF09",v:1,min:.7,max:1.3,step:.01},lamps:{name:"\u80CC\u4E0A\u706F\u6746\u6570\u91CF",v:15,min:0,max:15,step:1},lampLength:{name:"\u706F\u6746\u957F\u5EA6",v:1,min:.5,max:1.6,step:.01},lampThick:{name:"\u706F\u6746\u7C97\u7EC6",v:1,min:.5,max:2,step:.01},wound:{name:"\u80F8\u53E3\u88C2\u53E3\u5BBD\u5EA6",v:1,min:.6,max:1.5,step:.01},firePool:{name:"\u7089\u706B\u7167\u5730\u4EAE\u5EA6",v:.42,min:0,max:1.5,step:.01},fireLit:{name:"\u7089\u706B\u7167\u5728\u56DB\u80A2\u5185\u4FA7\u7684\u4EAE\u5EA6",v:.4,min:0,max:2,step:.01},edge:{name:"\u6697\u5904\u7684\u8F6E\u5ED3\u4EAE\u5EA6",v:.14,min:0,max:.6,step:.01},lump:{name:"\u76AE\u80A4\u8D77\u4F0F",v:.3,min:0,max:.6,step:.01},tris:{name:"\u8EAB\u4F53\u7684\u4E09\u89D2\u5F62\u4E0A\u9650",v:4850,min:800,max:5400,step:10}}};var Fg={"unit.anvil":[yd,Ig],"unit.rain":[_d,Dg],"unit.wick":[Ed,Lg],"unit.owl":[Td,Ng],"unit.drone":[wd,cu],"foe.brute":[Rd],"foe.spitter":[Cd],"foe.boss":[Id,Ug],"prop.barricade":[Dd],"prop.relay":[Ld],"landmark.respawn":[Nd]};function zg(i,t={},e){let[n,r]=Fg[i];return n(iu(r,e),t)}var Gg=1,M3=4095,w3=5e3,S3=4e3,E3=5e3;var Og=i=>i>>>1^-(i&1);var T3=i=>{let{team:t,...e}=i;return JSON.stringify(e)};function kg(i,t,e,n){let{n:r,at:s}=i,o=(c,h,u=r)=>t[c+h]|t[c+u+h]<<8,a=(c,h,u,f,m)=>{let x=s[c+f],p=0;for(let d=0;d<r;d++)p=p+Og(o(x,d))<<16>>16,h[d*u+f]=m(p)},l=n.get(i);if(!l){let c=new We,h=(b,v,E,w=!1)=>c.setAttribute(b,new Ke(v,E,w)),u=new Float32Array(r*3),f=e?3:4,m=new Float32Array(r*f),x=new Uint8Array(r*4),p=new Uint8Array(r*4);for(let b=0;b<3;b++)a("p",u,3,b,v=>v*i.step);if(h("position",u,3),e){let b=new Float32Array(r*3);for(let v=0;v<3;v++)a("n",b,3,v,E=>E/E3);h("normal",b,3)}else{let b=new Int8Array(r*4);for(let v=0;v<3;v++)for(let E=0;E<r;E++)b[E*4+v]=t[s["n"+v]+E]<<24>>24;h("normal",b,4,!0)}for(let b=0;b<f;b++)a("e",m,f,b,v=>v/(e?S3:w3));h(e?"aF":"aS",m,f);for(let b=0;b<4;b++)for(let v=0;v<r;v++)x[v*4+b]=t[s["i"+b]+v],p[v*4+b]=t[s["w"+b]+v];h("skinIndex",x,4),h("skinWeight",p,4,!0);let d=new Uint16Array(i.i),g=0;for(let b=0;b<i.i;b++){let v=g-o(s.index,b,i.i)&65535;d[b]=v,v===g&&g++}c.setIndex(new Ke(d,1));let y=new Float32Array(r*3);{let b=new Int32Array(r);for(let v=0;v<3;v++){let E=0,w=s["c"+v];for(let _=0;_<r;_++){E=E+Og(o(w,_))<<16>>16,b[_]+=E;let M=b[_]/M3;y[_*3+v]=M*M*i.gain}}}c.boundingSphere=new kn(new q(i.ball[0],i.ball[1],i.ball[2]),i.ball[3]),n.set(i,l={g:c,col:y})}return l}var Bg=({g:i,col:t},e,n,r)=>{let s=new We;for(let[a,l]of Object.entries(i.attributes))s.setAttribute(a,l);s.setIndex(i.index),s.boundingSphere=i.boundingSphere;let o=t;if(e.at.team!==void 0&&r){let a=new Pt(r),l=[a.r,a.g,a.b],c=e.at.team;o=t.slice();for(let h=0;h<e.n;h++)if(n[c+h])for(let u=0;u<3;u++)o[h*3+u]=t[h*3+u]*l[u]}return s.setAttribute("color",new Ke(o,3)),s},Hg=new Map;function Vg(i,t,e){let n=i.dir[t]?.[T3(e)];if(!n)return null;let r=i.bytes,s=l=>new q(l[2],l[3],l[4]),o=Bg(kg(n.body,r,!1,Hg),n.body,r,e.team),a=n.fx?Bg(kg(n.fx,r,!0,Hg),n.fx,r,e.team):null;return{g:o,fg:a,mat:n.mat,rest:n.rest,at:n.at,par:n.par,bones:n.bones.map(l=>({name:l[0],parent:l[1],at:s(l)})),inv:n.bones.map(l=>new ae().makeTranslation(-l[2],-l[3],-l[4])),tris:n.tris,fxTris:n.fxTris}}var Wg=new Map,qg=new Map,A3=(i,t)=>i+JSON.stringify(t),Fd=null,Ud={baked:0,live:0,missing:[]};function du(i,t={}){let e=A3(i,t),n=Wg.get(e);return n||(Fd&&!qg.has(i)&&(n=Vg(Fd,i,t)),n?Ud.baked++:(Ud.live++,Ud.missing.push(e),n=zg(i,t,qg.get(i))),Wg.set(e,n),n)}async function Xg(i=8e3){if(new URLSearchParams(globalThis.location?.search??"").get("bake")==="0"||typeof DecompressionStream>"u")return!1;let t=typeof document>"u"?null:document.querySelector("script[data-pack=models]"),e=!t;t?.addEventListener("error",()=>{e=!0});for(let c=performance.now();!globalThis.LSPACK?.models;){if(e||performance.now()-c>i)return!1;await new Promise(h=>setTimeout(h,15))}let{version:n,data:r}=globalThis.LSPACK.models;if(n!==Gg)return console.warn("\u70D8\u7119\u5305\u7248\u672C\u4E0D\u5BF9\uFF0C\u6539\u4E3A\u73B0\u573A\u751F\u6210"),!1;let s=atob(r),o=new Uint8Array(s.length);for(let c=0;c<o.length;c++)o[c]=s.charCodeAt(c);globalThis.LSPACK.models=null;let a=new Uint8Array(await new Response(new Blob([o]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer()),l=new DataView(a.buffer).getUint32(0,!0);return Fd={dir:JSON.parse(new TextDecoder().decode(a.subarray(4,4+l))),bytes:a.subarray(4+l)},!0}var R3=Math.PI,C3=i=>{let t=Math.min(1,Math.max(0,i));return t*t*(3-2*t)};var KR=new q(1,1,1);var JR=Ti.time==="day"?.5:1;var P3={ok:0,hurt:1,broken:2};function Yg(i=18){let t=new ti,e={},n=t.userData;return n.parts={},n.setState=r=>{let s=P3[r];e[r]??=(()=>{let o=ou(du("prop.barricade",{w:i,st:s}));return t.add(o),o})();for(let o in e)e[o].visible=o===r;n.state=r,n.body=e[r].userData.body,n.tris=e[r].userData.tris,n.fxTris=e[r].userData.fxTris},n.setState("ok"),t}function $g(){let i=ou(du("prop.relay")),t=i.userData,e=t.parts,n=!0;return t.setLit=r=>{n=r,e.lit.scale.setScalar(r?1:1e-4),e.dark.scale.setScalar(r?1e-4:1)},t.tick=r=>{n||e.dark.scale.setScalar(Math.max(1e-4,C3((Math.sin(r*R3*1.25)+.55)*2)))},t.setLit(!0),i}function Zg(i=15.5,t=.2){return ou(du("landmark.respawn",{r:i,y:t}))}var zd={tank(i,t,e,n,r){let s=t.pick(Me.tanks),o=t()<.4?2:1;i.push(e,n,r,t()*3),i.box("metal",Me.dark,0,0,0,o*1.7,.5,1.5);for(let a=0;a<o;a++){let l=(a-(o-1)/2)*1.7;i.add("soft","cyl",s,l,.5,0,1.45,1.55,1.45),i.add("soft","cone",s,l,2.05,0,1.45,.3,1.45),i.add("soft","cyl6",Me.dark,l,2.25,0,.45,.14,.45)}i.pop()},ac(i,t,e,n,r){i.push(e,n,r,t.pick([0,0,1.57]));for(let s=0,o=1+Math.floor(t()*2.4);s<o;s++)i.box("metal","#c2bca9",(s-(o-1)/2)*1.35,.12,0,1.15,.85,.8),i.add("metal","cyl",Me.dark,(s-(o-1)/2)*1.35,.97,0,.62,.03,.62);i.pop()},hut(i,t,e,n,r,s){i.box("wall",s,e,n,r,2.7,2.4,2.6),i.box("wall",Me.trim,e,n+2.4,r,3,.14,2.9),i.box("metal",t.pick([Me.shutter,"#6d3f28","#4a5f66"]),e,n,r+1.32,.9,1.9,.06),t()<.5&&zd.dish(i,t,e+.6,n+2.5,r)},solar(i,t,e,n,r){for(let s=0,o=1+Math.floor(t()*2.5);s<o;s++)i.box("metal",Me.solar,e,n+.45,r+(s-(o-1)/2)*1.5,2.3,.07,1.15,0,.42),i.box("metal",Me.metal,e,n+.42,r+(s-(o-1)/2)*1.5,2.4,.05,1.22,0,.42)},dish(i,t,e,n,r){i.box("metal",Me.dark,e,n,r,.08,.7,.08),i.push(e,n+.85,r,2.2+t()*.8,.9),i.add("metal","cyl","#cfc8b6",0,0,0,1.15,.07,1.15),i.box("metal",Me.dark,0,.05,0,.05,.5,.05),i.pop()},wash(i,t,e,n,r){let o=t.pick([0,1.57,.3]);i.push(e,n,r,o);for(let l of[-1,1])i.box("metal",Me.dark,l*3.6/2,0,0,.08,1.9,.08);i.box("metal",Me.dark,0,1.82,0,3.6,.03,.03);let a=-3.6/2+.35;for(;a<3.6/2-.5;){let l=t.range(.45,.95);i.box("cloth",t.pick(Me.cloth),a+l/2,1.8-t.range(.8,1.3),0,l,t.range(.8,1.2),.03,0,t.range(-.12,.12)),a+=l+.12}i.pop()},shade(i,t,e,n,r){let s=t.pick(Me.awning),o=3.4,a=2.6,l=8,c=t.pick([0,0,1.57]),h=t.range(-.08,.08),u=t()<.4;i.push(e,n,r,c);for(let f of[-1,1])for(let m of[-1,1])i.box("soft",Me.wood,f*o/2*.94,0,m*a/2*.94,.09,2.05,.09);for(let f=0;f<l;f++)i.box("cloth",u||f%2?s:Me.white,(f-l/2+.5)*o/l,2.05,0,o/l,.05,a,0,h);i.box("soft",t.pick(Me.cloth),0,0,0,2,.06,1.5),i.pop()},junk(i,t,e,n,r){for(let s=0,o=2+Math.floor(t()*4);s<o;s++){let a=t.range(.4,.85);i.box("soft",t.pick([Me.crate,Me.wood,"#7d7565","#5f6f70","#8b5a3a"]),e+t.range(-.9,.9),n,r+t.range(-.9,.9),a*1.2,a*t.range(.6,1.1),a,t()*3)}},mat(i,t,e,n,r){i.box("soft",t.pick(Me.cloth),e,n,r,t.range(1.6,2.6),.04,t.range(1,1.7),t()*.5)},mast(i,t,e,n,r){i.box("metal",Me.dark,e,n,r,.07,3.6,.07);for(let s=0;s<4;s++)i.box("metal",Me.dark,e,n+2+s*.4,r,1.4-s*.2,.04,.04)}},D3=["tank","tank","tank","ac","ac","ac","ac","hut","solar","dish","dish","wash","shade","junk","junk","mat","mast"];function Od(i,t,e,n,r,s,o=1){if(t()<(o?.1:.24)){let m=Math.max(3,Math.round(e/1.05)),x=t.pick(["#7f8f94","#8d8a80","#94694c","#6f8288"]);for(let p=0;p<m;p++)i.box("metal",t()<.16?t.pick(["#a05a38","#b0a995","#5f7a84"]):x,(p-(m-1)/2)*e/m,r+.1+p%2*.05,0,e/m*.96,.07,n+.5,0,.012*(p%3-1));o&&zd.tank(i,t,e*.25,r+.2,n*.2);return}i.box("wall",t.pick(Me.roofs),0,r,0,e-.3,.1,n-.3);let a=t()<.6?Me.trim:s,l=t.range(.55,1);for(let m of[-1,1])i.box("wall",a,0,r,m*(n/2-.15),e+.12,l,.32),i.box("wall",a,m*(e/2-.15),r,0,.32,l,n+.12);let c=Math.max(1,Math.floor((e-2.4)/3.7)),h=Math.max(1,Math.floor((n-2.4)/3.7)),u=[];for(let m=0;m<c;m++)for(let x=0;x<h;x++)u.push([(m-(c-1)/2)*(e-2.4)/c,(x-(h-1)/2)*(n-2.4)/h]);for(let m=u.length-1;m>0;m--){let x=Math.floor(t()*(m+1));[u[m],u[x]]=[u[x],u[m]]}let f=Math.max(1,Math.round(u.length*(o?t.range(.38,.6):.2)));for(let m=0;m<f;m++)zd[m===0&&o&&e>9&&n>9?"hut":t.pick(D3)](i,t,u[m][0]+t.range(-.35,.35),r+.1,u[m][1]+t.range(-.35,.35),s)}function kd(i,t,e,n,r,s){for(let[o,a,l]of[[e,n/2,0],[n,e/2,Math.PI/2],[n,e/2,-Math.PI/2]]){i.push(0,0,0,l);let c=Math.round(o/3);for(let h=1;h<r;h++)for(let u=0;u<c;u++){let f=(u+.5)*3-o/2,m=t(),x=h*3.2;if(m<.13){i.box("wall",Me.trim,f,x+.35,a+.5,2.5,.14,1.05);let p=t()<.45;if(p)i.box("wall",s,f,x+.49,a+.98,2.5,.72,.1);else{i.box("metal",Me.dark,f,x+1.24,a+.98,2.5,.06,.06);for(let d=0;d<=8;d++)i.box("metal",Me.dark,f-1.22+d*.305,x+.49,a+.98,.035,.78,.035)}for(let d of[-1,1])i.box(p?"wall":"metal",p?s:Me.dark,f+d*1.22,x+.49,a+.5,.07,p?.72:.8,1);t()<.55&&i.box("cloth",t.pick(Me.cloth),f+t.range(-.6,.6),x+.45,a+1.06,t.range(.7,1.1),.85,.04)}else m<.22?i.box("metal","#c6c0ad",f+(t()<.5?-.55:.5),x+.12,a+.22,.85,.55,.42):m<.26&&i.box("cloth",t.pick(Me.cloth),f,x+.2,a+.07,1.1,.9,.04)}i.pop()}}function El(i,t,e,n,r=1){let s=t.range(6.2,8.6)*r,o=t.range(0,.9),a=t()*6.283,l=.1,c=e,h=n;for(let b=0;b<5;b++){let v=(b+1)/5,E=e+Math.cos(a)*o*v*v,w=n+Math.sin(a)*o*v*v;i.add("soft","cyl6",b%2?"#8a6f50":"#735a3f",(c+E)/2,l+s*b/5,(h+w)/2,.42-v*.14,s/5+.05,.42-v*.14,b),c=E,h=w}let u=i.parts.leaf??={p:[],n:[],c:[]},f=new Pt,m=new q,x=new q,p=new q,d=(...b)=>{x.set(b[3]-b[0],b[4]-b[1],b[5]-b[2]),p.set(b[6]-b[0],b[7]-b[1],b[8]-b[2]),m.crossVectors(x,p).normalize(),m.y<0&&m.negate(),u.p.push(...b);for(let v=0;v<3;v++)u.n.push(m.x,m.y,m.z),u.c.push(f.r,f.g,f.b)},g=l+s,y=11;for(let b=0;b<y;b++){let v=b/y*6.283+t.range(-.2,.2),E=t.range(2.5,3.4)*r,w=b>8&&t()<.6,_=w?-.2:t.range(.35,.95),M=Math.cos(v),C=Math.sin(v),P=A=>[c+M*E*A,g+_*E*.55*A-(w?1.6:1.15)*E*.42*A*A,h+C*E*A];f.set(w?"#8d7440":t.pick(Me.leaf)).multiplyScalar(t.range(.85,1.25));let R=7;for(let A=0;A<R;A++){let z=.08+A/R*.92,I=P(z),D=P(Math.min(1,z+.16)),B=.78*r*Math.sin(Math.min(1,z*1.15+.16)*2.7)+.06;for(let O of[-1,1])d(...I,...D,I[0]+(D[0]-I[0])*1.5-C*B*O,I[1]-.24*r,I[2]+(D[2]-I[2])*1.5+M*B*O)}}}function Bd(i,t,e,n,r){for(let s=0;s<4;s++)i.add("leaf","rock",t.pick(["#6a7040","#77753f","#59633a"]),e+t.range(-.6,.6)*r,.4*r,n+t.range(-.6,.6)*r,t.range(.9,1.5)*r,t.range(.7,1.1)*r,t.range(.9,1.5)*r,t()*3)}var Kg={crates(i,t){for(let e=0,n=2+Math.floor(t()*4);e<n;e++)i.box("soft",t.pick([Me.crate,"#8f6a42","#b08a58"]),e<3?(e-1)*.95:-.4,e<3?0:.7,t.range(-.15,.15),.85,.7,.75,t.range(-.2,.2))},drums(i,t){for(let e=0;e<3;e++)i.add("metal","cyl",t.pick(["#3f6679","#7a4426","#8a8a7c","#a8402c"]),(e-1)*.72,0,e%2*.3,.62,.92,.62)},bags(i,t){for(let e=0;e<6;e++)i.add("soft","ball1",t.pick(Me.sand),t.range(-.9,.9),.18+(e>3?.3:0),t.range(-.4,.4),.9,.42,.55,t()*3)},rubble(i,t){for(let e=0;e<4;e++)i.box("wall",t.pick(["#a99a80","#96866c","#a8694a"]),t.range(-1,1),0,t.range(-.6,.6),t.range(.3,.8),t.range(.15,.4),t.range(.3,.6),t()*3,t.range(-.3,.3))}};function Jg(i,t,e=0){for(let n=0;n<3;n++)for(let r=0;r<5-(n===2);r++)i.add("soft","ball1",t.pick(Me.sand),(r-2+(n%2?.45:0))*.78,.2+n*.32,t.range(-.05,.05),.92,.44,.56,t.range(-.12,.12));i.box("soft",Me.crate,.2,0,-e*1.3||1.2,1.1,.6,.7,.2)}function jg(i,t,e){i.box("soft",Me.dark,t-1,.19,e-.5,.09,7.4,.09);for(let n=0;n<4;n++)i.box("cloth","#e0862c",t-.72+n*.5,6.05-n*.05,e-.5+Math.sin(n*1.4)*.12,.52,1.35-n*.12,.03,Math.cos(n*1.4)*.35)}function Qg(i,t){i.box("soft","#171412",0,.3,0,1.9,.6,4.3),i.add("soft","hull","#1d1815",0,.9,-.2,1.7,.6,2.4);for(let e=0;e<7;e++)i.box("soft",t.pick(["#231d18","#3a2f26"]),t.range(-2.6,2.6),0,t.range(-3,3),t.range(.4,1.2),t.range(.1,.5),t.range(.4,1),t()*3)}function t1(i,t){let e="#ffffff";for(let a of[-1,1])for(let l of[-1,1])i.box("soft",Me.wood,a*(2.7/2-.08),0,l*(2.1/2-.12),.08,l>0?2.1:2.55,.08);for(let a=0;a<8;a++){let l=(a-4+.5)*.3375;i.box(a%2?"dye":"cloth",a%2?e:Me.white,l,2.3,.05,.3375,.05,2.1+.35,0,.19),i.box(a%2?"dye":"cloth",a%2?e:Me.white,l,1.88,2.1/2+.21,.3375,.27,.04)}i.box("soft",Me.wood,0,0,.15,2.7-.3,.75,1.25);for(let a=0;a<4;a++)for(let l=0;l<2;l++){let c=(a-1.5)*.6,h=-.12+l*.6;i.box("soft","#9a7348",c,.75+(1-l)*.14,h,.56,.16,.54,0,.12),i.box("soft",t.pick(["#a8321f","#c06a1f","#5d7a2c","#c9a03a","#7d2f3f","#6f8a3a"]),c,.86+(1-l)*.14,h,.47,.1,.45,0,.12)}i.box("soft",Me.crate,2.7/2+.35,0,.5,.6,.5,.6,.3)}var e1=i=>Math.floor(i/3)*3;function n1(i,t,e,n,r,s,o={}){let a=s*3.2,{R2:l}=o;if(o.day){let c=o.col??l.pick(t.plaster);if(i.box("facade",c,0,0,0,n,a,r),l()<.6&&i.box("wall",t.trim,0,3.12,0,n+.24,.16,r+.24),Od(i,l,n,r,a,c,!o.plain),o.plain||kd(i,l,n,r,s,c),o.plain)return}if(o.day||(i.box("facade",o.col??e.pick(t.walls),0,0,0,n,a,r),i.box("wall",t.trim,0,3.15,0,n+.5,.2,r+.5)),o.plain)i.box("wall",o.roof??t.roof,0,a,0,n,.4,r);else{o.day||bg(i,t,e,n,r,a),s>7&&(i.box("facade",t.walls[4],0,a,0,e1(n*.5),6.4,e1(r*.5)),i.box("metal",t.dark,0,a+6.4,0,.2,9,.2),i.add("glow","ball",mt.mastRed,0,a+15.4,0,.7,.7,.7));for(let c=0;c<4;c++)if(e()<.6){let h=c%2?1:-1,u=c<2?n:r,f=(Math.floor(e()*(u/3-2))+1.5)*3-u/2,m=e.pick(t.awning),x=8;i.push(c<2?f:h*n/2,0,c<2?h*r/2:f,c<2?h>0?0:Math.PI:h*Math.PI/2);for(let p=0;p<x;p++)i.box("cloth",p%2?m:t.white,(p-x/2+.5)*.66,2.7,.8,.66,.09,1.7,0,.32);i.pop()}if(e()<.3){let c=e()<.5?-1:1;i.box("metal",t.dark,c*n/2,4.5,r/2+.7,.4,Math.min(a-5,9),1.4),i.box("glow",e.pick(t.neon),c*n/2,4.8,r/2+.7,.52,Math.min(a-5.6,8.4),1)}}}function i1(i,t,e){i.push(e.x,.18,e.z),i.add("wall","cyl",t.concrete,0,0,0,e.r*2,.6,e.r*2),i.add("wall","cyl",t.trim,0,.6,0,20,.6,20),i.box("facade",mt.towerHouse,0,0,0,12,9.6,12),i.pop(),i.push(e.x,9.8,e.z),i.box("wall",t.trim,0,0,0,13,.6,13);for(let n=0;n<7;n++){let r=7.6-n*.55;i.add("tower","cyl",n%2?mt.towerRed:mt.towerPale,0,.6+n*4,0,r,4,r)}i.add("metal","cyl",t.dark,0,28.6,0,7,.4,7),i.add("metal","ring",t.dark,0,29.9,0,6.8,1,6.8),i.add("glow","cyl",mt.beacon,0,29,0,3,3.4,3);for(let n=0;n<8;n++){let r=n*Math.PI/4;i.box("metal",t.dark,Math.cos(r)*1.8,29,Math.sin(r)*1.8,.16,3.4,.16)}i.add("tower","cone",mt.towerRed,0,32.4,0,5,2.6,5),i.pop()}function r1(i,t,e,n,r){for(let s=-3;s<=3;s++)for(let o=0;o<(Math.abs(s)<2?2:1);o++)i.box("metal",t.pick([mt.crateRed,mt.crateTeal,mt.crateOchre,mt.crateGrey]),e+(r?0:s*2.7),o*2.6,n+(r?s*2.7:0),r?6.1:2.6,2.5,r?2.6:6.1,t.range(-.06,.06))}function s1(i,t,e,n,r,s,o){let a=r===o,l=Math.hypot(s-n,o-r),c=Math.max(1,Math.round(l/2.6));for(let h=0;h<c;h++){let u=(h+.5)/c,f=n+(s-n)*u,m=r+(o-r)*u,x=e.range(-.04,.04),p=e.range(2.2,2.6);i.box("metal",e.pick([mt.fenceA,mt.fenceB,mt.fenceC,mt.fenceD]),f,0,m,a?l/c-.08:.1,p,a?.1:l/c-.08,x,x),i.box("metal",t.dark,f+(a?l/c/2:0),0,m+(a?0:l/c/2),.14,2.9,.14)}i.box("metal",t.dark,(n+s)/2,2,(r+o)/2,a?l:.08,.08,a?.08:l),i.box("wall",t.barrier[0],(n+s)/2,0,(r+o)/2,a?l:.7,.5,a?.7:l)}function o1(i){let t=mt.white;i.box("metal",t,0,.42,0,1.85,.62,4.3),i.add("metal","hull",t,0,1.02,-.25,1.72,.66,2.6),i.add("glass","hull",mt.carGlass,0,1.08,-.25,1.76,.5,2.5),i.box("soft",mt.carUnder,0,.36,0,1.9,.2,4.4);for(let e of[-1,1])for(let n of[-1,1])i.add("soft","cyl",mt.carTyre,e*.72,.36,n*1.35,.72,.26,.72,0,0,-e*Math.PI/2);for(let e of[-1,1])i.box("glass",mt.carLamp,e*.65,.66,2.13,.36,.18,.08),i.box("glass",mt.carTail,e*.65,.68,-2.13,.36,.16,.08)}function l1(i,t){let e=nn(7171),n=[],{BX:r,BZ:s,GATES:o,TOWER:a}=St,l=[],c=(u,f,m)=>!l.some(x=>Math.hypot(x[0]-u,x[1]-f)<x[2]+m);for(let u of t)l.push([u.foot?.[0]??u.p[0],u.foot?.[1]??u.p[2],1.3]);for(let u of St.zones)l.push([...u.relay,4.5]);let h=(u,f,m)=>{c(u,f,1)&&(El(i,e,u,f,m),l.push([u,f,1.1]))};r.forEach(([u,f],m)=>s.forEach(([x,p],d)=>{let g=m===St.PARK[0]&&d===St.PARK[1],y=St.zoneAt((u+f)/2,(x+p)/2)===St.CORE_ZONE;for(let[b,v,E,w,_]of[[1,u,f,p,0],[1,u,f,x,Math.PI],[0,x,p,f,Math.PI/2],[0,x,p,u,-Math.PI/2]]){let M=_===0||_===Math.PI/2?-1:1;if(!(Math.abs(w)>196)){for(let C=v+9+e()*8;C<E-7;C+=e.range(19,30))h(b?C:w+M*1.1,b?w+M*1.1:C,.92);if(e()<(y?.9:g?.3:.52)){let C=3+Math.floor(e()*5),P=v+6+e()*Math.max(0,E-v-12-C*3.1);for(let R=0;R<C;R++){let A=P+R*3.1,z=b?A:w+M*1.75,I=b?w+M*1.75:A;A>E-6||!c(z,I,1.5)||o.some(D=>Math.hypot(z-D.x,I-D.z)<24)||Math.hypot(z-a.x,I-a.z)<32||Math.abs(z)>181||I<-181||(n.push({x:z,z:I,ry:_+e.range(-.06,.06),c:Math.floor(e()*5)}),l.push([z,I,1.7]))}}for(let C=v+4;C<E-4;C+=e.range(9,22)){let P=b?C:w+M*e.range(.8,2.6),R=b?w+M*e.range(.8,2.6):C;if(!c(P,R,1))continue;l.push([P,R,1]);let A=e();i.push(P,.19,R,e()*3),Kg[A<.4?"crates":A<.62?"drums":A<.8?"bags":"rubble"](i,e),i.pop()}}}if(y)for(let b=u+9;b<f-8;b+=5.2)for(let v=x+9;v<p-8;v+=6.4)Math.hypot(b-a.x,v-a.z)<46||(m+d)%2||!c(b,v,1.8)||e()<.12||(n.push({x:b,z:v,ry:e.range(-.05,.05),c:Math.floor(e()*5)}),l.push([b,v,1.8]))}));for(let u of o)for(let f of[-1,1]){let m=u.half+2.4,x=u.x-u.d[0]*9+Math.abs(u.d[1])*f*m,p=u.z-u.d[1]*9+Math.abs(u.d[0])*f*m;!St.walkable(x,p)||u.side==="S"||(i.push(x,.19,p,u.d[0]?Math.PI/2:0),Jg(i,e,u.d[1]),i.pop())}for(let u of St.zones)jg(i,...u.relay);return n}var Hd=[[-34,-238,1],[31,-266,1.25],[101,-236,.9],[236,-38,1.1],[246,36,.9],[232,100,.8],[-238,40,1.1],[-252,-108,1.2],[-104,176,1],[22,196,1.2],[112,182,.85]];function c1(i){let t=nn(5);for(let[e,n,r]of Hd)i.push(e,0,n,t()*3,0,0,r),Qg(i,t),i.pop()}var a1=["#b8382a","#2c6598","#3b7d4a","#c8912f","#c9c0a8"];function h1(i,t){let e=new Si;t1(e,nn(99));let n=t.length,r=Object.keys(e.parts).map(l=>{let c=new yi(e.geometry(l),Je[l==="dye"?"cloth":l],n);return c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,i.add(c),[l,c]}),s=new tn,o=new Pt,a=l=>{let c=t[l];s.position.set(c.x,.19,c.z),s.rotation.set(c.flat?.05:0,c.ry+(c.flat?.35:0),c.flat?-.06:0),s.scale.set(c.flat?1.18:1,c.flat?.1:1,c.flat?1.15:1),s.updateMatrix();for(let[,h]of r)h.setMatrixAt(l,s.matrix),h.instanceMatrix.needsUpdate=!0};return t.forEach((l,c)=>{r.find(h=>h[0]==="dye")[1].setColorAt(c,o.set(a1[l.c%a1.length])),a(c)}),{list:t,crush(l,c,h){let u=null;for(let f=0;f<n;f++){let m=t[f];if(m.flat)continue;let x=m.x-l,p=m.z-c,d=h+1;x*x+p*p<d*d&&(m.flat=!0,a(f),u=m)}return u},reset(){t.forEach((l,c)=>{l.flat&&(l.flat=!1,a(c))})}}}function u1(i){let t=cd,e=t/2,n=new Float32Array(t*t),r=new Float32Array(t*t),s=new Uint8Array(t*t*4),o=f=>Math.max(0,Math.min(t,Math.round(f+e)));for(let[f,m,x,p]of i)for(let d=o(x);d<o(p);d++)n.fill(1,d*t+o(f),d*t+o(m));let a=(f,m,x,p)=>{let d=1/(2*p+1);for(let g=0;g<t;g++){let y=0,b=v=>f[x===1?g*t+v:v*t+g];for(let v=0;v<p;v++)y+=b(v);for(let v=0;v<t;v++)v+p<t&&(y+=b(v+p)),v-p-1>=0&&(y-=b(v-p-1)),m[x===1?g*t+v:v*t+g]=y*d}};a(n,r,1,2),a(r,n,t,2),a(n,r,1,1),a(r,n,t,1);let l=(f,m)=>{let x=9;for(let[p,d]of m)x=Math.min(x,Math.abs(f-p)/d);return x},c=[],h=[];for(let f=0;f<t;f++)c.push(l(f+.5-e,St.RV)),h.push(l(f+.5-e,St.RH));for(let f=0;f<t;f++)for(let m=0;m<t;m++){let x=(f*t+m)*4,p=Math.min(c[m],h[f]),d=f-e;s[x]=Math.min(255,n[f*t+m]*255),s[x+1]=p<1.04&&(d<116||c[m]<1.04)?255:0,s[x+2]=Math.min(1,p)**2*255,s[x+3]=255}let u=new an(s,t,t);u.minFilter=ni,u.magFilter=Be,u.generateMipmaps=!0,u.anisotropy=4,u.needsUpdate=!0,Zn.tGround.value=u}var je=ce?Me:Qh.A.pal,pu=i=>Math.ceil(i/3)*3,Gd=i=>Math.floor(i/3)*3;Object.assign(Mn,{min:[-264,0,-264],size:[528,20,528],cell:2});var Vd=(i,t)=>{let e=St.zoneAt(i,t);return e===255?pg:e},Wo=(i,t,e)=>t.some(([n,r])=>Math.abs(i-n)<r+e),xs=(i,t)=>{let e=!1;for(let[n,r]of St.BX)if(i>n&&i<r){e=!0;break}if(!e)return 0;for(let[n,r]of St.BZ)if(t>n&&t<r)return .19;return 0};var f1=134;function L3(i,t,e){let n=0;for(let r of Object.keys(t.parts)){let{p:s,n:o,c:a}=t.parts[r],l=new Map,c=Je[r]??Je.soft,h=r==="glow"||r==="facade"||r==="tower";for(let u=0;u<s.length;u+=9){let f=(s[u]+s[u+3]+s[u+6])/3,m=(s[u+2]+s[u+5]+s[u+8])/3,x=Math.floor((f+402)/f1)*100+Math.floor((m+402)/f1),p=l.get(x);p||l.set(x,p=[]),p.push(u)}for(let u of l.values()){let f=u.length*3,m=new Float32Array(f*3),x=new Int8Array(f*4),p=new Uint16Array(f*4),d=h?new Uint8Array(f):null,g=0;for(let v of u){let E=h?e(r,(s[v]+s[v+3]+s[v+6])/3,(s[v+1]+s[v+4]+s[v+7])/3,(s[v+2]+s[v+5]+s[v+8])/3):0;for(let w=0;w<3;w++,g++){let _=v+w*3;for(let M=0;M<3;M++)m[g*3+M]=s[_+M],x[g*4+M]=Math.round(o[_+M]*127),p[g*4+M]=Math.min(1,a[_+M])*65535;p[g*4+3]=65535,d&&(d[g]=E)}}let y=new We;y.setAttribute("position",new Ke(m,3)),y.setAttribute("normal",new Ke(x,4,!0)),y.setAttribute("color",new Ke(p,4,!0)),d&&y.setAttribute("aZ",new Ke(d,1));let b=new Ee(y,c);b.castShadow=r!=="glow"&&r!=="ground"&&r!=="water",b.receiveShadow=!0,b.matrixAutoUpdate=!1,b.updateMatrix(),i.add(b),n+=u.length;for(let v of Object.values(y.attributes))v.onUpload(function(){this.array=null});y.computeBoundingSphere()}}return n}function*d1(i,t){let e=new Si,n=nn(30303),r=[],s=[],{RV:o,RH:a,BX:l,BZ:c,CANAL:h,EDGE:u,GATES:f,TOWER:m}=St,x={sky:[]},p=nn(4242),d=[];e.box("ground",je.asphalt,0,-.5,(h[0]-400)/2,800,.5,h[0]+400),e.box("ground",je.asphalt,0,-.5,(h[1]+400)/2,800,.5,400-h[1]),e.box("water",ce?je.water:"#1c2c34",0,-3.2,(h[0]+h[1])/2,800,.4,h[1]-h[0]);let g=[];{let L=-400;for(let F of St.BRIDGES)g.push([L,F.x-F.half]),L=F.x+F.half;g.push([L,400])}for(let L of h){e.box("wall",je.concrete,0,-3.2,L,800,3.4,.8);for(let[F,G]of g)e.box("wall",je.trim,(F+G)/2,.2,L,G-F,.75,.5)}for(let[L,F]of l)for(let[G,it]of c){let lt=F-L,K=it-G,vt=(L+F)/2,V=(G+it)/2,ut=St.zoneAt(vt,V)===St.CORE_ZONE;e.box("ground",je.curb,vt,0,V,lt,.17,K),e.box("ground",ut?je.paving:je.side,vt,.02,V,lt-.5,.17,K-.5)}for(let[L,F]of o)for(let G=-u-96;G<112;G+=6)if(!Wo(G,a,5)&&(e.box("ground",je.lane,L,0,G,.18,.02,2.6),F>8))for(let it of[-1,1])e.box("ground",je.lane,L+it*4.5,0,G,.14,.02,2.6);for(let[L,F]of a)for(let G=-u-96;G<u+96;G+=6)if(!Wo(G,o,5)&&(e.box("ground",je.lane,G,0,L,2.6,.02,.18),F>8))for(let it of[-1,1])e.box("ground",je.lane,G,0,L+it*4.5,2.6,.02,.14);for(let[L,F]of o)for(let[G,it]of a)for(let lt of[-1,1]){for(let K=-F+1;K<F;K+=1.1)e.box("ground",je.lane,L+K,0,G+lt*(it+2),.5,.022,2.4);for(let K=-it+1;K<it;K+=1.1)e.box("ground",je.lane,L+lt*(F+2),0,G+K,2.4,.022,.5)}for(let{x:L,half:F}of St.BRIDGES){let G=(h[0]+h[1])/2,it=h[1]-h[0];e.box("ground",je.asphalt,L,-.6,G,F*2+1,.65,it+2);for(let lt=-9;lt<=9;lt+=6)e.box("ground",je.lane,L,.05,G+lt,.18,.02,2.6);for(let lt of[-1,1]){e.box("wall",je.trim,L+lt*(F+.3),0,G,.6,1.1,it+3),e.box("wall",je.concrete,L,-3,G+lt*5,F*2,2.5,1.6);for(let K of h)e.box("wall",je.trim,L+lt*(F+.3),0,K,1.3,2.6,1.3),e.add("glow","ball",je.lamp,L+lt*(F+.3),3,K,.8,.8,.8),r.push({p:[L+lt*(F+.3),3,K],circ:Vd(L+lt*3,K)})}}yield;function y(L,F,G,it,lt,K={}){let vt=lt*3.2,V=F-L,ut=it-G;V<6||ut<6||(ce&&d.push([L,F,G,it]),e.push((L+F)/2,0,(G+it)/2),n1(e,je,n,V,ut,lt,{...K,day:ce,R2:p}),e.pop())}for(let L of St.buildings)y(L.x0,L.x1,L.z0,L.z1,L.floors,L.kind==="hospital"?{col:ce?"#d9d0bc":"#9a978c"}:{});yield;{let{x:L,z:F,r:G}=St.helipad;e.add("ground","cyl","#55585a",L,.2,F,G*2,.06,G*2);for(let[it,lt,K]of[[-3,1,8],[3,1,8],[0,6,1]])e.box("ground",je.lane,L+it,.27,F,lt,.02,K)}{let L=St.park;for(let F=0;F<30;F++){let G=n.range(L.x0+5,L.x1-5),it=n.range(L.z0+5,L.z1-5);ce?F%3?El(e,n,G,it,n.range(.9,1.2)):Bd(e,n,G,it,n.range(1,1.7)):gd(e,je,n,G,it,n.range(1,1.6))}}for(let L of St.lots)for(let F=0;F*3+3<L.x1-L.x0;F++)n()<.8&&s.push({x:L.x0+2+F*3,z:(L.z0+L.z1)/2+(F%2?5:-5),ry:F%2?0:Math.PI});let b=[[-400,-330],[-320,-270],[-260,-211],...l.map(([L,F])=>[L+5,F-5]),[211,260],[270,320],[330,400]],v=[[-400,-340],[-330,-275],[-265,-211],...c.slice(0,4).map(([L,F])=>[L+5,F-5]),[84,111],[152,205],[215,270],[280,340]];for(let[L,F]of b)for(let[G,it]of v){if(L>-u-1&&F<u+1&&G>-u-1&&it<116)continue;let lt=Math.abs((L+F)/2)>u&&G>-200&&G<116;for(let K=pu(L);K<F-9;){let vt=12+Math.floor(n()*6)*3;F-K-vt<12&&(vt=Gd(F)-K);let V=it-G>42&&n()<.7?pu(G+(it-G)*n.range(.35,.65)):0;for(let[ut,ht]of V?[[pu(G),V-3],[V+3,Gd(it)]]:[[pu(G),Gd(it)]])if(n()<.9){let Mt=Math.floor(n()*3)*3,$t=ce?1+(n()<.3):G>140?1+Math.floor(n()*2):lt?1+Math.floor(n()*3):2+Math.floor(n()*n()*7);y(K,K+vt,ut+(n()<.5?Mt:0),ht,$t,{plain:!0,roof:n.pick(["#1c2024","#23262a","#171b1f","#282725"])})}K+=vt+(n()<.35?6:3)}}yield,i1(e,je,m);let E=[m.x,40.6,m.z];for(let L=0;L<18;L++){let F=L/18*6.283;Math.abs(Math.cos(F))>.94||Math.abs(Math.sin(F))>.94||(ce?El(e,n,m.x+Math.cos(F)*27,m.z+Math.sin(F)*27,1.1):gd(e,je,n,m.x+Math.cos(F)*27,m.z+Math.sin(F)*27,1))}let w=(L,F,G)=>{let it=[];Mg(e,je,L,F,G,!0,it),r.push({p:it[0],circ:Vd(L,F),foot:[L,F]})};for(let[L,F]of o)for(let G=-178,it=0;G<112;G+=27,it++)if(!Wo(G,a,3)){let lt=it%2?1:-1;w(L+lt*(F+.8),G,-lt*Math.PI/2)}for(let[L,F]of a)for(let G=-178,it=0;G<182;G+=27,it++)if(!Wo(G,o,3)){let lt=it%2?1:-1;w(G,L+lt*(F+.8),lt>0?Math.PI:0)}for(let L=-178;L<182;L+=22)Wo(L,o,2)||w(L,115,Math.PI);for(let L=0;L<150&&s.length<100;L++){let F=n()<.5,[G,it]=n.pick(F?o:a),lt=n.range(-176,F?106:176),K=n.pick([-1,1])*(it-1.2);if(Wo(lt,F?a:o,7)||f.some(ut=>Math.hypot((F?G:lt)-ut.x,(F?lt:G)-ut.z)<34))continue;let vt=F?G+K:lt,V=F?lt:G+K;Math.hypot(vt-m.x,V-m.z)<30||s.some(ut=>Math.hypot(ut.x-vt,ut.z-V)<6)||s.push({x:vt,z:V,ry:(F?0:Math.PI/2)+n.range(-.1,.1)})}for(let[L,F,G]of St.BLOCKED)r1(e,n,L,F,G);for(let[L,F,G,it]of St.fences)s1(e,je,n,L,F,G,it);let _=(L,F)=>Math.abs(L)<u+1&&F>-u-1&&F<146;yield;let M=ce?l1(e,r):null;ce&&(c1(e),u1(d)),yield;let C=L3(i,e,(L,F,G,it)=>L==="tower"?vl:Math.hypot(F-m.x,it-m.z)<8&&G>30?vl:_(F,it)?Vd(F,it):fd),P=r.map(({p:L,circ:F})=>({p:L,circ:F,c:"#ff9d45",k:L[1]>5?290:90,r:34,...L[1]>5?{to:[L[0],0,L[2]],ang:1.2,pen:.7}:{}}));f.forEach((L,F)=>{let[G,it]=L.d;for(let lt of[-1,1]){let K=L.half+3.5,vt=L.x-it*lt*K+G*1.5,V=L.z+G*lt*K+it*1.5;P.push({p:[vt,6,V],circ:ud+F,c:"#dfeaff",k:900,r:62,to:[vt+G*20+it*lt*6,0,V+it*20-G*lt*6],ang:.8,pen:.65}),P.push({p:[vt,9,V],circ:ud+F,c:"#dfeaff",k:2400,r:95,to:[L.x+G*46,0,L.z+it*46],ang:.42,pen:.8})}});for(let[L,F]of[[0,13],[0,-13],[14,0],[-14,0]])P.push({p:[m.x+L,14,m.z+F],circ:vl,c:"#ffd9a0",k:420,r:60});yield;let R=ce?{power:new Float32Array(Vo).fill(1),set(L,F){this.power[L]=F},flush(){}}:vg(P,St.zoneAt),A=yg(r.filter(L=>L.p[1]>5));ce||i.add(A);let z=_g([...r.map(({p:L,circ:F})=>({p:L,circ:F,c:"#ff9d45",k:.55,w:.9,l:3.6})),...r.filter(L=>L.p[2]>112).map(({p:L,circ:F})=>({p:[L[0],L[1]+3,L[2]],circ:F,c:"#ff9d45",k:.9,w:1.2,l:7})),{p:E,circ:vl,c:"#fff0c8",k:1.1,w:3,l:12}]);ce||i.add(z),yield;{let F=new Uint8Array(409600).fill(0);for(let it=0;it<640;it++)for(let lt=0;lt<640;lt++){let K=St.cellOf(lt-320,it-320);F[it*640+lt]=St.grid.walk[K]||Math.hypot(lt-320-m.x,it-320-m.z)<m.r+2?255:0}for(let it of St.buildings)for(let lt=Math.max(0,Math.floor(it.z0+320));lt<it.z1+320;lt++)F.fill(0,lt*640+Math.floor(it.x0+320),lt*640+Math.floor(it.x1+320));let G=new an(F,640,640,cr);G.magFilter=G.minFilter=Be,G.unpackAlignment=1,G.needsUpdate=!0,Ue.tWalk.value=G}let I=f.map(L=>{let F=Yg(L.half*2+8),G=F.userData;for(let it of["broken","hurt","ok"])G.setState(it);return F.position.set(L.x+L.d[0]*.7,0,L.z+L.d[1]*.7),F.rotation.y=Math.atan2(L.d[0],L.d[1]),i.add(F),F.traverse(it=>{it.castShadow=ce&&!!it.isMesh&&!it.material.transparent}),F}),D=St.zones.map(L=>{let F=$g();return F.position.set(L.relay[0],xs(...L.relay),L.relay[1]),i.add(F),F.traverse(G=>{G.castShadow=ce&&!!G.isMesh&&!G.material.transparent}),F}),B=Zg(15.5,.2);B.position.set(m.x,0,m.z),B.traverse(L=>{L.castShadow=!1}),i.add(B);let O=N3(i,s,n);return{market:ce?h1(i,M):null,power:R,gates:I,relays:D,mark:B,beacon:E,cones:A,wetLights:z,fleet:O,tris:C,lamps:r}}function N3(i,t,e){let n=new Si({cyl:"cyl6"});o1(n);let r=t.length,s=Object.keys(n.parts).map(u=>{let f=new yi(n.geometry(u),Je[u],r);return f.receiveShadow=!0,f.castShadow=ce,f.frustumCulled=!1,i.add(f),[u,f]}),o=new Pt,a=new tn,l=u=>{let f=t[u];a.position.set(f.x,f.y,f.z),a.rotation.set(0,f.ry,f.tilt),a.scale.set(1,f.flat,1),a.updateMatrix();for(let[,m]of s)m.setMatrixAt(u,a.matrix),m.instanceMatrix.needsUpdate=!0};t.forEach((u,f)=>{u.y=xs(u.x,u.z),u.tilt=0,u.flat=1,s.find(m=>m[0]==="metal")[1].setColorAt(f,o.set(e.pick(je.cars))),l(f)});let c=null,h=()=>{if(c)return c;c=new Map;for(let u of t)for(let f=Math.floor((u.x-3)/8);f<=Math.floor((u.x+3)/8);f++)for(let m=Math.floor((u.z-3)/8);m<=Math.floor((u.z+3)/8);m++){let x=f*1e3+m;c.has(x)?c.get(x).push(u):c.set(x,[u])}return c};return{list:t,shove(u,f,m){let x=!1;for(let p=0;p<r;p++){let d=t[p],g=d.x-u,y=d.z-f,b=m+1.5,v=g*g+y*y;if(v>b*b||d.flat<1)continue;let E=Math.sqrt(v)||.01,w=b-E,_=d.x+g/E*w,M=d.z+y/E*w;St.unitFree(_,M,1.2)&&!d.stuck?(d.x=_,d.z=M,d.ry+=(g*Math.cos(d.ry)-y*Math.sin(d.ry)>0?1:-1)*w*.18,d.y=xs(_,M)):(d.stuck=!0,d.flat=.42,d.tilt=.07,x=!0),c=null,l(p)}return x},solid(u,f){let m=h().get(Math.floor(u/8)*1e3+Math.floor(f/8));if(m)for(let x of m){let p=u-x.x,d=f-x.z,g=Math.sin(x.ry),y=Math.cos(x.ry);if(Math.abs(p*y-d*g)<1.1&&Math.abs(p*g+d*y)<2.4)return!0}return!1}}}var Al={high:{px:37e5,aa:4,bloom:!0,dust:1,shadow:4096,cast:!0,moon:!0,sunGap:.3},mid:{px:21e5,aa:2,bloom:!0,dust:.6,shadow:4096,cast:!0,moon:!0,sunGap:.3},pad:{px:15e5,aa:2,bloom:!1,dust:.3,shadow:1024,cast:!1,moon:!1,sunGap:2},low:{px:1e6,aa:0,bloom:!1,dust:.3,shadow:1024,cast:!1,moon:!1,sunGap:2}},p1=30,Tl=Math.tan(p1*Math.PI/360),Wd=55*Math.PI/180,U3=64*Math.PI/180;function m1(i){let t=Al[i],e=1,n=1,r=1,s=new sl({antialias:!1,powerPreference:"high-performance"});s.shadowMap.enabled=!0,s.shadowMap.type=hs,s.domElement.id="view",document.body.prepend(s.domElement),s.info.autoReset=!1;let o=new Di,a=new qn(p1,1,20,900);a.layers.enable(1);let l=new Kh(s,new on(4,4,{type:en,samples:t.aa}));l.addPass(new Jh(o,a));let c=new Bo(new se(4,4),.2,.6,1.15),h=c.setSize.bind(c);c.setSize=(C,P)=>h(C/2,P/2),c.enabled=t.bloom,l.addPass(c);let u={ex:{value:1.5},vg:{value:.85},hurt:{value:0},day:{value:0},sat:{value:.92},tDiffuse:{value:null}},f=new ko(new be({uniforms:u,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float ex,vg,hurt,day,sat;varying vec2 vUv;float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec2 q=vUv-.5;vec3 c=texture2D(tDiffuse,vUv).rgb*ex;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c+=vec3(-.0015,.0006,.0045)*(1.-l)*(1.-day);c*=1.-dot(q,q)*vg;c=mix(c,vec3(.42,.02,.01)*(l+.12),hurt*smoothstep(.12,.55,dot(q,q)*1.6));c=clamp(c,0.,1.);
      c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));c+=(hash(vUv*991.)-.5)*.022;gl_FragColor=vec4(c,1.);}`}));f.uniforms=f.material.uniforms=u,l.addPass(f);function m(){n=innerWidth,r=innerHeight;let C=Math.min(devicePixelRatio,Math.sqrt(t.px/(n*r)))*e;s.setPixelRatio(C),s.setSize(n,r),l.setPixelRatio(C),l.setSize(n,r),a.aspect=n/r,a.updateProjectionMatrix(),x.fit()}let x={x:0,z:0,d:200,zoom:1,map:0,wantMap:!1,base:190,shake:0,pitch:Wd,focus:new q,radius:60,fit(){let C=10.4*Math.pow(r/1080,.4)*(t.dprHint??1);this.base=r/(2*Tl*C),this.whole=Math.max(430/(2*Tl),470/(2*Tl*(n/r)))*.99},update(C,P,R,A){let z=A?1:1-Math.exp(-C*5.5);this.x+=(P-this.x)*z,this.z+=(R-this.z)*z;let I=A?1:1-Math.exp(-C*5);this.map+=((this.wantMap?1:0)-this.map)*I,this.map<.002&&(this.map=0);let D=this.map*this.map*(3-2*this.map),B=this.base*this.zoom,O=B*Math.pow(this.whole/B,D),st=Wd+(U3-Wd)*D,L=this.x*(1-D),F=this.z*(1-D)+-24*D;this.d+=(O-this.d)*(A?1:1-Math.exp(-C*10)),this.map>0&&(this.d=O),this.shake=Math.max(0,this.shake-C*2.2);let G=this.shake*this.shake*.9,it=performance.now()*.05;this.focus.set(L,0,F),a.position.set(L+Math.sin(it*1.3)*G,Math.sin(st)*this.d+Math.cos(it)*G,F+Math.cos(st)*this.d),a.lookAt(L,0,F),a.near=Math.max(8,this.d-170-200*D),a.far=this.d+420+500*D,a.updateProjectionMatrix(),a.updateMatrixWorld(),a.userData.px=2*Tl/s.domElement.height,this.radius=this.d*Tl*1.3}},p=[],d=new tn,g=[],y=new or,b=new ae,v=new kn;d.matrixAutoUpdate=!1,d.name="still",o.add(d),d.updateMatrixWorld=()=>{for(let C of d.children)C.isGroup&&E.has(C)&&C.updateMatrixWorld()};let E=new Set;function w(C,P=0,R=!1){C.updateWorldMatrix(!0,!1),C.updateMatrixWorld(!0),!P&&!C.geometry.boundingSphere&&C.geometry.computeBoundingSphere();let A=P?new q().setFromMatrixPosition(C.matrixWorld):C.geometry.boundingSphere.center.clone().applyMatrix4(C.matrixWorld);p.push({o:C,x:A.x,y:A.y,z:A.z,r:P||C.geometry.boundingSphere.radius*C.matrixWorld.getMaxScaleOnAxis()}),o.remove(C),C.parent=d,R?E.add(C):C.traverse(z=>{z.isSkinnedMesh&&!z.skeleton.fixed&&(z.skeleton.update(),z.skeleton.fixed=!0,z.skeleton.update=()=>{})})}function _(){let C=s.shadowMap.needsUpdate,P=l.passes[0].camera;y.setFromProjectionMatrix(b.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse));let R=0;for(let A of p)v.center.set(A.x,A.y,A.z),v.radius=A.r,(C||y.intersectsSphere(v))&&(g[R++]=A.o);g.length=R,d.children=g}let M=new q;return{renderer:s,scene:o,camera:a,composer:l,look:u,rig:x,resize:m,tiers:Al,get W(){return n},get H(){return r},get tier(){return t},bloom:c,setScale(C){e=C,m()},get scale(){return e},setTier(C){t=Al[C],c.enabled=t.bloom,this.setSamples(t.aa),m()},setSamples(C){for(let P of[l.renderTarget1,l.renderTarget2])P.samples!==C&&(P.samples=C,P.dispose())},get samples(){return l.renderTarget1.samples},ground(C,P,R){M.set(C/n*2-1,1-P/r*2,.5).unproject(a).sub(a.position);let A=(.3-a.position.y)/Math.min(-.05,M.y);return R.x=a.position.x+M.x*A,R.z=a.position.z+M.z*A,R},keep:w,render(){s.info.reset(),_(),l.render(),s.shadowMap.needsUpdate=!1},census(){let C={},P={},R=D=>{for(let B=D;B;B=B.parent)if(B.name)return B.name;return""},A=s.renderBufferDirect;s.renderBufferDirect=function(D,B,O,st,L,F){let G=s.info.render,it=G.calls,lt=G.triangles;A.call(s,D,B,O,st,L,F);let K=[D===a?"scene":D.isOrthographicCamera?"pass":"other",R(L),L.isInstancedMesh?"Instanced"+L.count:L.type,st.name||st.type+st.id,O.type==="InstancedBufferGeometry"?"inst":""].join(" "),vt=C[K]??={calls:0,tris:0,objs:new Set};vt.calls+=G.calls-it,vt.tris+=G.triangles-lt,vt.objs.add(L.id)},this.render(),s.renderBufferDirect=A;let z=0,I=0;for(let D of o.children){let B=0,O=0;D.traverse(()=>B++),D.traverseVisible(()=>O++),z+=B,I+=O;let st=`${D.name||D.type}${D.children.length?"+"+D.children.length:""}`,L=P[st]??={of:0,nodes:0,visited:0};L.of++,L.nodes+=B,L.visited+=O}return{calls:Object.entries(C).map(([D,B])=>({k:D,calls:B.calls,tris:B.tris,objs:B.objs.size})).sort((D,B)=>B.calls-D.calls),nodes:z,visited:I,graph:Object.entries(P).sort((D,B)=>B[1].nodes-D[1].nodes).slice(0,14),particles:(()=>{let D=0;return o.traverse(B=>{let O=B.geometry?.attributes,st=O?.a0?.data;if(!O?.a3||st?.stride!==16)return;let L=B.material.uniforms.uT.value,F=st.array;for(let G=0;G<F.length;G+=16)F[G+3]>=0&&L>=F[G+3]&&L<F[G+3]+F[G+7]&&D++}),D})(),programs:s.info.programs.length,textures:s.info.memory.textures,geometries:s.info.memory.geometries}}}}var Or=Ti.time!=="day",g1=i=>i.map(t=>t.toFixed(1)).join(),Rl=Or?`uniform vec3 uAmb;uniform sampler3D tVC;uniform sampler2D tLamp,tDyn;uniform vec4 uLB,uDB;
  vec3 air(vec3 p){vec2 pw=texture(tLamp,(p.xz-uLB.xy)*uLB.zw).rg*2.;vec3 L=uAmb*mix(.4,1.,min(pw.g,1.)),q=(p-vec3(${g1(Mn.min)}))/vec3(${g1(Mn.size)});
  if(q.x>0.&&q.z>0.&&q.x<1.&&q.z<1.)L+=texture(tVC,vec3(q.x,clamp(q.y,.03,.97),q.z)).rgb*pw.r*.6*(1.-smoothstep(.9,1.6,q.y));
  return L+min(texture(tDyn,(p.xz-uDB.xy)*uDB.zw).rgb*.6*exp(-max(p.y,0.)*.07),vec3(2.6));}`:"uniform vec3 uAmb;vec3 air(vec3 p){return uAmb;}",qd={value:new Pt},x1={value:null},Xs=null,zr=null,qo=()=>Or?{uAmb:qd,tVC:x1,tLamp:Ue.tLamp,tDyn:Ue.tDyn,uLB:Ue.uLB,uDB:Ue.uDB}:{uAmb:qd};function v1(i){if(Or&&(x1.value=Ho.tVC?.value??null),!Xs)for(let o of i.children)o.isHemisphereLight&&(Xs=o),o.isDirectionalLight&&(zr=o);if(!Xs)return;let t=Or?2.2:1,e=Xs.intensity*.8*t,n=zr?zr.intensity*.5*t:0,r=qd.value;r.setRGB(Xs.color.r*e+(zr?zr.color.r*n:0),Xs.color.g*e+(zr?zr.color.g*n:0),Xs.color.b*e+(zr?zr.color.b*n:0));let s=(r.r+r.g+r.b)/3;r.setRGB((r.r+s)/2,(r.g+s)/2,(r.b+s)/2)}var F3=[-1,-1,0,1,-1,0,1,1,0,-1,1,0],Yo=()=>{let i=new un;return i.setAttribute("position",new ue(F3,3)),i.setIndex([0,1,2,0,2,3]),i},vs={transparent:!0,side:Fe,depthWrite:!1,blending:ar,blendSrc:Zi,blendDst:Dr},y1=[.5,.72,.9,1],Xo=class{constructor(t,e){this.max=this.cap=t,this.n=e,this.a=new Float32Array(t*e);for(let n=3;n<this.a.length;n+=e)this.a[n]=-1e6;this.b=new Mi(this.a,e),this.b.setUsage(Ki),this.ends=new Float64Array(t),this.rank=new Uint8Array(t),this.at=0,this.live=0,this.peak=0,this.lo=t,this.hi=-1,this.dropped=0,this.used=0}attrs(t,...e){let n=0;return e.forEach((r,s)=>{t.setAttribute("a"+s,new vi(this.b,r,n)),n+=r}),this.g=t,t.instanceCount=0,t}room(t){return this.live<this.cap*y1[t]}take(t,e,n=1){let r=this.at;if(this.live>=this.cap*y1[n]){if(n<3)return this.dropped++,-1;let s=-1,o=3;for(let a=0;a<64;a++){let l=(this.at+a*7)%this.cap;this.rank[l]<o&&(o=this.rank[l],s=l)}if(s<0)return-1;r=s,this.at=(s+1)%this.cap}else{for(;r<this.max&&this.ends[r]>t;)r++;if(r>=this.max){for(r=0;r<this.max&&this.ends[r]>t;)r++;if(r>=this.max)return-1}this.at=r+1,this.live++}return this.ends[r]=e,this.rank[r]=n,r<this.lo&&(this.lo=r),r>this.hi&&(this.hi=r),r>=this.used&&(this.used=r+1),r*this.n}flush(t){let e=0,n=0,r=this.ends;for(let s=0,o=this.used;s<o;s++)r[s]>t&&(e++,n=s+1);if(this.live=e,e>this.peak&&(this.peak=e),this.used=n,this.at=0,this.g.instanceCount=n,this.hi>=this.lo){let s=this.lo*this.n,o=(this.hi+1)*this.n;for(let a of this.b.updateRanges)s=Math.min(s,a.start),o=Math.max(o,a.start+a.count);this.b.clearUpdateRanges(),this.b.addUpdateRange(s,o-s),this.b.needsUpdate=!0,this.lo=this.max,this.hi=-1}}clear(){this.ends.fill(0),this.live=this.used=0}};var Ys=nn(311),$d=Math.PI*2,z3=0,O3=2,_1=5,b1=6,Xd={high:400,mid:250,low:120},k3=.22,Yd=2.5;function B3(){let t=document.createElement("canvas");t.width=512,t.height=256;let e=t.getContext("2d"),n=e.createImageData(512,256),r=n.data,s=(u,f)=>{let m=Math.sin(u*127.1+f*311.7)*43758.5453;return m-Math.floor(m)},o=(u,f)=>{let m=Math.floor(u),x=Math.floor(f),p=u-m,d=f-x,g=p*p*(3-2*p),y=d*d*(3-2*d);return(s(m,x)*(1-g)+s(m+1,x)*g)*(1-y)+(s(m,x+1)*(1-g)+s(m+1,x+1)*g)*y},a=(u,f)=>o(u,f)*.5+o(u*2.1,f*2.1)*.27+o(u*4.3,f*4.3)*.15+o(u*9,f*9)*.08,l=(u,f,m)=>{let x=Math.min(1,Math.max(0,(m-u)/(f-u)));return x*x*(3-2*x)},c=Array.from({length:11},(u,f)=>[-.86+f*.172+(s(f,3)-.5)*.08,(s(f,9)-.5)*.7,.05+s(f,5)*.045]);for(let u=0;u<2;u++)for(let f=0;f<4;f++){let m=f+u*4,x=m*13.7;for(let p=0;p<128;p++)for(let d=0;d<128;d++){let g=(d+.5)/128*2-1,y=(p+.5)/128*2-1,b=Math.hypot(g,y),v=Math.atan2(y,g),E=a(g*3+x,y*3+x),w=a(g*13+x,y*13),_=a(Math.cos(v)*5+x,Math.sin(v)*5+3),M=1-l(.88,1,Math.max(Math.abs(g),Math.abs(y))),C=.03,P=0;if(m<2)P=l(1.02,.18,b+(E-.5)*.7+(_-.5)*.7)*.93,C=.018+.05*l(.3,.9,b)+.035*w;else if(m<4){let A=b+(E-.5)*.24+(_-.5)*.12,z=l(.5,.4,A),I=l(.36,.5,A)*l(.74,.56,A),D=(g*.55-y*.83)/Math.max(b,.05),B=l(.62,.7,w)*l(1,.55,b);C=.02+z*(.05*Math.max(0,-D)+.02*E)+I*(.026+.022*D+.05*(w-.5))+B*.022,P=Math.max(z,I*.95,B*.8,l(.95,.4,A)*.5)}else if(m===_1)for(let A of c){let z=Math.hypot(g-A[0],y-A[1])/A[2]+(w-.5)*.7,I=l(1,.7,z),D=l(.8,1.1,z)*l(1.9,1.3,z);I>P&&(P=I,C=.02),D*.75>P&&(P=D*.75,C=.07)}let R=((u*128+p)*128*4+f*128+d)*4;r[R]=r[R+1]=r[R+2]=255*Math.sqrt(Math.min(1,Math.max(0,C))),r[R+3]=255*Math.min(1,Math.max(0,P*M))}}e.putImageData(n,0,0);for(let u=b1;u<8;u++)for(let f=0;f<22;f++){let m=(u-4)*128+64+(s(f,u)+s(f,u+9)-1)*128*.42,x=128*1.5+(s(f,u+4)+s(f,u+5)-1)*128*.42;e.save(),e.translate(m,x),e.rotate(s(f,7+u)*$d),e.scale(128/256,128/256),e.fillStyle="#b4b4b4",e.fillRect(-9,-2.6,18,5.2),e.fillStyle="#ffffff",e.fillRect(-9,-2.6,14,1.8),e.fillStyle="#4a4a4a",e.fillRect(7,-2.6,3,5.2),e.restore()}let h=new Cr(t);return h.premultiplyAlpha=!1,h.anisotropy=4,h}function M1(i){let t=Xd.high,e=new Float32Array(t*12),n=new Mi(e,12),r=new un;n.setUsage(Ki),r.setAttribute("position",new ue([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),r.setIndex([0,2,1,0,3,2]),["a0","a1","a2"].forEach((x,p)=>r.setAttribute(x,new vi(n,4,p*4)));let s={value:0},o=new Ee(r,new be({...vs,uniforms:{uT:s,map:{value:B3()},...qo()},vertexShader:`attribute vec4 a0,a1,a2;uniform float uT;varying vec2 q,uv2;varying vec3 L;varying vec4 k;${Rl}
      void main(){float age=uT-a1.w,out_=clamp((a2.y-uT)/${Yd.toFixed(1)},0.,1.);if(age<0.||out_<=0.||a1.x<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
      float s=sin(a0.w),c=cos(a0.w);vec2 p=position.xz*a1.xy;vec3 w=vec3(a0.x+p.x*c+p.y*s,a0.y+.03,a0.z-p.x*s+p.y*c);L=air(w)*.3183;q=position.xz;uv2=(vec2(mod(a1.z,4.),floor(a1.z/4.))+vec2(q.x*.5+.5,q.y*.5+.5))*vec2(.25,.5);uv2.y=1.-uv2.y;
      k=vec4(a2.x*out_*smoothstep(0.,.08,age),a2.z*exp(-age*.75),a2.w,0.);vec4 m=viewMatrix*vec4(w,1.);m.xyz+=normalize(-m.xyz)*.3;gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec2 q,uv2;varying vec3 L;varying vec4 k;uniform sampler2D map;void main(){vec4 t=texture2D(map,uv2);float l=t.r*t.r,a=t.a*k.x;vec3 c=mix(vec3(1.,.97,.92),vec3(.95,.62,.22)*1.6,k.z)*l*L*${ce?"1.6":"2.2"};float e=k.y*t.a*smoothstep(.05,.012,l)*(1.-dot(q,q));gl_FragColor=vec4(c*a+vec3(1.5,.34,.05)*e*e,a);}`}));o.frustumCulled=!1,o.layers.set(1),o.renderOrder=1,o.name="fx",o.visible=!1,i.add(o);let a=t,l=0,c=0,h=!1,u=[0,0],f=x=>{let p=Math.round(a*k3);return x?[a-p,p]:[0,a-p]};function m(x,p,d,g,y,b,v,E,w=0,_=0){let[M,C]=f(x),P=M+u[x]%C,R=P*12;u[x]=(u[x]+1)%C,e[R]=p,e[R+1]=xs(p,d),e[R+2]=d,e[R+3]=g,e[R+4]=y,e[R+5]=b,e[R+6]=v,e[R+7]=l,e[R+8]=E,e[R+9]=1e9,e[R+10]=w,e[R+11]=_;let A=M+(u[x]+5)%C,z=A*12;e[z+4]>0&&e[z+9]>l+Yd&&(e[z+9]=l+Yd),h=!0}return{mesh:o,scorch:(x,p,d)=>m(0,x,p,Ys()*$d,d,d*(.85+Ys()*.3),z3+(Ys()<.5?0:1),.9,d>3?.9:.4),crater:(x,p,d)=>m(0,x,p,(Ys()-.5)*.9,d,d,O3+(Ys()<.5?0:1),1,1.1),pits:(x,p,d,g,y,b=.9)=>m(0,x,p,Math.atan2(-g,d),y/2,b,_1,.95,.5),casings:(x,p,d=1.3)=>m(1,x,p,Ys()*$d,d,d,b1+(Ys()<.5?0:1),1,0,1),quality(x){let p=Xd[x]??Xd.low;if(p!==a){a=p;for(let d=p;d<t;d++)e[d*12+4]=0;u[0]=u[1]=0,h=!0}},update(x){if(l=s.value=x,!h)return;h=!1,n.needsUpdate=!0,c=0;let p=0;for(let d=0;d<a;d++)e[d*12+4]>0&&(p=d+1,e[d*12+9]>x&&c++);r.instanceCount=p,o.visible=p>0},count:()=>c,clear(){e.fill(0),u[0]=u[1]=0,h=!0}}}var H3=0;var G3=3,V3=4,mu=72,gu=40,Cl=120,xu=16;function w1(i,t,e){let n=[],r=[];for(let d=0;d<=mu;d++)if(n.push(d/mu,-1,0,d/mu,1,0),d<mu){let g=d*2;r.push(g,g+2,g+1,g+1,g+2,g+3)}let s=new un;s.setAttribute("position",new ue(n,3)),s.setIndex(r);let o=new Float32Array(Cl*xu),a=new Mi(o,xu);a.setUsage(Ki),["a0","a1","a2","a3"].forEach((d,g)=>s.setAttribute(d,new vi(a,4,g*4)));let l=new Ee(s,new be({...vs,side:Fe,uniforms:{uT:t,uPx:e},vertexShader:`attribute vec4 a0,a1,a2,a3;uniform float uT,uPx;varying vec4 c;varying vec2 q;varying vec4 k;
      void main(){float t=uT-a2.x,u=clamp(t/a2.y,0.,1.);if(a1.w<=0.||t<0.||t>a2.y){gl_Position=vec4(2.,2.,2.,1.);return;}
      float R=mix(a2.w,a0.z,u),v=position.y;vec3 w=vec3(a0.x,a3.w,a0.y);vec4 o=viewMatrix*vec4(w,1.);float px=-o.z*uPx,W=max(a2.z,px*1.1);c=a1;k=vec4(a0.w,u,0.,0.);
      if(a0.w<1.5){float an=a0.w<.5?position.x*6.28319:a3.x+(position.x*2.-1.)*a3.y;vec2 d=vec2(sin(an),cos(an));w.xz+=d*(R+v*W);q=vec2(position.x,v);if(a0.w>.5)c.a*=smoothstep(0.,.12,min(position.x,1.-position.x));}
      else if(a0.w<2.5){vec2 d=vec2(sin(a3.x),cos(a3.x));w.xz+=d*R*position.x+vec2(d.y,-d.x)*v*W;q=vec2(R*position.x,v);k.z=a3.y;}
      else{float an=position.x*6.28319,r=v*.5+.5;vec2 d=vec2(sin(an),cos(an));w.xz+=d*R*r;q=d*r;k.w=a0.x+a0.y;}
      vec4 m=viewMatrix*vec4(w,1.);m.xyz+=normalize(-m.xyz)*.35;gl_Position=projectionMatrix*m;if(a3.z>.5)gl_Position.z=-gl_Position.w*.98;}`,fragmentShader:`varying vec4 c;varying vec2 q;varying vec4 k;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
      void main(){float a=c.a;vec3 l=c.rgb;
      if(k.x<2.5){a*=1.-smoothstep(.55,1.,abs(q.y));if(k.z>0.)a*=step(.42,fract(q.x/k.z));gl_FragColor=vec4(l*a,a*${ce?".95":".6"});return;}
      float r=length(q);if(k.x<3.5){a*=1.-smoothstep(.97,1.,r);gl_FragColor=vec4(l*a,a*${ce?".8":".35"});return;}
      float e=r+(n(q*3.+k.w)-.5)*.5+(n(q*9.+k.w)-.5)*.16,s=smoothstep(0.,.07,k.y)*(1.-smoothstep(.75,1.,k.y)),b=n(q*7.+vec2(0.,k.y*9.));a*=(1.-smoothstep(.78,.86,e))*s;float rim=smoothstep(.62,.8,e);gl_FragColor=vec4(l*(.42+.55*rim+.9*smoothstep(.72,.8,b))*a,a*.86);}`}));l.frustumCulled=!1,l.layers.set(1),l.renderOrder=4,l.name="fx",i.add(l);let c=0,h=0,u=0,f=!0,m=new Float64Array(Cl);function x(d,g,y,b,v,E,w,{life:_=1,k:M=1,from:C=v,dir:P=0,half:R=0,over:A=!1,y:z=.2,delay:I=0}={}){let D=d*xu;o[D]=y,o[D+1]=b,o[D+2]=v,o[D+3]=g,o[D+4]=w[0],o[D+5]=w[1],o[D+6]=w[2],o[D+7]=M,o[D+8]=c+I,o[D+9]=_,o[D+10]=E,o[D+11]=C,o[D+12]=P,o[D+13]=R,o[D+14]=A?1:0,o[D+15]=z,m[d]=c+I+_,f=!0}let p=(...d)=>{let g=gu,y=gu;for(;g<Cl&&m[g]>c;g++)m[g]<m[y]&&(y=g);x(g<Cl?g:y,...d)};return{mesh:l,ring:(d,g,y,b,v,E)=>p(H3,d,g,y,b,v,E),pool:(d,g,y,b,v)=>p(V3,d,g,y,0,b,v),disc:(d,g,y,b,v)=>p(G3,d,g,y,0,b,v),show(d,g,y,b,v,E,w){h<gu&&(x(h,d,g,y,b,v,E,{...w,life:1e6}),h++)},update(d){c=d;for(let y=h;y<u;y++)o[y*xu+7]=0,m[y]=0,f=!0;u=h,h=0;let g=u;for(let y=gu;y<Cl;y++)m[y]>d&&(g=y+1);s.instanceCount=g,l.visible=g>0,f&&(a.needsUpdate=!0,f=!1)},clear(){o.fill(0),m.fill(0),f=!0}}}var S1=256,ze=nn(77),Pl=Math.PI*2,{sin:kr,cos:Br,sqrt:E1,max:$o,min:i4,round:T1,hypot:A1}=Math;function Qd(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=t.createImageData(256,256),n=(a,l)=>{let c=Math.sin(a*127.1+l*311.7)*43758.5453;return c-Math.floor(c)},r=(a,l)=>{let c=Math.floor(a),h=Math.floor(l),u=a-c,f=l-h,m=u*u*(3-2*u),x=f*f*(3-2*f);return(n(c,h)*(1-m)+n(c+1,h)*m)*(1-x)+(n(c,h+1)*(1-m)+n(c+1,h+1)*m)*x},s=(a,l)=>r(a,l)*.5+r(a*2.1,l*2.1)*.27+r(a*4.3,l*4.3)*.15+r(a*8.7,l*8.7)*.08;for(let a=0;a<256;a++)for(let l=0;l<256;l++){let c=(l>>7)+(a>>7)*2,h=((l&127)-63.5)/63.5,u=((a&127)-63.5)/63.5,f=s(h*2+c*9,u*2),m=s(h*2+5,u*2+c*7),x=Math.hypot(h,u)+(f-.5)*.75,p=Math.min(1,Math.max(0,(.86-x)/.7)),d=(l+a*256)*4;e.data[d]=e.data[d+1]=e.data[d+2]=255,e.data[d+3]=255*p*p*(3-2*p)*Math.min(1,.45+1.1*s(h*3.4+m*2.4+c*5,u*3.4+f*2.4))*Math.min(1,Math.max(0,(1-Math.hypot(h,u))*6))}t.putImageData(e,0,0);let o=new Cr(i);return o.premultiplyAlpha=!1,o}var W3=0,q3=1,Zo=2,X3=3,R1=5;var dr=9,C1=10,Y3=11,$3=12,P1=13;var Zd={high:{parts:1500,trac:256,trail:600,cols:6,k:1,seg:12,bits:300},mid:{parts:900,trac:160,trail:350,cols:4,k:.62,seg:9,bits:160},low:{parts:400,trac:96,trail:160,cols:2,k:.34,seg:5,bits:60}},I1=[1.5,-.7],D1="vec2(1.5,-.7)",Z3="float hi=max(max(c.r,c.g),max(c.b,.001)),pa=clamp(hi*2.6,.3,1.);",[Kd,Jd,jd]=ce?[.46,.37,.26]:[.34,.33,.33];function L1(i,{dust:t=1}={}){let e={value:0},n={value:.001},r={value:new q(0,0,0)},s=M1(i),o=w1(i,e,n),a=Zd.high,l="",c=0,h=0,u=new Xo(1500,16),f=u.attrs(Yo(),4,4,4,4),m=new Ee(f,new be({...vs,uniforms:{uT:e,uPx:n,uMe:r,map:{value:Qd()},...qo()},vertexShader:`attribute vec4 a0,a1,a2,a3;uniform float uT,uPx;varying vec2 q,uv2;varying vec3 c,L;varying float u,T;${Rl}
      float h(float x){return fract(sin(x*78.233)*43758.5453);}
      void main(){float t=uT-a0.w,life=a1.w;T=a2.z;if(t<0.||t>life){gl_Position=vec4(2.,2.,2.,1.);return;}
      u=t/life;c=a3.rgb;q=position.xy;L=vec3(0.);float drag=a3.w;vec3 v=a1.xyz,p=a0.xyz+v*(drag>0.?(1.-exp(-drag*t))/drag:t);p.y+=.5*a2.w*t*t;
      float s=mix(a2.x,a2.y,1.-(1.-u)*(1.-u)),sd=h(a0.x+a0.z*1.7+a0.w);uv2=(position.xy*.5+.5)*.5+vec2(floor(sd*2.),floor(h(sd)*2.))*.5;
      if(T>.5&&T<1.5||T>8.5&&T<11.5||T>12.5){if(T<11.5||T>12.5&&T<13.5)p.xz+=${D1}*t*u;p.y=max(p.y,.1);L=air(p)*.3183;L/=1.+.22*max(L.r,max(L.g,L.b));}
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
        if(y<u){float s=(u-y)/u,w=mix(.40,.04,s*s),k=smoothstep(w,w*.3,X)*(1.-s);gl_FragColor=vec4(mix(vec3(2.6,.62,.08),vec3(4.6,3.3,1.7),smoothstep(.75,.1,s)*smoothstep(w,0.,X))*k,k*${ce?".6":".2"});return;}
        float s=(y-u)/(1.-u),n=clamp((s-.70)/.30,0.,1.),h=.44*(1.-pow(n,1.7)),fin=mix(1.,.40,smoothstep(.0,.26,s)),H=max(h,s<.26?fin:0.),a=1.-smoothstep(H-e,H+e*.3,X);if(a<=.01){gl_FragColor=vec4(0.);return;}
        float x=clamp(q.x/max(h,.05),-1.,1.),body=1.-smoothstep(h-e,h+e*.3,X),sh=.45+.75*sqrt(max(1.-x*x,0.))-.35*x,band=step(.52,s)*step(s,.63);vec3 al=mix(vec3(.05),mix(vec3(.062,.066,.062),vec3(.02),step(.70,s)),body);
        vec3 k=al*(L*1.2+${Or?".16":".6"})*sh+c*band*body*${Or?".26":".8"}*sh+vec3(.085,.10,.12)*${Or?"1.":".4"}*body*smoothstep(-.35,-.85,x)*(1.-n*.6)+vec3(.7,.2,.03)*smoothstep(.07,0.,s)*step(X,.6);gl_FragColor=vec4(k*a,a);}
      void paint(){float r=dot(q,q),f=max(1.-u,0.);
      if(T<.5){float d=texture2D(map,uv2).a,ht=clamp(d*1.5+f*.8-.62,0.,1.),a=smoothstep(u*.62,u*.62+.34,d)*smoothstep(0.,.3,f)*min(1.,u*14.+.2);gl_FragColor=vec4(heat(ht)*c*a,a*.45);return;}
      if(T<1.5){float d=texture2D(map,uv2).a,a=d*smoothstep(0.,.10,u)*f*sqrt(f);vec3 s=L*${ce?".17":".085"}*lit(d);gl_FragColor=vec4((s+c*(1.-smoothstep(0.,.35,u)))*a,a*.9);return;}
      if(T>12.5){float d=texture2D(map,uv2).a,h1=clamp(1.-u/max(c.r,.001),0.,1.),ht=clamp(d*1.15+h1*1.5-1.05,0.,1.),k=smoothstep(.0,.22,ht);
        float a=smoothstep(.02+u*.26,.34+u*.42,d)*min(1.,.35+u*30.)*(1.-smoothstep(.45,1.,u));gl_FragColor=vec4(mix(L*c.g*lit(d),heat(ht)*c.b,k)*a,a*mix(.94,.88,k));return;}
      if(T<2.5){float k=max(1.-r,0.);k*=k;gl_FragColor=vec4(c*k*k*f*f,0.);return;}
      if(T<3.5){gl_FragColor=vec4(c*max(1.-q.x*q.x,0.)*f,0.);return;}
      if(T<5.5){float s=sqrt(r);float k=smoothstep(.72,.96,s)*(1.-smoothstep(.96,1.,s));${ce?Z3+"k*=f*f*pa*.8;gl_FragColor=vec4(c/hi*k,k*.8);return;":"gl_FragColor=vec4(c*k*f*f,0.);return;"}}
      if(T>6.5&&T<7.5){vec2 b=abs(q);float w=fwidth(q.x)*1.1,e=min(max(b.x-.28,b.y-.9),max(b.x-.9,b.y-.28)),k=(1.-smoothstep(-w*.5,w*.5,e))*smoothstep(0.,.18,u)*smoothstep(0.,.5,f);gl_FragColor=vec4(c*k,k*.8);return;}      // a wounded man being looked after: a small plus sign, upright
      if(T<6.5){float s=sqrt(r);if(s>1.)discard;gl_FragColor=vec4(c*(pow(1.-s,2.)+1.6*exp(-r*18.)),0.);return;}
      if(T<8.5){float k=max(1.-r,0.);gl_FragColor=vec4(c*k*k*k*sin(min(u*8.,1.)*1.57)*f,0.);return;}
      if(T<9.5){float d=texture2D(map,uv2).a,a=d*smoothstep(0.,.14,u)*f*.5;gl_FragColor=vec4(${Or?"c*L*lit(d)*.62":"c*(.66+.5*smoothstep(-.7,.8,q.y-q.x*.4))"}*a,a);return;}
      if(T<10.5){float s=sqrt(r),an=atan(q.y,q.x),n=texture2D(map,vec2(an*.32,s*.5+.1)).a*.6+texture2D(map,q*.42+.5).a*.7;float k=smoothstep(.30,.92,s)*(1.-smoothstep(.88,1.,s+(n-.5)*.16))*smoothstep(.34,.80,n)*f*sqrt(f);k=min(k,.55);gl_FragColor=vec4(c*L*${ce?"1.":"1.3"}*k,k*.9);return;}
      if(T<11.5){float y=q.y*.5+.5,n=texture2D(map,vec2(q.x*.22+.25,y*.42-u*.25)+floor(uv2*2.)*.5).a,w=1.-smoothstep(.25,1.,abs(q.x)),a=smoothstep(.10+u*.35,.55+u*.3,n*w*(.6+.6*y)*(1.-smoothstep(.55,1.,y)))*(1.-smoothstep(.55,1.,u));
        vec3 k=c*L*(.7+.7*n)+vec3(1.9,.55,.09)*max(0.,1.-u*4.5)*(1.-y*.6);gl_FragColor=vec4(k*a,a*.92);return;}
      vec2 p=q*vec2(1.,1.);vec2 b=abs(p-vec2(0.,-.12))-vec2(.17,.40);float o=length(max(b,0.))+min(max(b.x,b.y),0.),tip=length(p-vec2(0.,.30))-.17;o=min(o,tip)-.05;float sl=max(abs(dot(p,vec2(.7071,-.7071)))-.055,abs(dot(p,vec2(.7071)))-.86),gap=abs(dot(p,vec2(.7071,-.7071)))-.13;
      float w=fwidth(q.y)*1.2,k=max((1.-smoothstep(0.,w,abs(o)-.05))*smoothstep(0.,w,gap),1.-smoothstep(0.,w,sl)),e=1.-smoothstep(0.,w*2.,min(abs(o)-.13,sl-.09));gl_FragColor=vec4(c*k*1.15,max(k,e*.75));}
      void main(){if(T>13.5){rocket();return;}paint();if(fract(T)<.1&&T<11.5||T>12.5&&T<13.1)gl_FragColor*=mix(.06,1.,smoothstep(.8,1.4,distance(gl_FragCoord.xy,uMe.xy)/max(uMe.z,.001)));}`}));m.frustumCulled=!1,m.layers.set(1),m.renderOrder=6,m.name="fx",i.add(m);let x=1;function p(Y,Q,X,$,at,N,J,j,ft,dt,pt,kt,ee,_t=0,Yt=0,ne=0){let Dt=c+ne,Jt=u.take(c,Dt+j,x);if(Jt<0)return;let ie=u.a;ie[Jt]=Q,ie[Jt+1]=X,ie[Jt+2]=$,ie[Jt+3]=Dt,ie[Jt+4]=at,ie[Jt+5]=N,ie[Jt+6]=J,ie[Jt+7]=j,ie[Jt+8]=ft,ie[Jt+9]=dt,ie[Jt+10]=Y+(x===3&&Y!==$3?.25:0),ie[Jt+11]=_t,ie[Jt+12]=pt,ie[Jt+13]=kt,ie[Jt+14]=ee,ie[Jt+15]=Yt}let d=new Xo(256,16),g=new Ee(d.attrs(Yo(),4,4,4,4),new be({...vs,uniforms:{uT:e,uPx:n},vertexShader:`attribute vec4 a0,a1,a2,a3;uniform float uT,uPx;varying vec2 q;varying vec3 c;varying float w0;
      void main(){float t=uT-a0.w,D=distance(a0.xyz,a1.xyz),h=(t+.004)*a1.w,L=min(a3.x,D*.7),wk=a3.y;if(t<0.||wk<=0.&&h-L>D||wk>0.&&t>D/a1.w+wk){gl_Position=vec4(2.,2.,2.,1.);return;}
      vec3 d=(a1.xyz-a0.xyz)/D;vec3 a=wk>0.?a0.xyz:a0.xyz+d*max(h-L,0.),b=a0.xyz+d*min(h,D);w0=wk;vec4 A=viewMatrix*vec4(a,1.),B=viewMatrix*vec4(b,1.);vec2 e=B.xy-A.xy;e=length(e)>1e-4?normalize(e):vec2(0.,1.);vec4 m=mix(A,B,position.y*.5+.5);
      float f=wk>0.?max(0.,1.-(t-distance(a0.xyz,mix(a,b,position.y*.5+.5))/a1.w)/wk):1.;float w=max(a2.w*(wk>0.?1.6-.6*f:1.),-m.z*uPx*.85);m.xy+=vec2(-e.y,e.x)*position.x*w+e*position.y*w*.5;q=position.xy;c=a2.rgb*f*f;gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec2 q;varying vec3 c;varying float w0;void main(){float k=max(1.-q.x*q.x,0.),y=clamp(q.y*.5+.5,0.,1.);if(w0>0.){k*=k;gl_FragColor=vec4(c*k,0.);return;}k*=(.18+.82*y*y);gl_FragColor=vec4(c*(k+k*k*k*y*.8),${ce?"k*.55":"0."});}`}));g.frustumCulled=!1,g.layers.set(1),g.renderOrder=7,g.name="fx",i.add(g);function y(Y,Q,X,$,at,N,J,j,ft,dt,pt,kt=0,ee=0,_t=0){let Yt=c+kt,ne=d.take(c,Yt+A1($-Y,at-Q,N-X)/J+.02+(ee||6)/J+_t,x);if(ne<0)return;let Dt=d.a;Dt[ne]=Y,Dt[ne+1]=Q,Dt[ne+2]=X,Dt[ne+3]=Yt,Dt[ne+4]=$,Dt[ne+5]=at,Dt[ne+6]=N,Dt[ne+7]=J,Dt[ne+8]=ft,Dt[ne+9]=dt,Dt[ne+10]=pt,Dt[ne+11]=j,Dt[ne+12]=ee||J*.035,Dt[ne+13]=_t}let b=new Xo(600,16),v=new Ee(b.attrs(Yo(),4,4,4,4),new be({...vs,uniforms:{uT:e,uPx:n,map:m.material.uniforms.map,...qo()},vertexShader:`attribute vec4 a0,a1,a2,a3;uniform float uT,uPx;varying vec2 q;varying vec3 c;varying vec4 k;${Rl}
      vec3 at(float s){return a0.xyz+a1.xyz*s+vec3(0.,.5*a1.w*s*s,0.);}
      void main(){float t=uT-a0.w;if(t<a2.x||t>a2.y+a2.w){gl_Position=vec4(2.,2.,2.,1.);return;}
      float e=min(mix(a2.x,a2.y,position.y*.5+.5),t),age=t-e,u=clamp(age/a2.w,0.,1.);vec3 p=at(e),v=a1.xyz+vec3(0.,a1.w*e,0.);
      float sp=length(v),n=e*sp*.05+a0.w*3.;p.xz+=${D1}*age*.9+vec2(sin(n*2.3),cos(n*1.9))*u*1.3;p.y+=age*.5;c=a3.rgb*air(p)*.3183;
      vec4 m=viewMatrix*vec4(p,1.);vec2 d=(viewMatrix*vec4(v,0.)).xy;float l=length(d);d=l>.01?d/l:vec2(0.,1.);float w=max(a2.z*(.6+3.4*sqrt(u)),-m.z*uPx);m.xy+=vec2(-d.y,d.x)*position.x*w;q=vec2(position.x,e*sp/9.);k=vec4(age,u,a3.w,0.);gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec2 q;varying vec3 c;varying vec4 k;uniform sampler2D map;void main(){float n=texture2D(map,vec2(q.x*.24+.25,fract(q.y*.13)*.44+.03)).a+.35*texture2D(map,vec2(q.x*.2+.75,fract(q.y*.31)*.44+.03)).a,r=max(1.-q.x*q.x,0.);
      float a=smoothstep(.10+k.y*.42,.75+k.y*.35,n*r*sqrt(r))*abs(k.z)*pow(max(1.-k.y,0.),.8)*smoothstep(0.,.03,k.x);float g=k.z>0.?exp(-k.x*20.):0.;vec3 fl=mix(vec3(2.1,.62,.10),vec3(3.6,2.5,1.3),g*g)*g*r*r;gl_FragColor=vec4(c*(.75+.5*n)*a*(1.-g)+fl,a*(1.-g));}`}));v.frustumCulled=!1,v.layers.set(1),v.renderOrder=5,v.name="fx",i.add(v);function E(Y,Q,X,$,at,N,J,j,ft,dt,pt,kt=.75,ee=ce?.62:.52,_t=0){for(let Yt=0;Yt<pt;Yt++){let ne=Yt/pt*j,Dt=(Yt+1)/pt*j,Jt=b.take(c,c+_t+Dt+dt,x);if(Jt<0)return;let ie=b.a;ie[Jt]=Y,ie[Jt+1]=Q,ie[Jt+2]=X,ie[Jt+3]=c+_t,ie[Jt+4]=$,ie[Jt+5]=at,ie[Jt+6]=N,ie[Jt+7]=J,ie[Jt+8]=ne,ie[Jt+9]=Dt,ie[Jt+10]=ft,ie[Jt+11]=dt,ie[Jt+12]=ee,ie[Jt+13]=ee*.98,ie[Jt+14]=ee*.95,ie[Jt+15]=kt}}let w=72,_=168,M=new Float32Array(_*12),C=new Mi(M,12),P=Yo();C.setUsage(Ki),["a0","a1","a2"].forEach((Y,Q)=>P.setAttribute(Y,new vi(C,4,Q*4))),P.instanceCount=_;let R=w,A=new Di,z=new Yi(-1,1,1,-1,0,1),I=new on(S1,S1,{count:2,type:en,depthBuffer:!1});for(let Y of I.textures)Y.generateMipmaps=!1;{let Y=new Ee(P,new be({glslVersion:el,transparent:!0,depthTest:!1,depthWrite:!1,blending:ar,blendSrc:Zi,blendDst:Zi,uniforms:{uT:e,box:Ue.uDB,tWalk:Ue.tWalk},vertexShader:"in vec4 a0,a1,a2;uniform float uT;uniform vec4 box;out vec2 q;out vec3 c;out float h,r;flat out vec2 o,cn;void main(){o=a0.xz;cn=vec2(a1.w,a2.w);float t=uT-a2.x,u=t/a2.y;if(a2.x<0.||u<0.||u>1.||a0.w<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}r=a0.w;h=a0.y;float k=(1.-u);c=a1.rgb*mix(k*k*k,1.,a2.z)*min(1.,t*60.+.3);q=position.xy*r;if(cn.y>0.){vec2 d=vec2(sin(cn.x),cos(cn.x));q=d*(position.y*.5+.5)*r+vec2(d.y,-d.x)*position.x*(1.+r*tan(cn.y*1.15));}gl_Position=vec4(((a0.xz+q-box.xy)*box.zw)*2.-1.,0.,1.);}",fragmentShader:"in vec2 q;in vec3 c;in float h,r;flat in vec2 o,cn;uniform sampler2D tWalk;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;void main(){if(cn.y>0.){float d=length(q),a=abs(atan(q.x,q.y)-cn.x);a=min(a,6.28319-a);float k=(1.-smoothstep(cn.y*.62,cn.y*1.12+.5/max(d,1.),a))*(1.-smoothstep(r*.68,r,d))*smoothstep(0.,3.,d);if(k<.004)discard;float v=1.,e=max(d-2.5,0.);for(int i=1;i<11;i++)v=min(v,texture(tWalk,(o+q/max(d,.01)*e*float(i)/10.)/640.+.5).r);k*=smoothstep(.22,.5,v)/(1.+d*d*.0007);vec3 l=c*k;float w=dot(l,vec3(.4,.5,.1));o0=vec4(l,w);o1=vec4(normalize(vec3(-q.x,h+d*.3,-q.y))*w,w);return;}float d2=dot(q,q)+h*h,s=sqrt(d2)/length(vec2(r,h));float e=max(1.-dot(q,q)/(r*r),0.);float k=e*e/max(d2,3.);vec3 l=c*k;float w=dot(l,vec3(.4,.5,.1));o0=vec4(l,cn.x<-.5?w:0.);o1=vec4(vec3(-q.x,h,-q.y)/sqrt(d2)*w,w);}"}));Y.frustumCulled=!1,A.add(Y)}Ue.tDyn.value=I.textures[0],Ue.tDynD.value=I.textures[1],Ue.uDB.value.set(Mn.min[0],Mn.min[2],1/Mn.size[0],1/Mn.size[2]);let D=1,B=0;function O(Y,Q,X,$,at,N,J,j,ft,dt=0){let pt=R*12,kt=M;++R===_&&(R=w),kt[pt]=Y,kt[pt+1]=Q,kt[pt+2]=X,kt[pt+3]=$,kt[pt+4]=N*at,kt[pt+5]=J*at,kt[pt+6]=j*at,kt[pt+7]=0,kt[pt+8]=c+dt,kt[pt+9]=ft,kt[pt+10]=0,kt[pt+11]=0,D=$o(D,c+dt+ft+.1)}function st(Y,Q,X,$,at,N,J,j,ft=!1){if(B>=w)return;let dt=B++*12,pt=M;pt[dt]=Y,pt[dt+1]=Q,pt[dt+2]=X,pt[dt+3]=$,pt[dt+4]=N*at,pt[dt+5]=J*at,pt[dt+6]=j*at,pt[dt+7]=ft?-1:0,pt[dt+8]=$o(0,c-1),pt[dt+9]=1e9,pt[dt+10]=1,pt[dt+11]=0}function L(Y,Q,X,$,at,N,J,j,ft,dt){if(B>=w)return;st(Y,Q,X,$,J,j,ft,dt);let pt=B*12-12;M[pt+7]=N,M[pt+11]=at}let F={uT:e,c:{value:new q},box:{value:new q(120,60,90)},k:{value:.2},len:{value:1.6},uPx:n,tVC:qo().tVC??{value:null},tLamp:Ue.tLamp,tDyn:Ue.tDyn,uLB:Ue.uLB,uDB:Ue.uDB,uBeam:Ue.uBeam,uBeamK:Ue.uBeamK,uTw:Ue.uTw},G=`uniform sampler3D tVC;uniform sampler2D tLamp,tDyn;uniform vec4 uLB,uDB;${ml}
    float lit(vec3 p){vec3 q=(p-vec3(${Mn.min.map(Y=>Y.toFixed(1)).join()}))/vec3(${Mn.size.map(Y=>Y.toFixed(1)).join()}),L=vec3(0.);if(q.x>0.&&q.z>0.&&q.x<1.&&q.z<1.)L=texture(tVC,vec3(q.x,max(q.y,.03),q.z)).rgb*texture(tLamp,(p.xz-uLB.xy)*uLB.zw).r*2.*(1.-smoothstep(.8,1.05,q.y));
    L+=texture(tDyn,(p.xz-uDB.xy)*uDB.zw).rgb*.5*exp(-max(p.y,0.)*.09);return clamp((dot(L,vec3(.4,.5,.1))-.10)*.62,0.,1.)+.3*beamAt(p.xz)*(1.-smoothstep(16.,38.,p.y));}
    `,it=Math.round(7e3*t),lt=new Float32Array(it*8);for(let Y=0;Y<it;Y++){let Q=ze(),X=ze(),$=ze(),at=ze();lt.set([Q,X,$,at,Q,X,$,at+2],Y*8)}let K=new We;K.setAttribute("position",new Ke(new Float32Array(it*6),3)),K.setAttribute("a",new Ke(lt,4));let vt=new Ao(K,new be({transparent:!0,depthWrite:!1,blending:ci,uniforms:F,vertexShader:G+"attribute vec4 a;uniform vec3 c,box;uniform float uT,len;varying float o;void main(){float e=step(1.5,a.w),s=a.w-2.*e;float y=fract(a.y-uT*(.75+.35*s)*26./box.y);vec3 p=vec3(fract(a.x-c.x/(2.*box.x)-uT*.02)-.5,y,fract(a.z-c.z/(2.*box.z))-.5);p=vec3(c.x+p.x*2.*box.x,p.y*box.y,c.z+p.z*2.*box.z);float l=lit(p);if(l<.03){gl_Position=vec4(2.,2.,2.,1.);return;}p+=vec3(.16,1.,0.)*e*len*(.5+.8*s);o=mix(.35,1.,e)*(.5+.5*s)*l;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"uniform float k;varying float o;void main(){gl_FragColor=vec4(vec3(.50,.62,.78)*k*o,1.);}"}));vt.frustumCulled=!1,vt.layers.set(1),vt.renderOrder=8,vt.name="weather",ce||i.add(vt);let V=Math.round(1600*t),ut=Yo(),ht=new Float32Array(V*4);for(let Y=0;Y<V*4;Y++)ht[Y]=ze();ut.setAttribute("a",new Yn(ht,4)),ut.instanceCount=V;let Mt=new Ee(ut,new be({transparent:!0,depthWrite:!1,blending:ci,uniforms:F,vertexShader:G+"attribute vec4 a;uniform vec3 c,box;uniform float uT;varying vec2 q;varying float u,l;void main(){float t=uT*2.6+a.w,n=floor(t);u=fract(t);vec2 r=fract(a.xy+n*vec2(.754,.569));vec3 p=vec3(c.x+(fract(r.x-c.x/(2.*box.x))-.5)*2.*box.x,.06,c.z+(fract(r.y-c.z/(2.*box.z))-.5)*2.*box.z);l=lit(p);if(l<.03){gl_Position=vec4(2.,2.,2.,1.);return;}q=position.xy;p.xz+=q*(.08+.34*u);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 q;varying float u,l;uniform float k;void main(){float s=length(q);gl_FragColor=vec4(vec3(.5,.62,.78)*k*l*2.2*(1.-u)*smoothstep(.45,.8,s)*(1.-smoothstep(.8,1.,s)),1.);}"}));Mt.frustumCulled=!1,Mt.layers.set(1),Mt.renderOrder=1,Mt.name="weather",ce||i.add(Mt);let $t=250,Rt=new un;{let Y=new li(.5,20,$t,40,1,!0).translate(0,-$t/2,0);Rt.index=Y.index,Rt.setAttribute("position",Y.attributes.position),Rt.setAttribute("normal",Y.attributes.normal),Rt.setAttribute("which",new Yn(new Float32Array([0,1]),1)),Rt.instanceCount=2}let le={uBeam:Ue.uBeam,uBeamK:Ue.uBeamK,uMe:r,k:{value:1},c:{value:ce?new Pt("#ffe9bd").multiplyScalar(.36):new Pt("#ffeec4").multiplyScalar(.17)},tDust:Zn.tDust,uDBox:Zn.uDBox},re=new Ee(Rt,new be({transparent:!0,depthWrite:!1,blending:ci,side:Fe,uniforms:le,vertexShader:`attribute float which;uniform vec4 uBeam;uniform vec2 uBeamK;varying float t,s;varying vec3 n,v,w;void main(){vec2 d=which<.5?uBeam.xy:uBeam.zw;s=which<.5?uBeamK.x:uBeamK.y;if(s<=.002){gl_Position=vec4(2.,2.,2.,1.);return;}
      vec3 D=normalize(vec3(d.x,-.13,d.y)),X=vec3(d.y,0.,-d.x),Y=cross(D,X);t=-position.y/${$t}.;w=(modelMatrix*vec4(D*-position.y+X*position.x+Y*position.z,1.)).xyz;n=(viewMatrix*vec4(D*-normal.y+X*normal.x+Y*normal.z,0.)).xyz;vec4 q=viewMatrix*vec4(w,1.);v=-q.xyz;gl_Position=projectionMatrix*q;}`,fragmentShader:`varying float t,s;varying vec3 n,v,w;uniform vec3 c,uMe;uniform float k;uniform sampler2D tDust;uniform vec4 uDBox;void main(){float e=abs(dot(normalize(n),normalize(v)));float a=k*s*pow(clamp(e,0.,1.),${ce?"2.4":"2.8"})*pow(clamp(1.-t,0.,1.),1.4)*smoothstep(0.,.03,t);
      a*=smoothstep(70.,175.,length(v))*mix(.12,1.,smoothstep(1.4,4.2,distance(gl_FragCoord.xy,uMe.xy)/max(uMe.z,.001)));${ce?"a*=mix(.34,1.,texture2D(tDust,(w.xz-uDBox.xy)*uDBox.zw).r);":""}gl_FragColor=vec4(c*a,1.);}`}));re.layers.set(1),re.frustumCulled=!1,re.renderOrder=5,re.name="beams",i.add(re,gg(St.buildings));let Qt=[{a:0,k:0,on:!1},{a:0,k:0,on:!1}],Te=ce?3.4:2.1;function Ie(Y,Q,X,$=1){let at=Ue.uBeam.value,N=1-Math.exp(-X*7);Y.forEach((J,j)=>{let ft=Qt[j],dt=J.a-ft.a,pt=Math.atan2(Math.sin(dt),Math.cos(dt));ft.on?(ft.a+=pt*N,ft.k+=(J.k-ft.k)*N):(ft.on=!0,ft.a=J.a,ft.k=J.k)}),at.set(Math.sin(Qt[0].a),Math.cos(Qt[0].a),Math.sin(Qt[1].a),Math.cos(Qt[1].a)),Ue.uBeamK.value.set(Qt[0].k,Qt[1].k).multiplyScalar(Te*Q),le.k.value=$/Te,re.visible=Q>.01}let Oe={d:200},Nt=new Float64Array(6),ke=()=>Oe.d>420,Ce=Y=>{let Q=Y*a.k;return Math.floor(Q)+(ze()<Q%1?1:0)};function we(Y,Q,X,$,at,N,J=1){for(let j=0;j<at;j++){let ft=j/at*Pl+ze(),dt=E1((j+.5)/at),pt=$*(1.9-dt*.7);p(P1,Y+Br(ft)*dt*$*.3,Q+ze()*$*.25,X+kr(ft)*dt*$*.3,Br(ft)*dt*pt*1.7,$*(.7+(1-dt)*2.2+ze()*.7),kr(ft)*dt*pt*1.7,N*(.75+ze()*.5),$*(.42+ze()*.16),$*(.86+ze()*.36),(.3+ze()*.14)*(.4+.6*J),ce?.1:.055,J,$*.12,2.7,j?ze()*.05:0)}}function It(Y,Q,X,$,at,N,J=1){for(let j=0;j<X;j++){let ft=j/X*Pl+ze()*1.4,dt=N*(.35+ze()*.75),pt=$*(.6+ze()*.55);p(Y3,Y+Br(ft)*at,.2,Q+kr(ft)*at,Br(ft)*pt*dt,pt,kr(ft)*pt*dt,J*(.8+ze()*.4),at*(.55+ze()*.5),at*1.1,ce?.24:.1,ce?.18:.08,ce?.12:.065,-20,.5)}}function Ut(Y,Q,X,$,at,N,J=1){for(let j=0;j<X;j++){let ft=j/X*Pl+ze()*.5,dt=$*(.75+ze()*.4);p(dr,Y+Br(ft)*at,at*.5,Q+kr(ft)*at,Br(ft)*dt,.6+ze(),kr(ft)*dt,N*(.7+ze()*.6),at*.75,at*(2.4+ze()*.9),Kd*J,Jd*J,jd*J,0,2.6)}}function H(Y,Q,X,$,at,N,J){for(let j=0;j<$;j++){let ft=ze()*Pl,dt=at*(.35+ze()*.8);p(X3,Y,Q,X,Br(ft)*dt,N*(.4+ze()*.8),kr(ft)*dt,J*(.5+ze()*.6),.055,.05,3,1.35,.35,-20,.5)}}function Wt(Y,Q,X){let $=0;for(let N=0;N<a.cols;N++)Nt[N]<Nt[$]&&($=N);if(Nt[$]>c&&x<3||Nt[$]>c+3)return;Nt[$]=c+6.5;let at=T1(5+13*a.k);for(let N=0;N<at;N++){let J=N/at,j=ze()*Pl;p(q3,Y+Br(j)*X*.3,1+ze()*2,Q+kr(j)*X*.3,I1[0]*.4+Br(j)*.5,5.6-J*1.6+ze(),I1[1]*.4+kr(j)*.5,3.2+ze()*1.8-J,X*.3,X*(.62+ze()*.35),J<.35?.1:.02,J<.35?.018:.003,0,-.35,.12,.25+J*2.6)}}let Ct=[];function Gt(Y,Q,X){for(;Ct.length&&Ct[0].t<c-1;)Ct.shift();let $=0;for(let at of Ct)$+=$o(0,1-A1(at.x-Y,at.z-Q)/(X+at.r+12))*(1-(c-at.t));return Ct.push({x:Y,z:Q,r:X,t:c}),(1+$)**-1.4}function xt(Y,Q,X,$,at=0){if(ke()){let ft=$*.55;p(Zo,Q,ft,X,0,0,0,.3,ft*1.6,ft*2.6,3,1.7,.6),p(P1,Q,ft*.6,X,0,ft*.4,0,1.3,ft*.8,ft*1.5,.45,.12,1,0,2),O(Q,8,X,60,2600,1,.5,.16,.5),s.scorch(Q,X,$*.8);return}if(Y==="s"){p(Zo,Q,at+.6,X,0,0,0,.1,1.6,2.4,3,1.9,.8),we(Q,at+.4,X,1.1,Ce(3),.6),It(Q,X,Ce(3),9,.4,.5,.6),Ut(Q,X,Ce(4),7,.6,.8),O(Q,2,X,16,200,1,.55,.2,.2),s.scorch(Q,X,$);return}let N=Y==="l",J=N?$*.7:$*.75,j=Gt(Q,X,$);p(Zo,Q,J*.7,X,0,0,0,.034,J*1.5,J*1.7,2.4*j,1.35*j,.45*j),p(Zo,Q,J*.5,X,0,0,0,N?.34:.24,J*2,J*2.3,.4*j,.12*j,.02*j),N?(p(C1,Q,.35,X,0,0,0,.62,2,$*1.1,Kd,Jd,jd),p(R1,Q,.45,X,0,0,0,.26,1.5,$*1.06,1.2*j,.7*j,.32*j)):p(C1,Q,.35,X,0,0,0,.42,1,$*1.1,Kd,Jd,jd),Ut(Q,X,Ce(N?12:8),N?25:15,J*.32,N?2:1.4),It(Q,X,Ce(N?13:8),N?23:15,N?1.15:.7,.62,N?1.35:.95),we(Q,J*.42,X,J,$o(3,Ce(N?13:8)),N?2.3:1.5,.4+.6*j),H(Q,1,X,Ce(N?16:10),N?24:16,N?20:13,N?1.1:.8),O(Q,N?7:4,X,N?72:44,(N?3600:1800)*j,1,.52,.17,N?.42:.32),N&&O(Q,3,X,26,380*j,1,.36,.08,1.6),N&&Wt(Q,X,$*.62),s.scorch(Q,X,$*(N?.95:.85)),(N||Y==="m")&&s.crater(Q,X,$*(N?.36:.32))}let At={uT:e,uPx:n,put:p,fireball:we,tracer:y,trail:E,light:O,hold:st,cone:L,far:Oe,beams:re,aimBeams:Ie,rain:F,boom:(Y,Q,X,$,at,N=1)=>{let J=ke(),j=$o(3,T1(at*.5*(J?.35:$o(.4,a.k)))),ft=J?1.9:1;N*=Gt(Y,X,3*$),p(Zo,Y,Q+$,X,0,0,0,.05,3*$*ft,4*$*ft,2.4*N,1.5*N,.7*N),we(Y,Q+.6*$,X,2.3*$*ft,j,1.3,N),J||(H(Y,Q+.6,X,Ce(at*.6),18*E1($),13,.7),Q<2&&Ut(Y,X,Ce(at*.4),11*$,$*.8,1.4)),O(Y,Q+3*$,X,30+14*$,1900*$*N,1,.5,.16,.42)},explode:xt,column:Wt,marks:s,guides:o,whole:ke,some:Ce,skirt:Ut,jets:It,sparks:H,fling:null,guard(Y,Q,X,$){qt.set(Y,Q,X),T=$},ranked(Y,Q){let X=x;x=Y;try{Q()}finally{x=X}},get rank(){return x},set rank(Y){x=Y},quality(Y){Y!==l&&(l=Y,a=Zd[Y]??Zd.low,u.cap=a.parts,d.cap=a.trac,b.cap=a.trail,s.quality(Y))},get limit(){return a},blast(Y,Q,X){xt("m",Y,Q,X),s.casings(Y,Q,1),o.ring(Y,Q,3,.1,[1,.5,.1],{life:.2}),E(Y,1,Q,1,1,0,0,.1,.3,.2,1)},muzzle(Y,Q,X,$,at,N){p(Zo,Y+$*N,Q,X+at*N,0,0,0,.07,1.5*N,1.9*N,3.4,2.3,1.1),p(W3,Y+$*N*.7,Q,X+at*N*.7,$*9*N,.5,at*9*N,.13,.7*N,1.2*N,1.3,1.3,1.3),O(Y+$*2,Q+1.5,X+at*2,16+N*7,210*N*N,1,.62,.26,.11)},wave:(Y,Q,X,$,at,N,J)=>p(R1,Y,.3,Q,0,0,0,$,1,X,at,N,J),ring:(Y,Q,X,$,at,N,J)=>o.ring(Y,Q,X,.16,[at,N,J],{life:$}),scorch:(Y,Q,X)=>s.scorch(Y,Q,X),update(Y,Q,X){let $=performance.now();c=Y,e.value=Y,n.value=2*Math.tan(Q.fov*Math.PI/360)/X;{U.copy(qt).applyMatrix4(Q.matrixWorldInverse);let J=-U.z,j=X*Q.aspect;U.copy(qt).project(Q),r.value.set((U.x*.5+.5)*j,(U.y*.5+.5)*X,J>0?T/(J*n.value):0)}for(;nt.length&&nt[0].t<=Y;)nt.shift().f();v1(i),u.flush(Y),d.flush(Y),b.flush(Y),m.visible=u.live>0,g.visible=d.live>0,v.visible=b.live>0,s.update(Y),o.update(Y),x=1;for(let J=B;J<w;J++)M[J*12+3]=0;let at=B>0||D>Y,N=at||gt;return N&&(C.needsUpdate=!0),gt=at,B=0,h=performance.now()-$,N},paint(Y){let Q=Y.getRenderTarget(),X=Y.getClearAlpha();Y.getClearColor(Et),Y.setClearColor(0,0),Y.setRenderTarget(I),Y.clear(),Y.render(A,z),Y.setRenderTarget(Q),Y.setClearColor(Et,X)},stats:()=>({particles:u.live,tracers:d.live,trails:b.live,marks:s.count(),peak:{particles:u.peak,tracers:d.peak,trails:b.peak},dropped:{particles:u.dropped,tracers:d.dropped,trails:b.dropped},columns:Nt.reduce((Y,Q)=>Y+(Q>c),0),calls:[m,g,v,s.mesh,o.mesh].filter(Y=>Y.visible).length,ms:h}),resetStats(){for(let Y of[u,d,b])Y.peak=Y.dropped=0},clear(){s.clear(),o.clear(),nt.length=0,Ct.length=0,Nt.fill(0)}},qt=new q,U=new q,T=0,nt=[],Et=new Pt,gt=!0;return At.later=(Y,Q)=>{let X=x;nt.push({t:c+Y,f:()=>{x=X,Q(),x=1}}),nt.sort(($,at)=>$.t-at.t)},At.quality("high"),window.__fx=At,At}var N1=(i,t,e)=>Math.min(e,Math.max(t,i)),Hr=(i,t,e)=>i+(t-i)*e,tp=i=>i*i*(3-2*i),vu=Math.PI*2;Ti.time==="day"&&(su.fragmentShader=su.fragmentShader.replace("gl_FragColor=vec4(vC*r*r*r*wetN,0.);return;","gl_FragColor=vec4(vC*r*r*r*step(.4,vC.r)*.5,0.);return;").replace("gl_FragColor=vec4(vC*e*e*pow(max(1.-q.y,0.),1.6)*smoothstep(0.,.05,q.y),0.);return;","discard;").replace(/if\(k<3\.5\)\{[^\n]*\n/,`if(k<3.5)discard;
`).replace("gl_FragColor=vec4(vC*(pow(1.-r,3.)+.9*exp(-r*r*60.)),0.);return;","gl_FragColor=vec4(vC*(.10*pow(1.-r,3.)+.8*exp(-r*r*70.)),0.);return;").replace("gl_FragColor=vec4(vC*wetN,0.);}","gl_FragColor=vec4(vec3(.95,.62,.22)*.8,.75*clamp(vC.r*2.2,0.,1.));}"));function U1({scene:i,stage:t,fx:e,world:n,sun:r,hemi:s}){let{renderer:o,rig:a}=t,l=e.uT,c=nn(17);t.bloom.strength=.1,t.bloom.threshold=1.7;let h=Ur.clone().multiplyScalar(420),u=new q(0,0,-30),f=!0,m=9;function x(){r.position.copy(u).add(h),r.target.position.copy(u),r.target.updateMatrixWorld()}i.add(r.target),x(),Object.assign(r.shadow.camera,{left:-262,right:262,top:190,bottom:-170,near:60,far:800}),r.shadow.camera.updateProjectionMatrix(),r.shadow.mapSize.set(t.tier.shadow,t.tier.shadow*.75),r.shadow.bias=-4e-4,r.shadow.normalBias=.16,r.shadow.radius=1.4;let p=132,d=[[0,0],[5,0],[-5,0],[0,5],[0,-5]],g=new Uint8Array(p*p*5),y=new Float32Array(p*p*5),b=new Uint8Array(p*p),v=new an(b,p,p,cr);v.unpackAlignment=1,v.minFilter=v.magFilter=Be,v.needsUpdate=!0,Zn.tDust.value=v;let E=St.zones.map(It=>Math.max(...[[0,1],[2,1],[0,3],[2,3]].map(([Ut,H])=>Math.hypot(It.rect[Ut]-It.relay[0],It.rect[H]-It.relay[1])))+8);for(let It=0;It<p;It++)for(let Ut=0;Ut<p;Ut++)d.forEach(([H,Wt],Ct)=>{let Gt=-264+(Ut+.5)*4+H,xt=-264+(It+.5)*4+Wt,ct=St.zoneAt(Gt,xt),At=(It*p+Ut)*5+Ct;g[At]=ct,y[At]=ct===255?0:Math.hypot(Gt-St.zones[ct].relay[0],xt-St.zones[ct].relay[1])/E[ct]});let w=new Float32Array(27),_=new Float32Array(27),M=new Uint8Array(27).fill(1),C=!0,P=0;function R(){C=!1;for(let It=0,Ut=0;It<p*p;It++){let H=0;for(let Wt=0;Wt<5;Wt++,Ut++){let Ct=g[Ut];if(Ct===255)continue;let Gt=w[Ct];H+=M[Ct]?Gt:N1((y[Ut]-(1-Gt)*1.35)/.35+1,0,1)}b[It]=H*51}v.needsUpdate=!0}let A=[],z=Math.round(5+9*t.tier.dust);for(let It of St.zones){let[Ut,H,Wt,Ct]=It.rect,Gt=Math.round(z*(Wt-Ut)*(Ct-H)/3400);for(let xt=0;xt<Gt;xt++)A.push([c.range(Ut-3,Wt+3),c.range(4,12),c.range(H-3,Ct+3),c.range(13,23),0,c(),0,c()])}for(let[It,Ut,H]of Hd)for(let Wt=0,Ct=Math.round(12+16*t.tier.dust);Wt<Ct;Wt++)A.push([It+c.range(-1,1),1,Ut+c.range(-1,1),H,1,(Wt+c()*.5)/Ct,46*H,c()]);let I=new un;I.setAttribute("position",new ue([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),I.setIndex([0,1,2,0,2,3]),I.setAttribute("a0",new Yn(new Float32Array(A.flatMap(It=>It.slice(0,4))),4)),I.setAttribute("a1",new Yn(new Float32Array(A.flatMap(It=>It.slice(4))),4)),I.instanceCount=A.length;let D={uT:l,map:{value:Qd()},tDust:Zn.tDust,uDBox:Zn.uDBox,uK:{value:1}},B=new Ee(I,new be({transparent:!0,depthWrite:!1,depthTest:!1,blending:ar,blendSrc:Zi,blendDst:Dr,uniforms:D,vertexShader:`attribute vec4 a0,a1;uniform float uT,uK;uniform sampler2D tDust;uniform vec4 uDBox;varying vec2 q,uv2;varying vec4 c;
      void main(){vec3 p=a0.xyz;float s,a;vec3 k;
      if(a1.x<.5){float d=texture2D(tDust,(p.xz-uDBox.xy)*uDBox.zw).r;if(d<.03){gl_Position=vec4(2.,2.,2.,1.);return;}
        float t=fract(uT*(.030+.02*a1.w)+a1.y);p.xz+=vec2(.86,-.5)*(t-.5)*26.;s=a0.w*(.8+.4*t);a=d*sin(t*3.1416)*.30*uK;k=mix(vec3(.118,.074,.040),vec3(.205,.135,.078),a1.w);}
      else{float t=fract(uT*.034+a1.y);p.y+=a1.z*pow(t,.8);p.xz+=vec2(17.,-9.)*t*t*a0.w+vec2(sin(t*9.+a1.w*6.),cos(t*8.+a1.w*4.))*1.3*t;s=mix(1.6,10.5,pow(t,.75))*a0.w;a=smoothstep(0.,.05,t)*pow(1.-t,1.2)*.86;k=mix(vec3(.022,.018,.016),vec3(.115,.092,.076),smoothstep(.0,.8,t));}
      float r=a1.w*6.283+uT*(a1.w-.5)*.1,n=sin(r),o=cos(r);vec4 m=viewMatrix*vec4(p,1.);m.xy+=mat2(o,n,-n,o)*position.xy*s;q=mat2(o,n,-n,o)*position.xy;c=vec4(k,a);uv2=(position.xy*.5+.5)*.5+vec2(floor(a1.w*2.),floor(fract(a1.w*7.3)*2.))*.5;gl_Position=projectionMatrix*m;}`,fragmentShader:"varying vec2 q,uv2;varying vec4 c;uniform sampler2D map;void main(){float a=texture2D(map,uv2).a*c.a;gl_FragColor=vec4(c.rgb*(.70+.62*smoothstep(-.8,.8,q.y*.6-q.x*.8))*a,a);}"}));B.frustumCulled=!1,B.layers.set(1),B.renderOrder=2,i.add(B);let O=new Yi(-1,1,1,-1,1,420),st=new Di,L=new Xn({side:Fe}),F=t.tier.cast?2048:4,G=t.tier.cast?1536:4;st.matrixWorldAutoUpdate=!0,O.up.set(0,1,0);let it=new on(F,G,{depthBuffer:!0,generateMipmaps:!1});it.depthTexture=new Xi(F,G,wi),it.depthTexture.compareFunction=tl,it.depthTexture.minFilter=it.depthTexture.magFilter=Be,o.setRenderTarget(it),o.clear(),o.setRenderTarget(null),Zn.tSh.value=it.depthTexture;let lt=new q().crossVectors(new q(0,1,0),Ur).normalize(),K=new q().crossVectors(Ur,lt),vt=new ae().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5-4e-4,0,0,0,1),V=new q,ut=new WeakSet,ht=!1;function Mt(It,Ut){let H=t.tier.cast&&a.map<.35;if(Zn.uShK.value=H?1-tp(a.map/.35):0,!H||t.tier===t.tiers.mid&&(ht=!ht))return;let Wt=a.d*.268*t.W/t.H*1.16,Ct=a.d*.268*1.42,Gt=Math.abs(lt.x)*Wt+Math.abs(lt.z)*Ct,xt=Math.abs(K.x)*Wt+Math.abs(K.z)*Ct+2;V.copy(a.focus),V.z-=a.d*.05;let ct=2*Gt/F,At=2*xt/G,qt=V.dot(lt),U=V.dot(K);V.addScaledVector(lt,Math.round(qt/ct)*ct-qt).addScaledVector(K,Math.round(U/At)*At-U),O.left=-Gt,O.right=Gt,O.top=xt,O.bottom=-xt,O.position.copy(V).addScaledVector(Ur,230),O.lookAt(V),O.updateProjectionMatrix(),O.updateMatrixWorld(),Zn.uShM.value.multiplyMatrices(vt,O.projectionMatrix).multiply(O.matrixWorldInverse);for(let Y of It)for(let Q of Y.children)ut.has(Q)||(ut.add(Q),Q.traverse(X=>{X.isMesh&&!X.material.transparent&&X.layers.enable(3)}));let T=o.getRenderTarget(),nt=o.shadowMap.autoUpdate,Et=o.shadowMap.needsUpdate;o.shadowMap.needsUpdate=!1,o.setRenderTarget(it),o.clear(),st.children=It,st.overrideMaterial=L,O.layers.set(3),o.render(st,O);let gt=o.autoClear;o.autoClear=!1,st.children=[Ut.group],st.overrideMaterial=null,O.layers.set(4),o.render(st,O),o.autoClear=gt,st.children=[],o.setRenderTarget(T),o.shadowMap.needsUpdate=Et,o.shadowMap.autoUpdate=nt}let $t=84,Rt=K3(),le=St.GATES.map(()=>new yi(Rt,Je.soft,$t)),re=[],Qt=new tn,Te=new Pt,Ie=new Uint16Array(10),Oe=new Float32Array(10);for(let[It,Ut]of le.entries())Ut.receiveShadow=!0,Ut.count=0,Ut.visible=!1,Ut.boundingSphere=new kn(new q(St.GATES[It].x+St.GATES[It].d[0]*9,0,St.GATES[It].z+St.GATES[It].d[1]*9),St.GATES[It].half+14),i.add(Ut);St.GATES.forEach((It,Ut)=>{let H=It.half+2.5,Wt=[];for(let Ct=0;Ct<$t;Ct++){let Gt=c.range(-1,1)*H,xt=2.6+Math.pow(c(),1.7)*13;Wt.push([It.x+It.d[0]*xt+Math.abs(It.d[1])*Gt,N1(.42-xt*.05,0,.4)*c(),It.z+It.d[1]*xt+Math.abs(It.d[0])*Gt,c()*vu,c.range(-.25,.25),c.range(.9,1.12),xt+c()*5])}Wt.sort((Ct,Gt)=>Ct[6]-Gt[6]),re.push(Wt);for(let Ct=0;Ct<$t;Ct++)le[Ut].setColorAt(Ct,Te.set(["#6d4a3c","#4d4238","#5b3228","#6a5b48","#43413c","#74604c"][Math.floor(c()*6)]))});function Nt(){for(let It=0;It<10;It++){let Ut=Math.floor($t*(1-Math.exp(-Oe[It]/650)));Ut!==Ie[It]&&(le[It].count=Ie[It]=Ut,le[It].visible=Ut>0)}}for(let It=0;It<10;It++)for(let Ut=0;Ut<$t;Ut++){let H=re[It][Ut];Qt.position.set(H[0],H[1]+.02,H[2]),Qt.rotation.set(H[4],H[3],H[4]*.6),Qt.scale.setScalar(H[5]),Qt.updateMatrix(),le[It].setMatrixAt(Ut,Qt.matrix)}let ke=0,Ce=0;return{sky(It,Ut,H){let Wt=tp(It),Ct=tp(Ut),Gt=(U,T,nt,Et,gt)=>{U.set(T).lerp(Te.set(nt),Et),gt&&U.lerp(Te.set(gt),Ct)},xt=fi.won,ct=fi.lost,At=H*(1-Wt);Gt(i.background,fi.bg,xt.haze,Wt,ct.haze),Gt(i.fog.color,fi.haze,xt.haze,Wt,ct.haze),i.fog.color.multiplyScalar(1-.3*At*(1-Ct)),Zn.uHaze.value.copy(i.fog.color),Zn.uPall.value.setRGB(.128,.081,.044).multiplyScalar(1-.32*a.map),Gt(r.color,fi.sun,xt.sun,Wt),s.color.set(fi.sky),s.groundColor.set(fi.soil),r.intensity=Hr(Hr(fi.sunK,xt.sunK,Wt),ct.sunK,Ct)*(1-.2*At),s.intensity=Hr(fi.hemi,ct.hemi,Ct);let qt=t.look;qt.ex.value=Hr(Hr(fi.ex,xt.ex,Wt),ct.ex,Ct),qt.day.value=1,qt.sat.value=Hr(fi.sat,xt.sat,Wt)*(1-.25*Ct)*(1-.08*At),i.fog.density=Hr(Hr(fi.fogK,xt.fogK,Wt),ct.fogK,Ct)*(1+.2*At)*190/a.d},zones(It,Ut,H,Wt){for(let Ct=0;Ct<27;Ct++){let Gt=St.zones[Ct],[xt,ct,At,qt]=Gt.rect,U=Math.hypot((xt+At)/2-St.TOWER.x,(ct+qt)/2-St.TOWER.z),T=It[Ct].dark?1:It[Ct].light<.75?Math.round((.75-It[Ct].light)*.55*12)/12:0;if(H==="dawn"&&(T=Wt>.6+U/60?0:T),H==="lost"&&(T=Wt>.6+U/90?1:T),_[Ct]=T,T===w[Ct])continue;let nt=T>w[Ct],Et=w[Ct]<.5;nt?M[Ct]=1:w[Ct]>.95&&(M[Ct]=0);let gt=Ut/(nt?T===1?2.6:5:H==="dawn"?3.4:2.1);w[Ct]=nt?Math.min(T,w[Ct]+gt):Math.max(T,w[Ct]-gt),C=!0}C&&(P^=1)&&R()},level:It=>w[It],jump(It){It.forEach((Ut,H)=>{w[H]=Ut.dark?1:0,M[H]=1}),R()},kick(It,Ut,H,Wt,Ct){let[Gt,xt,ct]=Ti.dustColor;for(let At of Ut)if(At.shown&&At.kind!=="wick"&&(At.kind==="owl"?At.y-(At.floor??0)<17:At.speed>2)&&Math.random()<It*(At.kind==="owl"?7:5+At.speed))if(At.kind==="owl"){let qt=Math.random()*vu;e.put(dr,At.x+Math.cos(qt)*3.5,(At.floor??0)+.4,At.z+Math.sin(qt)*3.5,Math.cos(qt)*6,.5,Math.sin(qt)*6,1.1,1,3.2,Gt,xt,ct,0,2)}else{let qt=Math.random()<.5?-1.4:1.4;e.put(dr,At.x-Math.sin(At.ry)*3+Math.cos(At.ry)*qt,.5,At.z-Math.cos(At.ry)*3-Math.sin(At.ry)*qt,Math.random()-.5,.9,Math.random()-.5,1.5,.9,3.1,Gt,xt,ct,0,1)}if(!((Ce+=It)<.05||a.map>.4)){Ce=0;for(let At=0;At<9;At++){let qt=a.focus.x+(Math.random()*2-1)*a.radius*1.7,U=a.focus.z+(Math.random()*2-1)*a.radius*1.3,T=St.cellOf(qt,U);if(T<0)continue;let nt=H.walkers[T]+H.runners[T];nt>4&&Math.random()<nt/13&&e.put(dr,qt,.6,U,.9,.7,-.5,2.2,1.4,4.4,Gt*.9,xt*.88,ct*.84,0,.4)}}},kill(It){for(let Ut=0;Ut<10;Ut++){let H=St.GATES[Ut],Wt=(It.x-H.x)*H.d[0]+(It.z-H.z)*H.d[1];if(Wt>0&&Wt<26&&Math.abs((It.x-H.x)*H.d[1])+Math.abs((It.z-H.z)*H.d[0])<H.half+6){Oe[Ut]+=It.n;break}}},past(It){Oe.fill(It/14),Nt()},cleared(It,Ut){let[H,Wt,Ct]=Ti.dustColor;for(let Gt=0;Gt<3;Gt++)for(let xt=0,ct=26;xt<ct;xt++){let At=(xt+Math.random())/ct*vu,qt=16+Gt*9+Math.random()*6;e.put(dr,It+Math.cos(At)*3,.8+Math.random()*2,Ut+Math.sin(At)*3,Math.cos(At)*qt,.8+Math.random()*1.4,Math.sin(At)*qt,1.5+Math.random()*.9,1.6,6.5,H,Wt,Ct,0,1,Gt*.12)}},crushed(It){let[Ut,H,Wt]=Ti.dustColor;for(let Ct=0;Ct<9;Ct++){let Gt=Math.random()*vu;e.put(dr,It.x+Math.cos(Gt),.6,It.z+Math.sin(Gt),Math.cos(Gt)*4,1.2,Math.sin(Gt)*4,1,.8,2.4,Ut,H,Wt,0,2)}f=!0},moved(){f=!0},frame(It){ke+=It,m+=It,ke>.4&&(ke=0,Nt()),f&&m>t.tier.sunGap&&(f=!1,m=0,o.shadowMap.needsUpdate=!0),D.uK.value=Hr(1,.8,a.map)},castShadows:Mt,placeSun:x}}function K3(){let i=new Si,t="#d6b89a",e="#ffffff",n="#8a8078";return i.box("soft",e,0,0,0,.5,.26,.72),i.box("soft",t,.05,.02,.52,.24,.24,.28,.3),i.box("soft",n,-.16,0,-.72,.19,.18,.86,.16),i.box("soft",n,.2,0,-.68,.19,.18,.84,-.3),i.box("soft",t,-.52,0,.3,.66,.12,.14,.4),i.box("soft",e,.5,0,.12,.62,.13,.15,-.7),i.geometry("soft")}var F1=new MessageChannel,z1=[];F1.port1.onmessage=()=>z1.shift()?.();var yu=()=>new Promise(i=>{z1.push(i),F1.port2.postMessage(0)});function O1({renderer:i,scene:t,camera:e,composer:n},r){let s=!!i.getContext().getExtension("KHR_parallel_shader_compile"),o=new Set(i.info.programs),a=i.render,l=i.shadowMap.needsUpdate,c=i.getRenderTarget();i.render=(u,f)=>{let m=u.overrideMaterial,x=[];m&&u.traverse(p=>{p.isMesh&&(x.push([p,p.material]),p.material=m)}),i.compile(u,f);for(let[p,d]of x)p.material=d};try{r(),i.shadowMap.enabled&&J3(i,t,e,n.renderTarget1)}finally{i.render=a,i.setRenderTarget(c),i.shadowMap.needsUpdate=l}let h=i.info.programs.filter(u=>!o.has(u));return{count:h.length,ready:()=>!s||h.every(u=>u.isReady()),async collect(){let u=performance.now();for(let f of h)f.getUniforms(),f.getAttributes(),performance.now()-u>10&&(await yu(),u=performance.now())}}}function J3(i,t,e,n){let r=!1;if(t.traverseVisible(l=>{r||=l.isDirectionalLight&&l.castShadow}),!r)return;let s=new Di,o=new Map,a={[$i]:Rn,[Rn]:$i,[Fe]:Fe};t.traverse(l=>{if(!l.isMesh||!l.castShadow||l.customDepthMaterial||!l.material.isMaterial)return;let c=l.material,h=c.shadowSide??a[c.side],u=[l.type,h,l.isInstancedMesh&&!!l.instanceColor,l.receiveShadow,c.alphaTest].join();o.has(u)||o.set(u,[l,h,c])});for(let[l,c,h]of o.values()){let u=new os({side:c,alphaTest:h.alphaTest});u.map=h.alphaTest>0?h.map:null;let f=l.isSkinnedMesh?new Ds(l.geometry,u):l.isInstancedMesh?new yi(l.geometry,u,1):new Ee(l.geometry,u);f.receiveShadow=l.receiveShadow,l.instanceColor&&(f.instanceColor=l.instanceColor),l.isSkinnedMesh&&f.bind(l.skeleton,l.bindMatrix),s.add(f)}i.setRenderTarget(n),i.compile(s,e,t)}async function k1(i,t=15e3){for(let e=performance.now();!i()&&performance.now()-e<t;)await new Promise(n=>setTimeout(n,8))}var ep=navigator,Ko=ep.userAgent,j3=new URLSearchParams(location.search),B1=ep.maxTouchPoints??0,Q3=/iPad/.test(Ko)||/Mac/.test(ep.platform||Ko)&&B1>1,tw=/iPhone|iPod/.test(Ko)||/Android/.test(Ko)&&/Mobile/.test(Ko),np=Q3||tw||/Android/.test(Ko)||B1>0&&matchMedia("(pointer:coarse)").matches,y4=np||j3.get("touch")==="1";var Pn=St.grid.n,wn=Pn*Pn,{floor:$s,min:ji,max:Gn,round:Gr,sqrt:Ks,abs:Il,ceil:w4}=Math,rn=St.FLOOR_H,H1=1.6,wu=.1,di={share:.3,warn:6,slope:28,tough:[55,13],stay:.42,top:.15,out:[2,8],lean:1/3,off:.2},ew={shell:{dmg:75,r:2.5,hole:!0},rocket:{dmg:62,r:4.5,hole:!0},bomb:{dmg:58,r:4,hole:!0},bazooka:{dmg:40,r:1.2,hole:!0},boss:{dmg:120,r:5,hole:!0}},Ll=[[1,0],[.9239,.3827],[.7071,.7071],[.3827,.9239],[0,1],[-.3827,.9239],[-.7071,.7071],[-.9239,.3827],[-1,0],[-.9239,-.3827],[-.7071,-.7071],[-.3827,-.9239],[0,-1],[.3827,-.9239],[.7071,-.7071],[.9239,-.3827]];function ip(i,t){let e=0,n=-1e9;for(let r=0;r<16;r++){let s=i*Ll[r][0]+t*Ll[r][1];s>n+1e-6&&(n=s,e=r)}return e}var _u=[[1,0],[-1,0],[0,1],[0,-1]];function G1(i,t){let e=Gn(1,$s((t-i)/6)),n=(t-i)%6?e>>1:-1,r=[i];for(let s=0;s<e;s++)r.push(r[s]+(s===n?9:6));return r}var Qe=[],Pe=[],nw=new Int16Array(St.buildings.length).fill(-1),Ul=new Int16Array(wn).fill(-1),q1=new Uint8Array(wn);for(let i of St.buildings){if(i.kind!=="house")continue;let t=G1(i.x0,i.x1),e=G1(i.z0,i.z1),n=t.length-1,r=e.length-1,s={id:Qe.length,b:i,nx:n,nz:r,first:Pe.length,count:n*r,cx:(i.x0+i.x1)/2,cz:(i.z0+i.z1)/2};nw[i.id]=s.id,Qe.push(s);for(let o=0;o<r;o++)for(let a=0;a<n;a++){let l=(c,h)=>c<0||h<0||c>=n||h>=r?-1:s.first+h*n+c;Pe.push({id:Pe.length,house:s.id,i:a,j:o,x0:t[a],x1:t[a+1],z0:e[o],z1:e[o+1],floors:i.floors,area:(t[a+1]-t[a])*(e[o+1]-e[o]),nb:[l(a+1,o),l(a-1,o),l(a,o+1),l(a,o-1)]})}}var Kn=Pe.length;{let i=St.buildings.filter(t=>t.kind!=="house");for(let t=0;t<wn;t++){let e=St.cellX(t),n=St.cellZ(t),[r,s]=[e-St.TOWER.x,n-St.TOWER.z];q1[t]=Il(e)<208&&n>-208&&n<116&&Ks(r*r+s*s)>St.TOWER.r+3&&!i.some(o=>e>o.x0-1&&e<o.x1+1&&n>o.z0-1&&n<o.z1+1)?1:0}for(let t of Pe)for(let e=0;e<wn;e++){let n=St.cellX(e),r=St.cellZ(e);n>=t.x0&&n<t.x1&&r>=t.z0&&r<t.z1&&(Ul[e]=t.id)}}var sp=[];for(let i=-14;i<=14;i++)for(let t=-14;t<=14;t++)sp.push([t,i,t*t+i*i]);sp.sort((i,t)=>i[2]-t[2]||i[1]-t[1]||i[0]-t[0]);var Zs=[1,-1,Pn,-Pn,Pn+1,Pn-1,-Pn+1,-Pn-1],iw=(i,t)=>di.tough[0]+di.tough[1]*(i.floors-t),Jo=0,rw=(i,t,e)=>{Jo=Math.imul(i^2654435769,2246822507)^Math.imul(t+2135587861,3266489909)^Math.imul(e+1,668265263),_s()};function _s(){Jo=Jo+1831565813|0;let i=Math.imul(Jo^Jo>>>15,1|Jo);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}var jo=class{constructor(t=null){this.on=t,this.left=new Uint8Array(Kn),this.wear=new Uint8Array(Kn),this.hole=new Uint8Array(Kn),this.spot=new Uint8Array(Kn),this.held=new Uint16Array(Kn),this.doom=new Uint8Array(Kn),this.gone=new Uint8Array(Qe.length),this.high=new Uint8Array(wn),this.dead=new Uint32Array(wn),this.reset()}reset(){this.tick=0,Pe.forEach((t,e)=>{this.left[e]=t.floors}),this.wear.fill(0),this.hole.fill(0),this.spot.fill(0),this.held.fill(0),this.doom.fill(255),this.gone.fill(0),this.high.fill(0),this.falls=[],this.drops=[],this.books={made:0,worn:0},this.news=[],this.levels=new Set,this.changed=0}say(t){this.on&&this.on(t)}solid(t){let e=Ul[t];return e>=0&&this.left[e]>0}free(t){return q1[t]===1&&!this.solid(t)}height(t){return this.high[t]/10}hit(t,e,n,r,s=255,o=0,a=0){let l=ew[t],c=0;if(!l)return 0;for(let h of Qe){let u=h.b;if(e<u.x0-l.r||e>u.x1+l.r||r<u.z0-l.r||r>u.z1+l.r)continue;let f=-1,m=1e9;for(let x=h.first;x<h.first+h.count;x++){let p=Pe[x],d=Gn(p.x0-e,0,e-p.x1),g=Gn(p.z0-r,0,r-p.z1),y=Ks(d*d+g*g);this.left[x]>0&&y<m&&(m=y,f=x)}for(let x=h.first;x<h.first+h.count;x++){if(!this.left[x])continue;let p=Pe[x],d=Gn(p.x0-e,0,e-p.x1),g=Gn(p.z0-r,0,r-p.z1),y=Gn(0,n-this.left[x]*rn),b=Ks(d*d+g*g+y*y);if(b>=l.r)continue;let v=ji(this.left[x]-1,Gn(0,$s(n/rn))),E=x===f?1:.55,w=Gr(l.dmg*E*(b<.8?1:1-(b-.8)/l.r));w>0&&(c++,this.hurt(p,v,w,s,e,r,o,a,l.hole&&x===f))}}return c}hurt(t,e,n,r,s,o,a,l,c){let h=t.id;if(this.doom[h]!==255&&this.doom[h]<=e)return;let u=this.wear[h]*2+n,f=s-(t.x0+t.x1)/2,m=o-(t.z0+t.z1)/2;if(u>=iw(t,e)){this.drop(t,e,this.tick+di.warn,ip(f-a*2,m-l*2),r);return}if(this.wear[h]=ji(255,Gr(u/2)),c){let x=-1,p=1e9;for(let d=0;d<4;d++){if(t.nb[d]>=0)continue;let g=[Il(s-t.x1),Il(s-t.x0),Il(o-t.z1),Il(o-t.z0)][d];g<p&&(p=g,x=d)}if(x>=0&&p<3){let d=x<2?t.z0:t.x0,g=(x<2?t.z1:t.x1)-d,y=x<2?o:s;this.hole[h]=e+1|x<<4,this.spot[h]=ji($s(g/3)-1,Gn(0,$s((y-d)/3)))}}this.news.push({t:"hurt",bay:h,wear:this.wear[h],hole:this.hole[h],spot:this.spot[h]}),this.say({t:"hurt",bay:h})}drop(t,e,n,r,s){if(this.doom[t.id]!==255&&this.doom[t.id]<=e||this.left[t.id]<=e)return;this.doom[t.id]=e;let o={t:"warn",bay:t.id,to:e,tick:n,dir:r,by:s};this.falls.push(o),this.news.push(o),this.say(o)}step(t=this.tick+1,e=!1){for(;this.tick<t;){if(this.tick++,this.falls.length)for(let n=0;n<this.falls.length;n++){let r=this.falls[n];r.tick>this.tick||(this.falls.splice(n--,1),this.fall(r,e))}if(this.drops.length){let n=0,r=this.drops,s=[];for(let o of r)o.tick<=this.tick?s.push(o):r[n++]=o;r.length=n;for(let o of s)this.land(o)}}}fall(t,e){let n=Pe[t.bay],r=n.id,s=this.left[r],o=t.to;if(this.doom[r]===o&&(this.doom[r]=255),s<=o)return;this.left[r]=o,this.wear[r]=0,(this.hole[r]&15)>o&&(this.hole[r]=this.spot[r]=0),this.changed++,this.say({t:"fall",bay:r,from:s,to:o,tick:this.tick,dir:t.dir,by:t.by});let a=Gr(n.area*rn*di.share*(s-o)/H1);this.books.made+=a;let l=a+this.held[r];this.held[r]=0;let[c,h]=Ll[t.dir],u=[],f=[],m=0;for(let g=0;g<4;g++){let y=n.nb[g];if(y>=0&&this.left[y]>o)continue;let b=Gn(.25,1+1.6*(_u[g][0]*c+_u[g][1]*h))*(y>=0?.6:1);u.push(g),f.push(b),m+=b}if(!u.length){this.held[r]=l,e||this.support(Qe[n.house],t.by);return}if(o>0){let g=ji(Gr(l*di.top),Gr(n.area/H1));this.held[r]=g,l-=g}rw(r,o*16+s,t.dir);let x=s-o,p=Gn(1,ji(l,x*Gn(4,Gr(n.area/9)))),d=0;for(let g=0;g<p;g++){let y=$s(l*(g+1)/p)-d;if(d+=y,!y)continue;let b=(o+x*(g+.5)/p)*rn,v,E;if(o===0&&_s()<di.stay)v=n.x0+_s()*(n.x1-n.x0),E=n.z0+_s()*(n.z1-n.z0),_s();else{let M=_s()*m,C=0;for(;C<u.length-1&&(M-=f[C])>0;)C++;C=u[C];let P=di.out[0]+(di.out[1]-di.out[0])*_s()*ji(1,.45+b/22),R=_s()*1.3-.15;v=C===0?n.x1+P:C===1?n.x0-P:n.x0+R*(n.x1-n.x0),E=C===2?n.z1+P:C===3?n.z0-P:n.z0+R*(n.z1-n.z0)}let w=this.nearest(v,E);if(w<0){this.held[r]+=y;continue}let _=Gn(.6,b+rn/2-this.high[w]/10);this.drops.push({tick:this.tick+Gn(1,Gr(Ks(2*_/9.81)/wu)),cell:w,units:y,by:t.by,bay:r})}if(o===0)for(let g of aw(n))this.settle(g);e||this.support(Qe[n.house],t.by)}nearest(t,e){let n=St.cellOf(t,e),r=n%Pn,s=$s(n/Pn);for(let[o,a]of sp){let l=r+o,c=s+a;if(l<0||c<0||l>=Pn||c>=Pn)continue;let h=c*Pn+l;if(this.free(h))return h}return-1}land(t){let e=this.free(t.cell)?t.cell:this.nearest(St.cellX(t.cell),St.cellZ(t.cell));this.put(e,t.units),this.changed++,this.say({t:"land",cell:e,units:t.units,tick:this.tick,by:t.by,bay:t.bay}),this.settle(e)}put(t,e){for(;e>0;){let n=ji(e,255-this.high[t]);if(this.high[t]+=n,e-=n,e&&(this.settle(t),this.high[t]===255))throw new Error("rubble over 25 m")}}settle(t){if(!this.free(t))return;let e=this.high,n=sw,r=0,s=0;n[s++]=t,ys[t]=1;for(let o of Zs)ys[t+o]||(n[s++&Dl]=t+o,ys[t+o]=1);for(;r<s;){let o=n[r++&Dl];if(ys[o]=0,!(!e[o]||!this.free(o)))for(;;){let a=-1,l=0;for(let h=0;h<8;h++){let u=o+Zs[h],f=h<4?di.slope:40,m=e[o]-e[u]-f;m>l&&this.free(u)&&(h<4||this.free(o+Zs[h===4||h===6?0:1])&&this.free(o+Zs[h<6?2:3]))&&(l=m,a=u)}if(a<0)break;let c=l+1>>1;e[o]-=c,e[a]+=c,this.treading&&(this.levels.add(o),this.levels.add(a)),ys[a]||(ys[a]=1,n[s++&Dl]=a);for(let h of Zs)e[o+h]>e[o]&&!ys[o+h]&&(ys[o+h]=1,n[s++&Dl]=o+h)}}}eff(t){return t<0?0:ji(this.left[t],this.doom[t])}support(t,e){let n=!0;for(;n;){n=!1;for(let _=t.first;_<t.first+t.count;_++){let M=Pe[_],C=this.eff(_);if(C<=2)continue;let P=0,R=0,A=0,z=0;for(let O of M.nb){if(O<0)continue;P++;let st=this.eff(O);st>=C-2&&R++,st>A?(z=A,A=st):st>z&&(z=st)}if(P-R<2&&(R>0||P===0))continue;let I=Gn(1,P>1?z+1:A+1);if(I>=C)continue;let D=0,B=0;M.nb.forEach((O,st)=>{O>=0&&this.eff(O)<C-2&&(D+=_u[st][0],B+=_u[st][1])}),this.drop(M,I,this.tick+4,ip(D+.01,B),e),n=!0}}if(this.gone[t.id]||t.count<2)return;let r=Gn(1,$s(t.b.floors*.34)),s=0,o=0,a=0,l=0,c=0,h=0,u=0;for(let _=t.first;_<t.first+t.count;_++){let M=Pe[_],C=(M.x0+M.x1)/2,P=(M.z0+M.z1)/2;s+=M.area,this.eff(_)<=r-(t.b.floors>3?0:1)?(o+=M.area,c+=C*M.area,h+=P*M.area):(a+=C*M.area,l+=P*M.area,u=Gn(u,this.eff(_)))}if(!o||u<3||o>=s)return;let f=a/(s-o),m=l/(s-o),x=(f-t.cx)/(t.b.x1-t.b.x0)*2,p=(m-t.cz)/(t.b.z1-t.b.z0)*2,d=o/s;if(d<.5&&!(d>=di.lean-.01&&Ks(x*x+p*p)>=di.off))return;this.gone[t.id]=1;let g=c/o-f,y=h/o-m,b=Ks(g*g+y*y)||1,v=ip(g,y),E=[],w=-1e9;for(let _=t.first;_<t.first+t.count;_++)if(this.eff(_)>0){let M=Pe[_],C=(((M.x0+M.x1)/2-t.cx)*g+((M.z0+M.z1)/2-t.cz)*y)/b;w=Gn(w,C),E.push([C,M])}E.sort((_,M)=>M[0]-_[0]||_[1].id-M[1].id);for(let[_,M]of E)this.drop(M,0,this.tick+di.warn+Gr((w-_)/5),v,e)}tread(t,e=1){let n=ji(e,this.high[t]);if(!n)return 0;this.high[t]-=n,this.books.worn+=n,this.changed++,this.levels.add(t);for(let r of Zs)this.high[t+r]-this.high[t]>di.slope&&(this.treading=!0,this.settle(t+r),this.treading=!1);return n}total(){let t=0;for(let e=0;e<wn;e++)t+=this.high[e];for(let e=0;e<Kn;e++)t+=this.held[e];for(let e of this.drops)t+=e.units;return t}takeNews(){let t=[],e=new Map;for(let r of this.news)r.t==="warn"?t.push(r):e.set(r.bay,r);if(!t.length&&!e.size&&!this.levels.size)return null;let n=new bu;n.vu(t.length);for(let r of t)n.u16(r.bay).u8(r.to|r.dir<<4).u8(r.tick-this.tick).u8(r.by);n.vu(e.size);for(let r of e.values())n.u16(r.bay).u8(r.wear).u8(r.hole).u8(r.spot);n.vu(this.levels.size);for(let r of this.levels)n.u16(r).u8(this.high[r]);return this.news.length=0,this.levels.clear(),n.done()}apply(t){let e=new Mu(t);for(let n=e.vu();n>0;n--){let r=e.u16(),s=e.u8(),o=this.tick+e.u8(),a=e.u8(),l={t:"warn",bay:r,to:s&15,dir:s>>4,tick:o,by:a};this.doom[r]=l.to,this.falls.push(l),this.say(l)}for(let n=e.vu();n>0;n--){let r=e.u16();this.wear[r]=e.u8(),this.hole[r]=e.u8(),this.spot[r]=e.u8(),this.say({t:"hurt",bay:r})}for(let n=e.vu();n>0;n--){let r=e.u16();this.high[r]=e.u8(),this.changed++}}snapshot(){let t=new bu;t.vu(this.tick).vu(this.books.made).vu(this.books.worn);let e=-1,n=0,r=o=>this.left[o]!==Pe[o].floors||this.wear[o]||this.hole[o]||this.held[o]||this.doom[o]!==255;for(let o=0;o<Kn;o++)r(o)&&n++;t.vu(n);for(let o=0;o<Kn;o++)if(r(o)){t.vu(o-e-1),e=o;let a=this.wear[o]||this.hole[o]||this.held[o]||this.doom[o]!==255;t.u8(this.left[o]|(a?16:0)),a&&t.u8(this.wear[o]).u8(this.hole[o]).u8(this.spot[o]).u8(this.doom[o]).vu(this.held[o])}let s=[];this.gone.forEach((o,a)=>{o&&s.push(a)}),t.vu(s.length);for(let o of s)t.u8(o);t.vu(this.falls.length);for(let o of this.falls)t.u16(o.bay).u8(o.to|o.dir<<4).vu(o.tick-this.tick).u8(o.by);t.vu(this.drops.length);for(let o of this.drops)t.vu(o.tick-this.tick).u16(o.cell).vu(o.units).u8(o.by).u16(o.bay);for(let o=0;o<wn;){let a=o;for(;a<wn&&!this.high[a];)a++;if(a===wn)break;let l=a;for(;l<wn&&this.high[l];)l++;t.vu(a-o+1).vu(l-a);for(let c=a;c<l;c++)t.u8(this.high[c]);o=l}return t.vu(0),t.done()}restore(t){let e=new Mu(t),n=this.on;this.on=null,this.reset(),this.tick=e.vu(),this.books.made=e.vu(),this.books.worn=e.vu();let r=-1;for(let s=e.vu();s>0;s--){r+=e.vu()+1;let o=e.u8();this.left[r]=o&15,o&16&&(this.wear[r]=e.u8(),this.hole[r]=e.u8(),this.spot[r]=e.u8(),this.doom[r]=e.u8(),this.held[r]=e.vu())}for(let s=e.vu();s>0;s--)this.gone[e.u8()]=1;for(let s=e.vu();s>0;s--){let o=e.u16(),a=e.u8();this.falls.push({t:"warn",bay:o,to:a&15,dir:a>>4,tick:this.tick+e.vu(),by:e.u8()})}for(let s=e.vu();s>0;s--)this.drops.push({tick:this.tick+e.vu(),cell:e.u16(),units:e.vu(),by:e.u8(),bay:e.u16()});for(let s=0;;){let o=e.vu();if(!o)break;s+=o-1;for(let a=e.vu();a>0;a--)this.high[s++]=e.u8()}return this.on=n,this.changed++,this}},Dl=65535,sw=new Uint16Array(Dl+1),ys=new Uint8Array(wn+2*Pn),ow=[];function aw(i){return ow[i.id]??=(()=>{let t=[];for(let e=0;e<wn;e++)Ul[e]===i.id&&t.push(e);return t})()}var bu=class{constructor(){this.a=[]}u8(t){return this.a.push(t&255),this}u16(t){return this.a.push(t&255,t>>8&255),this}vu(t){for(;t>127;)this.a.push(t&127|128),t>>>=7;return this.a.push(t),this}done(){return Uint8Array.from(this.a)}},Mu=class{constructor(t){this.b=t,this.n=0}u8(){return this.b[this.n++]}u16(){return this.b[this.n++]|this.b[this.n++]<<8}vu(){let t=0;for(let e=0;e<35;e+=7){let n=this.u8();if(t|=(n&127)<<e,n<128)break}return t>>>0}};function op(i,t){if(!t)return 1;switch(i){case"horde":return t<8?1+t*.04:t<25?3.3:ji(9,6+(t-25)*.1);case"wick":return t<8?1+t*.03:t<25?2.5:ji(8,5+(t-25)*.1);case"anvil":return t<8?1+t*.01:t<25?5:1/0;case"rain":return t<8?1+t*.04:1/0;default:return 1}}var lw={anvil:!0,rain:!0};function cw(i,t,e){let n=Ul[e];if(n>=0){if(i.left[n]>0)return 1/0}else if(St.grid.walk[e]){if(lw[t]&&!St.grid.nav[e]&&!hw(i,e))return 1/0}else return 1/0;return op(t,i.high[e])}function hw(i,t){for(let e of Zs){let n=Ul[t+e];if(n>=0){if(i.left[n]>0)return!1}else if(!St.grid.walk[t+e])return!1}return!0}var V1=[1,-1,0,0,1,1,-1,-1],W1=[0,0,1,-1,1,-1,1,-1],rp=512,Nl=class{constructor(t){this.kind=t,this.dist=new Int32Array(wn).fill(2147483647),this.next=new Int32Array(wn).fill(-1),this.D=new Int32Array(wn),this.T=new Int32Array(wn),this.w=new Float32Array(wn),this.head=new Int32Array(rp),this.fwd=new Int32Array(wn),this.back=new Int32Array(wn),this.busy=!1}start(t,e){this.D.fill(2147483647),this.T.fill(-1),this.head.fill(-1);for(let n=0;n<wn;n++)this.w[n]=cw(t,this.kind,n);this.at=0,this.held=0,this.busy=!0;for(let n of e)this.D[n]=0,this.link(n,0)}link(t,e){let n=e%rp,r=this.head[n];this.fwd[t]=r,this.back[t]=-1-n,r>=0&&(this.back[r]=t),this.head[n]=t,this.held++}drop(t){let e=this.fwd[t],n=this.back[t];n<0?this.head[-1-n]=e:this.fwd[n]=e,e>=0&&(this.back[e]=n),this.held--}work(t=1e9){if(!this.busy)return!0;let{D:e,T:n,w:r}=this;for(;this.held&&t>0;){let a=this.head[this.at%rp];if(a<0){this.at++;continue}this.drop(a),t--;let l=a%Pn,c=a/Pn|0,h=e[a];for(let u=0;u<8;u++){let f=l+V1[u],m=c+W1[u];if(f<0||m<0||f>=Pn||m>=Pn)continue;let x=m*Pn+f,p=r[x];if(p===1/0||u>3&&(r[a+V1[u]]===1/0||r[a+W1[u]*Pn]===1/0))continue;let d=h+Gr((u<4?10:14)*(p+(r[a]===1/0?p:r[a]))/2);d>=e[x]||(e[x]!==2147483647&&this.drop(x),e[x]=d,n[x]=a,this.link(x,d))}}if(this.held)return!1;this.busy=!1;let s=this.dist,o=this.next;return this.dist=this.D,this.next=this.T,this.D=s,this.T=o,!0}},Su=(()=>{let i=[];for(let t=0;t<wn;t++)if(St.grid.walk[t]){let e=St.cellX(t)-St.TOWER.x,n=St.cellZ(t)-St.TOWER.z;Ks(e*e+n*n)<St.TOWER.r+4&&i.push(t)}return i})();var{sqrt:Fl,abs:X1,min:Qo,max:uw,floor:Y1}=Math,fw=9.81,$1=1024,Eu=class{constructor(t,e,n,r){this.cap=t,this.world=e,this.onHit=n,this.onRest=r;let s=o=>new Float32Array(t*o);this.p=s(3),this.v=s(3),this.q=s(4),this.w=s(3),this.h=s(3),this.wait=s(1),this.age=s(1),this.calm=s(1),this.r=s(1),this.out=s(2),this.live=new Uint8Array(t),this.hits=new Uint8Array(t),this.top=0,this.n=0,this.head=new Int16Array($1),this.link=new Int16Array(t),this.free=0}add(){let t=this.free;for(;t<this.cap&&this.live[t];)t++;return t>=this.cap?-1:(this.free=t+1,this.live[t]=1,this.hits[t]=0,this.wait[t]=this.age[t]=this.calm[t]=0,this.out[t*2]=this.out[t*2+1]=0,t>=this.top&&(this.top=t+1),this.n++,t)}remove(t){if(this.live[t])for(this.live[t]=0,this.n--,t<this.free&&(this.free=t);this.top&&!this.live[this.top-1];)this.top--}clear(){this.live.fill(0),this.n=this.top=this.free=0}step(t){let e=t>.0175?Qo(4,Math.ceil(t*60-.05)):1;for(let n=0;n<e;n++)this.sub(t/e);this.n>1&&this.shove(t)}sub(t){let{p:e,v:n,q:r,w:s,h:o,live:a,wait:l,age:c,calm:h,r:u,out:f}=this,{F:m,S:x}=this.world;for(let p=0,d=this.top;p<d;p++){if(!a[p])continue;if(l[p]>0){l[p]-=t;continue}let g=p*3,y=p*4;if(c[p]+=t,e[g]>195||e[g]<-195||e[g+2]>195||e[g+2]<-195){this.onRest(p);continue}n[g+1]-=fw*t;let b=e[g]+=n[g]*t,v=e[g+1]+=n[g+1]*t,E=e[g+2]+=n[g+2]*t,w=s[g],_=s[g+1],M=s[g+2],C=r[y],P=r[y+1],R=r[y+2],A=r[y+3],z=t*.5,I=C+z*(w*A+_*R-M*P),D=P+z*(_*A+M*C-w*R),B=R+z*(M*A+w*P-_*C),O=A-z*(w*C+_*P+M*R),st=1/Fl(I*I+D*D+B*B+O*O);C=r[y]=I*st,P=r[y+1]=D*st,R=r[y+2]=B*st,A=r[y+3]=O*st;let L=(b+204)/3|0,F=(E+204)/3|0,G=x[F*136+L];if(G>v+.4&&c[p]>.05){let H=0,Wt=0;x[F*136+((b+.7+204)/3|0)]<v?H=1:x[F*136+((b-.7+204)/3|0)]<v?H=-1:x[((E+.7+204)/3|0)*136+L]<v?Wt=1:x[((E-.7+204)/3|0)*136+L]<v?Wt=-1:(H=f[p*2],Wt=f[p*2+1]),e[g]+=H*t*6,e[g+2]+=Wt*t*6;let Ct=n[g]*H+n[g+2]*Wt;Ct<.5&&(n[g]+=H*(.5-Ct),n[g+2]+=Wt*(.5-Ct))}let it=G;if(G<0){let Ut=b+320,H=E+320,Wt=Ut|0,Ct=H|0,Gt=Ct*640+Wt,xt=Ut-Wt,ct=H-Ct;it=(m[Gt]*(1-xt)+m[Gt+1]*xt)*(1-ct)+(m[Gt+640]*(1-xt)+m[Gt+641]*xt)*ct}else G>v+.4&&(it=0);if(v<it-.3&&(v=e[g+1]=Qo(it-.3,v+.16),n[g+1]<-2&&(n[g+1]*=.5)),v-u[p]>it+.8+u[p]*.5)continue;let lt=o[g],K=o[g+1],vt=o[g+2],V=(1-2*(P*P+R*R))*lt,ut=2*(C*P+R*A)*lt,ht=2*(C*R-P*A)*lt,Mt=2*(C*P-R*A)*K,$t=(1-2*(C*C+R*R))*K,Rt=2*(P*R+C*A)*K,le=2*(C*R+P*A)*vt,re=2*(P*R-C*A)*vt,Qt=(1-2*(C*C+P*P))*vt,Te=3.6/(lt*lt+K*K+vt*vt),Ie=.62,Oe=0,Nt=0,ke=0;for(let Ut=0;Ut<8;Ut++){let H=Ut&1?1:-1,Wt=Ut&2?1:-1,Ct=Ut&4?1:-1,Gt=V*H+Mt*Wt+le*Ct,xt=ut*H+$t*Wt+re*Ct,ct=ht*H+Rt*Wt+Qt*Ct,At=b+Gt,qt=E+ct,U=At+320,T=qt+320,nt=U|0,Et=T|0,gt=Et*640+nt,Y=U-nt,Q=T-Et,X=m[gt],$=m[gt+1],at=m[gt+640],N=m[gt+641],J=x[((qt+204)/3|0)*136+((At+204)/3|0)],j=J>=0?J:(X*(1-Y)+$*Y)*(1-Q)+(at*(1-Y)+N*Y)*Q,ft=j-v-xt;if(ft<0||ft>1.2&&J>=0)continue;Nt++,ft>Oe&&(Oe=ft);let dt=J>=0?0:(X-$)*(1-Q)+(at-N)*Q,pt=J>=0?0:(X-at)*(1-Y)+($-N)*Y,kt=X1(dt)<1.5?dt:0,ee=1,_t=X1(pt)<1.5?pt:0,Yt=1/Fl(kt*kt+1+_t*_t);kt*=Yt,ee*=Yt,_t*=Yt;let ne=n[g]+_*ct-M*xt,Dt=n[g+1]+M*Gt-w*ct,Jt=n[g+2]+w*xt-_*Gt,ie=ne*kt+Dt*ee+Jt*_t;if(ie>=0)continue;-ie>ke&&(ke=-ie);let si=xt*_t-ct*ee,Ts=ct*kt-Gt*_t,jn=Gt*ee-xt*kt,oi=-ie*(ie<-2.5?1.14:1)/(1+Te*(si*si+Ts*Ts+jn*jn)),xr=kt*oi,hn=ee*oi,Ln=_t*oi,Ai=ne-ie*kt,$r=Dt-ie*ee,Zr=Jt-ie*_t,Ri=Fl(Ai*Ai+$r*$r+Zr*Zr);if(Ri>1e-4){let Ci=Qo(Ie*oi,Ri/(1+Te*(Gt*Gt+xt*xt+ct*ct)))/Ri;xr-=Ai*Ci,hn-=$r*Ci,Ln-=Zr*Ci}n[g]+=xr,n[g+1]+=hn,n[g+2]+=Ln,w+=Te*(xt*Ln-ct*hn),_+=Te*(ct*xr-Gt*Ln),M+=Te*(Gt*hn-xt*xr)}if(Nt){e[g+1]+=Qo(Oe*.3,.14);let Ut=c[p]>4?6:1.6,H=1-Qo(.5,Ut*t);w*=H,_*=H,M*=H;let Wt=1-Qo(.5,(c[p]>4?5:.8)*t);n[g]*=Wt,n[g+2]*=Wt,(f[p*2]||f[p*2+1])&&G>=0&&G<=v+.4&&(n[g]+=f[p*2]*5*t,n[g+2]+=f[p*2+1]*5*t)}let Ce=w*w+_*_+M*M;if(Ce>90){let Ut=9.5/Fl(Ce);w*=Ut,_*=Ut,M*=Ut}if(s[g]=w,s[g+1]=_,s[g+2]=M,ke>3.2&&this.onHit(p,ke),!a[p])continue;let we=c[p]>5?.6:c[p]>2.5?.22:.1,It=n[g]*n[g]+n[g+1]*n[g+1]+n[g+2]*n[g+2]+(w*w+_*_+M*M)*u[p]*u[p]*.5;h[p]=Nt>(c[p]>3?0:1)&&It<we?h[p]+t:uw(0,h[p]-t),(h[p]>.22||c[p]>7&&(Nt||v<it+u[p]))&&this.onRest(p)}}shove(){let{p:t,v:e,w:n,r,live:s,wait:o,age:a,head:l,link:c}=this,h=(u,f)=>(Math.imul(u,73)^Math.imul(f,179))&$1-1;l.fill(-1);for(let u=0;u<this.top;u++){if(!s[u]||o[u]>0||a[u]<.35||r[u]<.5)continue;let f=Y1(t[u*3]/2.4),m=Y1(t[u*3+2]/2.4),x=h(f,m);for(let p=l[x],d=0;p>=0&&d<6;p=c[p],d++){let g=t[u*3]-t[p*3],y=t[u*3+1]-t[p*3+1],b=t[u*3+2]-t[p*3+2],v=(r[u]+r[p])*.62,E=g*g+y*y+b*b;if(E>v*v||E<1e-4)continue;let w=1/Fl(E),_=u*3,M=p*3,C=((e[_]-e[M])*g+(e[_+1]-e[M+1])*y+(e[_+2]-e[M+2])*b)*w;if(C>.2)continue;let P=r[u]*r[u]*r[u],R=r[p]*r[p]*r[p],A=(.25-C)*.7,z=A*R/(P+R),I=A*P/(P+R);e[_]+=g*w*z,e[_+1]+=y*w*z*.5,e[_+2]+=b*w*z,e[M]-=g*w*I,e[M+1]-=y*w*I*.5,e[M+2]-=b*w*I,n[_]+=b*w*z*.5,n[_+2]-=g*w*z*.5}c[u]=l[x],l[x]=u}}};var Vr=10,He=nn(5150),ap=Math.PI*2;function dw(i,t){let e=i.map(n=>[...n,0]);for(;e.length<Vr;){let n=0,r=0;for(let u=0;u<e.length;u++){let f=e[(u+1)%e.length],m=Math.hypot(f[0]-e[u][0],f[1]-e[u][1]);m>r&&(r=m,n=u)}let s=e[(n+1)%e.length],o=e[n],a=He.range(.35,.65),l=-(s[1]-o[1])/r,c=(s[0]-o[0])/r,h=He.range(-1,.45)*t*r;e.splice(n+1,0,[o[0]+(s[0]-o[0])*a-l*h,o[1]+(s[1]-o[1])*a-c*h,1])}return e.slice(0,Vr).map(n=>[n[0],n[1]])}var pw=(i,t,e,n)=>{let r=[];for(let s=0;s<i.length;s++){let o=i[s],a=i[(s+1)%i.length],l=o[0]*t+o[1]*e-n,c=a[0]*t+a[1]*e-n;if(l<=0&&r.push(o),l*c<0){let h=l/(l-c);r.push([o[0]+(a[0]-o[0])*h,o[1]+(a[1]-o[1])*h])}}return r},mw=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],r=i[(e+1)%i.length];t+=n[0]*r[1]-n[1]*r[0]}return t/2},gw=i=>{let t=0,e=0,n=0;for(let r=0;r<i.length;r++){let s=i[r],o=i[(r+1)%i.length],a=s[0]*o[1]-s[1]*o[0];t+=(s[0]+o[0])*a,e+=(s[1]+o[1])*a,n+=a}return[t/n/3,e/n/3]},Z1=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]],bs=[],lp=(i,t,e=[])=>{let[n,r]=gw(i),s=dw(i.map(([l,c])=>[l-n,c-r]),t),o=0,a=0;for(let[l,c]of s)o=Math.max(o,Math.abs(l)),a=Math.max(a,Math.abs(c));return bs.push({pts:s,cx:n,cy:r,hx:o,hy:a,share:mw(i),kids:e}),bs.length-1},zl=[],ta=[];for(let i=0;i<7;i++){let t=[],e=3+i%3;for(let s=0;s<e;s++){let o=null,a=-1;for(let l=0;l<12;l++){let c=[He.range(-.42,.42),He.range(-.42,.42)],h=Math.min(9,...t.map(u=>Math.hypot(u[0]-c[0],u[1]-c[1])));h>a&&(a=h,o=c)}t.push(o)}let n=t.map((s,o)=>{let a=Z1;return t.forEach((l,c)=>{if(c!==o){let h=l[0]-s[0],u=l[1]-s[1];a=pw(a,h,u,h*(l[0]+s[0])/2+u*(l[1]+s[1])/2)}}),lp(a,.045)}),r=Z1.map(([s,o])=>[s*He.range(.93,1),o*He.range(.94,1)]);zl.push(lp(r,.035,n))}for(let i=0;i<7;i++){let t=[],e=5+i%3;for(let n=0;n<e;n++){let r=(n+He.range(-.3,.3))/e*ap,s=He.range(.34,.55);t.push([Math.cos(r)*s,Math.sin(r)*s])}ta.push(lp(t,.1))}var K1=(()=>{let i=bs.length,t=new Float32Array(Vr*2*i*4);bs.forEach((n,r)=>n.pts.forEach(([s,o],a)=>{let l=ta.includes(r),c=(r*Vr*2+a*2)*4,h=l?He.range(.45,.95):He.range(.88,1);t.set([s,o,l?He.range(.55,1):1,0,s*h,o*h,l?He.range(.5,1):1,0],c)}));let e=new an(t,Vr*2,i,Hn,ii);return e.needsUpdate=!0,e})();function cp(){let i=[],t=[],e=(r,s,o)=>{i.push(r,s,0),t.push(o,0,0)};for(let r=0;r<Vr;r++){let s=(r+1)%Vr;e(Vr,0,0),e(r,0,0),e(s,0,0),e(Vr,1,1),e(s,1,1),e(r,1,1),e(r,0,2),e(r,1,2),e(s,1,2),e(r,0,2),e(s,1,2),e(s,0,2)}for(let r=0;r<4;r++)for(let s=0;s<2;s++)for(let[o,a]of[[s,-1],[s,1],[s+1,1],[s,-1],[s+1,1],[s+1,-1]])i.push(r,0,1+r),t.push(3,o/2,a);let n=new un;return n.setAttribute("position",new ue(i,3)),n.setAttribute("f",new ue(t,3)),n.instanceCount=0,n}function J1(i=13){let t=[],e=[],n=new ae,r=new q,s=new En,o=new On,a=[2.3,1.7,1.35,1,.85,.8,.62,.55,.5,.42,.4,.34,.3],l=0;for(let h=0;h<i;h++){let u=a[h],f=h<4||h===6,m=5+h%3,x=h===0?.3:He.range(-1.9,1.9),p=h===0?-.4:He.range(-1.9,1.9),d=[.35,.6,.25,.9,.12,.45,.2,.08,.5,.1,.3,.05,.2][h],g=[0,2,0,1,1,0,2,1,0,1,4,0,1][h],y=[],b=[];for(let E=0;E<m;E++){let w=(E+He.range(-.28,.28))/m*ap,_=u*He.range(.36,.56);y.push([Math.cos(w)*_,f?.13:u*He.range(.18,.36),Math.sin(w)*_]);let M=He.range(.75,1.1);b.push([Math.cos(w)*_*M,-(f?.13:u*He.range(.2,.36)),Math.sin(w)*_*M])}n.compose(r.set(0,f?u*.12:u*.06,0),s.setFromEuler(o.set(He.range(-.55,.55)*(f?1:.7),He()*ap,He.range(-.55,.55)*(f?1:.7))),new q(1,1,1));for(let E of[y,b])E.forEach((w,_)=>{r.set(...w).applyMatrix4(n),E[_]=[r.x,r.y,r.z]});let v=(...E)=>{for(let w of E)t.push(...w),e.push(x,p,d,g)};for(let E=1;E+1<m;E++)v(y[0],y[E+1],y[E]);for(let E=0;E<m;E++){let w=(E+1)%m;v(y[E],y[w],b[w]),v(y[E],b[w],b[E])}if(h===0||h===2)for(let E=0;E<3;E++){let w=y[E],_=He.range(.5,1.1),M=[w[0]*1,w[1]-.08,w[2]],C=[w[0]*(1.4+_*.3),w[1]+_*.35,w[2]*(1.4+_*.2)],P=[C[0]*1.12,C[1]+He.range(-.35,.4),C[2]*1.12],R=.035;for(let[A,z]of[[M,C],[C,P]])for(let[I,D]of[[R,0],[0,R]]){let B=(O,st)=>{t.push(O[0]+I*st,O[1]+D*st,O[2]+(I?R*.3:0)*st),e.push(x,p,d,3)};B(A,-1),B(A,1),B(z,1),B(A,-1),B(z,1),B(z,-1)}}h===4&&(l=t.length/3)}let c=new un;return c.setAttribute("position",new ue(t,3)),c.setAttribute("e",new ue(e,4)),c.instanceCount=0,c.userData={all:t.length/3,few:l},c}var Tu=Uint8Array.from({length:4096},()=>He()*256|0),hp=new an(Tu,64,64,cr);hp.needsUpdate=!0;var xw=(i,t,e)=>{let n=e[0]*1.6,r=Math.cos(n),s=Math.sin(n),o=Math.abs(i*r+t*s),a=Math.abs(t*r-i*s)*(.75+e[2]*.9);return Math.max(o,a,(o+a)*.74)*(.75+e[3]*.6)};function j1(){let e=new Uint8Array(262144),n=new Float32Array(256*256),r=[],s=[],o=[];for(let c=0;c<289;c++)r.push(He()),s.push(He()),o.push([He.range(-1,1),He.range(-1,1),He(),He()]);let a=new Uint8Array(256*256);for(let c=0;c<256;c++)for(let h=0;h<256;h++){let u=h/256*17,f=c/256*17,m=Math.floor(u),x=Math.floor(f),p=9,d=9,g=0,y=0,b=0;for(let v=-1;v<=1;v++)for(let E=-1;E<=1;E++){let w=(x+v+17)%17*17+(m+E+17)%17,_=m+E+r[w]-u,M=x+v+s[w]-f,C=xw(_,M,o[w]);C<p?(d=p,p=C,g=w,y=_,b=M):C<d&&(d=C)}n[c*256+h]=Math.min(1,(d-p)*2.6)*(.55+o[g][2]*.45)+(y*o[g][0]+b*o[g][1])*.7,a[c*256+h]=o[g][3]*255,e[(c*256+h)*4+2]=255*Math.min(1,Math.max(0,(d-p)*5.5))}for(let c=0;c<256;c++)for(let h=0;h<256;h++){let u=(c*256+h)*4,f=n[c*256+(h+1)%256]-n[c*256+(h+256-1)%256],m=n[(c+1)%256*256+h]-n[(c+256-1)%256*256+h];e[u]=Math.max(0,Math.min(255,127.5-f*190)),e[u+1]=Math.max(0,Math.min(255,127.5-m*190)),e[u+3]=a[c*256+h]}let l=new an(e,256,256);return l.wrapS=l.wrapT=ns,l.magFilter=Be,l.minFilter=ni,l.generateMipmaps=!0,l.needsUpdate=!0,l}function Q1(){let i=[],t=[],e=(l,c,h,u,f=0,m=0,x=0)=>{i.push(f,m,x),t.push(l,c,h,u)},n=(l,c,h,u,f,m)=>{for(let[x,p]of[h,u,f,h,f,m])e(l,c,x,p)};for(let l=0;l<4;l++)for(let c=0;c<12;c++)e(0,l,0,2),e(0,l,c,0),e(0,l,c+1,0),n(0,l,[c,0],[c+1,0],[c+1,1],[c,1]);for(let l=0;l<4;l++)for(let c=0;c<12;c++)n(1,l,[c,0],[c+1,0],[c+1,1],[c,1]),n(1,l,[c,1],[c+1,1],[c+1,2],[c,2]);for(let l=0;l<2;l++)for(let c=0;c<12;c++)n(2,l,[c,0],[c+1,0],[c+1,1],[c,1]),n(2,l,[c,1],[c+1,1],[c+1,2],[c,2]),n(2,l,[c,3],[c+1,3],[c+1,2],[c,2]);let s=i.length/3,o=new _i(1,1,1).translate(0,.5,0).toNonIndexed().attributes.position.array;for(let l=0;l<4;l++)for(let c=0;c<o.length;c+=3)e(4,l,0,0,o[c],o[c+1],o[c+2]);for(let l=0;l<4;l++)for(let c=0;c<o.length;c+=3)e(5,l,0,0,o[c],o[c+1],o[c+2]);for(let l=0;l<4;l++)for(let c=0;c<7;c++)for(let[h,u]of[[0,1],[1,2]])n(3,l,[c,h*2],[c,h*2+1],[c,u*2+1],[c,u*2]);let a=new un;return a.setAttribute("position",new ue(i,3)),a.setAttribute("q",new ue(t,4)),a.instanceCount=0,a.userData={all:i.length/3,few:s},a}var Ol=136,tx=204,Oi=3,Wr=new Uint8Array(Ol*Ol*4),kl=new an(Wr,Ol,Ol);kl.minFilter=kl.magFilter=An;kl.needsUpdate=!0;var qr={tRuin:{value:kl},uRuin:{value:0}},nx=Pe.map(()=>[]),vw=(i,t)=>((t+tx)/Oi|0)*Ol+((i+tx)/Oi|0);for(let i of Pe)for(let t=i.z0-Oi;t<i.z1+Oi;t+=Oi)for(let e=i.x0-Oi;e<i.x1+Oi;e+=Oi){let n=e<i.x0?1:e>=i.x1?-1:0,r=t<i.z0?1:t>=i.z1?-1:0,s=Qe[i.house].b,o=e<s.x0||e>=s.x1||t<s.z0||t>=s.z1;if((n||r)&&!o)continue;let a=vw(e+1.5,t+1.5);(n||r)&&Wr[a*4+3]&&n&&r||(Wr[a*4]=255,Wr[a*4+3]=n+1+(r+1)*3|32,nx[i.id].push(a,n||r?-1:(e-i.x0)/Oi,(t-i.z0)/Oi))}function ix(i,t,e,n,r,s){let o=Pe[i],a=t>=o.floors?255:t*16|0,l=e>>4,c=Math.min(255,r*255|0),h=nx[i],u=(o.x1-o.x0)/Oi,f=(o.z1-o.z0)/Oi;for(let m=0;m<h.length;m+=3){let x=h[m]*4,p=h[m+1],d=h[m+2];Wr[x]=a,Wr[x+1]=e&&p>=0&&(l<2?d===n&&p===(l?0:u-1):p===n&&d===(l===3?0:f-1))?e:0,Wr[x+2]=c,Wr[x+3]=Wr[x+3]&47|(s?16:0)}kl.needsUpdate=!0}var up=`
float rh(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float r1(float i,float w){float h=rh(vec2(i+311.,w*7.+97.));return h*h*h*2.1+.12;}
float rag(float u,float line){float a=u/.75,i=floor(a+.001),w=floor(line/3.+.5);return mix(r1(i,w),r1(i+1.,w),a-i);}
float rl(float u,float w){float i=floor(u);return mix(rh(vec2(i+17.,w)),rh(vec2(i+18.,w)),smoothstep(0.,1.,u-i));}`,rx=`
uniform sampler2D tRuin;uniform float uRuin;float rCrk=0.,rEdge=9.,rSoot=0.;${up}
vec4 rT(vec2 p){return texelFetch(tRuin,ivec2(clamp((p+204.)/3.,0.,135.)),0)*255.;}
bool ruinCut(vec3 w,vec3 n){
  bool up=abs(n.y)>.5,xw=abs(n.x)>abs(n.z);vec2 p=w.xz-(up?vec2(0.):n.xz*.3);vec4 t=rT(p);int a=int(t.a+.5);if((a&16)==0)return false;int d=a&15;
  if(d!=4){vec2 f=fract((p+204.)/3.)*3.;int ex=d%3-1,ez=d/3-1;float gx=ex>0?3.-f.x:ex<0?f.x:0.,gz=ez>0?3.-f.y:ez<0?f.y:0.;if(max(gx,gz)>2.)return false;}
  rCrk=t.b/255.;int g=int(t.g+.5);
  if(g>0&&!up){int s=g>>4;if(s==(xw?(n.x>0.?0:1):(n.z>0.?2:3))){float al=xw?w.z:w.x,du=al-(floor(al/3.)*3.+1.5),dv=w.y-(float((g&15)-1)*${rn.toFixed(1)}+1.55),an=atan(dv,du);float r=length(vec2(du/1.32,dv/1.45))+(rl(an*3.2+9.,al-du)-.5)*.42;if(r<.9)return true;rSoot=1.-smoothstep(.9,1.75,r);rEdge=(r-.9)*1.6;}}
  float s=(rl(w.y*1.4,floor((xw?w.x:w.z)/3.+.5))-.45)*1.7;vec2 q=p;if(up)q+=vec2(rl(w.z*1.3,3.)-.5,rl(w.x*1.3,5.)-.5)*.9;else if(xw)q.y+=s;else q.x+=s;
  vec4 k=rT(q);if((int(k.a+.5)&32)==0)k=t;if(k.r>250.)return false;float f=k.r*${(rn/16).toFixed(3)},top=up?f-.02:f+rag(xw?w.z:w.x,xw?w.x:w.z);if(w.y>top)return true;if(!up)rEdge=min(rEdge,top-w.y);return false;}`,yw=i=>`if(uRuin>.5&&rCrk+rSoot>0.){float rk=fbm(vWP*vec3(.62,.38,.62)+21.),rj=fbm(vWP*1.9+5.),rw=.0035+.014*rCrk;float line=max(1.-smoothstep(rw*.45,rw,abs(rk-.5)),(1.-smoothstep(rw*.5,rw*1.1,abs(rj-.5)))*.4)*smoothstep(.12,.55,rCrk);
  line*=smoothstep(.40,.56,fbm(vWP*.33+3.)+.16*rCrk);diffuseColor.rgb*=1.-.78*line;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${i})*(.55+.9*rj),max(smoothstep(.42,.06,rEdge+(rj-.5)*.5)*.85,${i[1]==="4"?".16":".04"}*rCrk));diffuseColor.rgb*=1.-.72*rSoot*(.6+.6*rj);}`,ex=!1;function sx(i){if(ex)return;ex=!0;let t=i?".47,.40,.31":".21,.195,.18";for(let e of["wall","facade","metal","soft","cloth","glass","glow"]){let n=Je[e],r=n.onBeforeCompile,s=n.customProgramCacheKey,o=n.isMeshBasicMaterial;n.onBeforeCompile=(a,l)=>{r.call(n,a,l),Object.assign(a.uniforms,qr);let c=`#include <clipping_planes_fragment>
`,h=`if(uRuin>.5&&ruinCut(vWP,${o?"vec3(0.,1.,0.)":"normalize(vWN)"}))discard;
`,u=a.fragmentShader.replace("void main() {",rx+`
void main() {`).replace(c,c+h),f="(1.-smoothstep(.1,.42,rCrk))";u=u.replace("#include <alphamap_fragment>",(o?`if(uRuin>.5)diffuseColor.rgb*=${f};`:yw(t))+`
#include <alphamap_fragment>`),o||(u=u.replace("#include <lights_physical_fragment>",`if(uRuin>.5)totalEmissiveRadiance*=${f};
#include <lights_physical_fragment>`)),a.fragmentShader=u},n.customProgramCacheKey=()=>s.call(n)+"ruin"}}function ox(){let i=new os({side:Rn});return i.onBeforeCompile=t=>{Object.assign(t.uniforms,qr),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=(modelMatrix*vec4(position,1.)).xyz;`),t.fragmentShader=t.fragmentShader.replace("void main() {","varying vec3 vWP;"+rx+`
void main() {`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(uRuin>.5&&ruinCut(vWP,normalize(cross(dFdx(vWP),dFdy(vWP)))))discard;`)},i.customProgramCacheKey=()=>"ruin-depth",i}function ax(i){let t=i.material;Object.assign(t.uniforms,qr),t.fragmentShader=t.fragmentShader.replace("void main(){",`uniform sampler2D tRuin;uniform float uRuin;void main(){if(uRuin>.5){vec4 k=texelFetch(tRuin,ivec2(clamp((vWP.xz+204.)/3.,0.,135.)),0)*255.;if(k.r<250.&&vWP.y>k.r*${(rn/16).toFixed(3)}+.6)discard;}`),t.needsUpdate=!0}var Bl=Ti.time==="day",ia=(i,t)=>`vec3(${Bl?t:i})`,na=ia(".200,.190,.178",".335,.295,.235"),Hl=ia(".175,.078,.052",".335,.165,.10"),Ru=ia(".225,.205,.175",".43,.365,.28"),fp=ia(".060,.034,.024",".16,.085,.05"),ea=ia(".120,.078,.046",".31,.20,.12"),cx=ia(".020,.020,.022",".10,.078,.058"),Gl={tHeap:{value:null},tRub:{value:null},tShape:{value:K1},tNz:{value:hp}},dp=`
uniform sampler2D tHeap;vec2 heapAt(vec2 p){return texture(tHeap,(p+320.)/640.).rg;}
uniform sampler2D tNz;float hn(vec2 i){return texelFetch(tNz,ivec2(mod(i,64.)),0).r;}
float hv(vec2 i){vec2 h=heapAt(i);return h.r-(1.-smoothstep(.2,1.5,h.g))*hn(i)*.95+(hn(i+17.)-.5)*.5*smoothstep(.3,1.2,h.g);}`;function Au(i,t,e,n,r,{xray:s=!1,smooth:o=!1,rough:a="",shade:l=null}={}){let c=l?new Li({...i,flatShading:!o}):yl(new Li({...i,flatShading:!o}),{color:r,rough:a},{xray:s}),h=l??c.onBeforeCompile;return c.onBeforeCompile=(u,f)=>{h(u,f),Object.assign(u.uniforms,Gl),_w(u,e,o);let m=u.fragmentShader;m=m.replace("#include <common>",`#include <common>
`+n),o?m=m.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize((viewMatrix*vec4(vWN,0.)).xyz);`).replace("varying vec3 vWN;","varying vec3 vWS;vec3 vWN;").replace("#include <clipping_planes_fragment>",`vWN=normalize(vWS);
#include <clipping_planes_fragment>`):m=m.replace("varying vec3 vWN;","vec3 vWN;").replace("#include <clipping_planes_fragment>",`vWN=normalize(cross(dFdx(vWP),dFdy(vWP)));
#include <clipping_planes_fragment>`),u.fragmentShader=l?r(m):m},c.customProgramCacheKey=()=>"ruin-"+t+Bl,c.name="ruin-"+t,c}function _w(i,t,e){i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
`+t+(e?`
varying vec3 vWS;`:"")).replace("#include <begin_vertex>","vec3 transformed=place();").replace("vec4 wq=vec4(position,1.);","vec4 wq=vec4(transformed,1.);"),e&&(i.vertexShader=i.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal=nrm();").replace("vWN=wn;","vWN=wn;vWS=nrm();"))}var hx=`attribute vec3 f;attribute vec4 a0,a1,a2,a3,a4;uniform sampler2D tShape;${dp}
varying vec3 vRP,vRN,vLP;flat varying vec4 vCol;flat varying vec2 vKd;
vec3 qr(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
vec4 rq(float o){return o<.5?vec4(0.,.70711,0.,.70711):o<1.5?vec4(0.,-.70711,0.,.70711):o<2.5?vec4(0.,0.,0.,1.):o<3.5?vec4(0.,1.,0.,0.):vec4(-.70711,0.,0.,.70711);}
float hs(float x){return fract(sin(x*91.7+a4.w*63.1)*4375.85);}
vec3 place(){int sh=int(a0.w+.5),i=int(min(position.x,9.)+.5);float kind=a2.w;vec3 l=vec3(0.);
  if(position.z<.5){if(kind<2.5){vec4 s=texelFetch(tShape,ivec2(i*2+int(position.y+.5),sh),0);l=position.x>9.5?vec3(0.,0.,(.5-position.y)*a2.z*.92):vec3(s.xy*a2.xy,(.5-position.y)*a2.z*s.z);}}
  else if(kind>2.5){float b=position.x,t=f.y-.5;vec2 A=b<.5?vec2(t,-.5):b<1.5?vec2(.5,t):b<2.5?vec2(t,.5):vec2(-.5,t);l=vec3(A*a2.xy+(mod(b,2.)<.5?vec2(0.,1.):vec2(1.,0.))*f.z*.065,(hs(b)-.5)*.05);}
  else if(kind>.5&&kind<1.5&&a2.x*a2.y>1.){vec2 s=texelFetch(tShape,ivec2(i*4+2,sh),0).xy*a2.xy,d=normalize(s);float n=.25+.75*hs(position.x);l=vec3(s*.94+d*n*f.y+vec2(-d.y,d.x)*f.z*.042,(hs(position.x+4.)-.5)*a2.z*.7+(hs(position.x+9.)-.6)*n*f.y*f.y);}
  float o=mod(a3.w,8.);vLP=l;vCol=a4;vKd=vec2(kind,f.x);vRP=a3.xyz+qr(rq(o),l);vRN=qr(rq(o),vec3(0.,0.,1.));vec3 w=a0.xyz+qr(a1,l);if(a3.w>7.5)w.y+=hv(floor(a0.xz+.5));return w;}`,lx=`vec3 cq=vLP+vCol.w*vec3(17.,31.,23.);float cn=fbm(cq*1.6),cf=vn(cq*7.);
  bool brk=fract(vCol.w*7.)<.36;vec3 core=brk?${Hl}*(.65+.7*cn)*(fract(cq.y*5.6+step(.5,fract(cq.x*1.3))*.5)<.16?1.45:1.):${na}*(.62+.75*cn)*(.80+.4*cf);`,bw="varying vec3 vRP,vRN,vLP;flat varying vec4 vCol;flat varying vec2 vKd;";function Mw(){let i=Je.facade,t=i.onBeforeCompile;return Au({roughness:.92,side:Fe},"piece",hx,bw,e=>{let n=`#include <color_fragment>
`,r="#include <alphamap_fragment>",s=e.indexOf(n)+n.length,o=e.indexOf(r),a=e.slice(s,o).replace(/\bvWP\b/g,"vRP").replace(/\bvWN\b/g,"vRN");return e=e.slice(0,s)+`diffuseColor.rgb=vCol.rgb;if(vKd.y<.5&&vKd.x<.5){${a}
${lx}diffuseColor.rgb=mix(diffuseColor.rgb*.92,core,smoothstep(.49,.55,cn+.05*cf)*.78*step(15.5,vCol.w));}else{${lx}
      if(vKd.y>2.5)core=vKd.x>2.5?${ea}*(1.2+cn):${fp}*(.7+.8*cf);else if(vKd.x<.5)core=vKd.y<1.5?mix(vCol.rgb*.66*(.55+.7*cn)*(.85+.3*cf),core,.6*smoothstep(.40,.56,cn+.06*cf)):core;else if(vKd.x<1.5){if(mod(vCol.w,16.)>7.5&&vKd.y<.5)core=vCol.rgb*(.62+.6*cn);else if(vKd.y<.5)core=mix(core,(fract(vCol.w*13.)<.5?${ea}*(.8+.7*cn)*(fract(vRP.x*3.1)<.1?.6:1.):${Ru}*(.6+.6*cn)),.8*smoothstep(.30,.42,cn));else if(!brk)core*=.92;else core=${na}*(.6+.8*cn);}
      else if(vKd.y<1.5&&fract(vCol.w*5.)<.5)core=vCol.rgb*(.6+.8*cn);diffuseColor.rgb=core;}
`+e.slice(o),e.replace("if(uRuin>.5&&ruinCut(vWP,normalize(vWN)))discard;","rCrk=.8;").replace("totalEmissiveRadiance+=fEm*vPow;","").replace("if(uXr.w>0.&&","if(false&&")},{shade:(e,n)=>t.call(i,e,n)})}var ww=`attribute vec2 c;${dp}varying vec2 vH;
vec3 place(){vec2 p=c+position.xz;vH=vec2(heapAt(p).g,0.);return vec3(p.x,hv(p),p.y);}
vec3 nrm(){vec2 p=c+position.xz;return normalize(vec3(hv(p-vec2(1.,0.))-hv(p+vec2(1.,0.)),2.,hv(p-vec2(0.,1.))-hv(p+vec2(0.,1.))));}`,Sw=`vec2 hu=vWP.xz*.15,hw=mat2(.8,.6,-.6,.8)*vWP.xz*.47;vec4 h1=texture2D(tRub,hu),h2=texture2D(tRub,hw);vWN=normalize(vWN+vec3((h1.r-.5)*1.7+(h2.r-.5)*1.3,0.,(h1.g-.5)*1.7+(h2.g-.5)*1.3));
  float big=texture2D(tRub,vWP.xz*.013).a,gap=smoothstep(.0,.42,h1.b)*mix(.62,1.,smoothstep(.0,.3,h2.b));vec3 st=mix(${na},${Ru},step(.62,h1.a));st=mix(st,${Hl},step(h1.a+(.5-big)*1.6,.30));st*=.55+.75*h2.a;diffuseColor.rgb=mix(${cx},st,gap)*(.75+.5*big);`,Ew=`attribute vec4 e,c;${dp}varying vec3 vLP;flat varying vec2 vS;
void put(inout vec3 o_){float r=floor(c.z*4.)*1.5708,s=sin(r),k=cos(r);mat2 m=mat2(k,s,-s,k);vec2 g=e.xy;if(c.w<.5)g.x=-g.x;vec2 at=floor(c.xy+m*g*.96+.5);vec2 h=heapAt(at);float on=smoothstep(e.z,e.z+.45,h.g),g0=hv(at),z=.72+.5*fract(c.w*17.+e.x*3.);vS=vec2(e.w,fract(c.z*9.+e.x*1.7+e.y));vLP=position;if(on<=0.||g0<.02)return;
  vec2 q=m*position.xz*z;o_=vec3(at.x+q.x,g0+position.y*z-(1.-on)*1.1,at.y+q.y);}
vec3 place(){vec3 r=vec3(0.,-40.,0.);put(r);return r;}`,Tw=`vec3 lq=vLP*1.7+vS.y*37.;float ln=fbm(lq),lf=vn(lq*5.);vec3 lc=vS.x<.5?${na}*(.6+.8*ln):vS.x<1.5?${Hl}*(.6+.9*ln)*(fract(vLP.y*6.)<.14?1.35:1.):vS.x<2.5?${Ru}*(.6+.7*ln):vS.x<3.5?${fp}:${ea}*(.7+ln);diffuseColor.rgb=lc*(.72+.5*vS.y)*(.8+.4*lf);`,Aw=`attribute vec4 q,i0;attribute vec3 i1;${up}varying vec3 vL;flat varying vec4 vI;flat varying vec4 vP;varying float vE;
void put(inout vec3 o_){int part=int(q.x+.5),sd=int(q.y+.5),e=int(q.w+.5),m=int(i1.z+.5);vec2 S=i1.xy*.5;bool top=(m&4096)!=0,bare=(m&8192)!=0;vI=vec4(i1,i0.w);vP=vec4(q.x,q.y,0.,0.);vE=0.;
  vec2 d=sd==0?vec2(1.,0.):sd==1?vec2(-1.,0.):sd==2?vec2(0.,1.):vec2(0.,-1.),t=sd<2?vec2(0.,1.):vec2(1.,0.);float dep=sd<2?S.x:S.y,len=sd<2?i1.y:i1.x,u=min(q.z*.75,len)-len*.5,line=dot(i0.xz+d*dep,abs(d)),along=dot(i0.xz,t)+u;vec3 l=vec3(0.);
  if(part==0){if(e==2){l=vec3(0.,.02,0.);}else{vec2 g=d*dep+t*u;if((m>>sd&1)!=0){float j=rl(along*1.15,line+i0.y)*1.25-.45+(e==1?-.12:0.);g+=d*j;vE=1.;}else g-=d*((m>>(sd+8)&1)!=0?.24:.04);l=vec3(g.x,e==1?-.34:.02,g.y);}}
  else if(bare)return;
  else if(part==1){if((m>>(sd+4)&1)==0)return;bool o=(m>>(sd+8)&1)!=0;if(top&&!o)return;float h=top?rag(along,line):2.9;float in0=o?.30:.09;if(e==2&&!top)e=1;l=vec3(0.,e==0?0.:h,0.);l.xz=d*(dep-(e==2?.0:in0))+t*u;vP.z=float(e);}
  else if(part==2){float r=rh(vec2(i0.w*77.,q.y*3.+i0.y));if(r<.22)return;float L=sd==0?i1.x:i1.y,W=sd==0?i1.y:i1.x,uu=min(q.z*.75,L)-L*.5,off=(floor(r*7.)/7.-.5)*(W-3.);float h=top?rag(uu+i0.x+i0.z,off+L+i0.y)*.8:2.9;if(!top&&fract(r*9.)<.7&&int(q.z+.5)>2&&int(q.z+.5)<5)h=.02;
    int M0=sd==0?0:2;if(!top){if((m>>M0&1)!=0)uu=min(uu,L*.5-.3-1.6*r1(floor(i0.y),off));if((m>>(M0+1)&1)!=0)uu=max(uu,-L*.5+.3+1.6*r1(floor(i0.y)+3.,off));}
    uu=clamp(uu,.26-L*.5,L*.5-.26);float w=e==0||e==1?.08:-.08;l=sd==0?vec3(uu,(e==0||e==3)?0.:h,off+w):vec3(off+w,(e==0||e==3)?0.:h,uu);vP.z=e==2?2.:1.;if(q.z>11.5&&q.z*.75>L+.8)l.y=0.;}
  else if(part==3){if((m>>sd&1)==0)return;float n=rh(vec2(q.z*5.+i0.x,i0.z+q.y*9.+i0.y));if(n<.18)return;float U=(q.z+.5)/7.*len-len*.5+(n-.5)*.5,al=dot(i0.xz,t)+U,j=rl(al*1.15,line+i0.y)*1.25-.5,k=float(e/2)*.5,o=(.35+1.05*n)*k;vec2 g=d*(dep+j+o)+t*(U+(float(e%2)-.5)*.085+(fract(n*7.)-.5)*k*.5);l=vec3(g.x,-.16-(fract(n*13.)-.42)*1.3*k*k,g.y);}
  else if(part==4){vec2 g=vec2((sd&1)==0?1.:-1.,(sd&2)==0?1.:-1.);float n=rh(vec2(i0.x+g.x*3.,i0.z+g.y*5.));float h=top?.25+1.9*n*n:2.9;l=vec3(g.x*(S.x-.32),0.,g.y*(S.y-.32))+position*vec3(.42,h,.42);}
  else{float n=rh(vec2(i0.x+q.y*13.,i0.z+i0.y*3.)),o=rh(vec2(i0.z+q.y*7.,i0.x+i0.y));if(n<.3)return;vec3 z=o<.35?vec3(1.9,.5,1.1):o<.6?vec3(1.1,1.75,.5):o<.8?vec3(1.3,.75,.8):vec3(.6,.8,.6);if(n>.65)z=z.zyx;l=position*z+vec3((fract(n*17.)-.5)*(i1.x-2.6),.02,(fract(o*23.)-.5)*(i1.y-2.6));vP.z=o;}
  vL=l;o_=i0.xyz+l;}
vec3 place(){vec3 r=i0.xyz-vec3(0.,40.,0.);put(r);return r;}`,Rw=`int rm=int(vI.z+.5);vec2 rs=vI.xy*.5;bool rt=(rm&4096)!=0;float rd=rt?0.:9.;if((rm&1)!=0)rd=min(rd,rs.x-vL.x);if((rm&2)!=0)rd=min(rd,rs.x+vL.x);if((rm&4)!=0)rd=min(rd,rs.y-vL.z);if((rm&8)!=0)rd=min(rd,rs.y+vL.z);rd=max(rd,0.);
  float rn=fbm(vWP*1.1),rf=vn(vWP*6.);float hue=h31(vec3(floor(vI.w*991.),vP.y+step(0.,vL.x)*3.,step(0.,vL.z)));vec3 paint=${Bl?"hue<.3?vec3(.47,.50,.41):hue<.55?vec3(.55,.43,.30):hue<.8?vec3(.40,.47,.49):vec3(.56,.38,.32)":"hue<.3?vec3(.20,.225,.175):hue<.55?vec3(.27,.215,.135):hue<.8?vec3(.15,.20,.225):vec3(.27,.155,.125)"};
  vec3 cc=${na}*(.62+.7*rn)*(.8+.4*rf),rc=cc;int pt=int(vP.x+.5);bool flatUp=vWN.y>.6;
  if(pt==0){if(flatUp){vec3 fl=vI.w<.5?${ea}*(.8+.7*rn)*(fract(vWP.x*2.6)<.08?.55:1.):${Ru}*(.62+.5*rn)*((fract(vWP.x*1.7)<.05||fract(vWP.z*1.7)<.05)?.7:1.);rc=mix(cc,fl,smoothstep(.35,.95,rd+(rn-.5)*1.2+(rt?.75:0.)));if(rt)rc=mix(rc,cc*.9,smoothstep(.44,.62,rn+.1*rf));}else rc=cc*1.18;}
  else if(pt==1||pt==2){if(vP.z>1.5||flatUp)rc=(vI.w<.4?${Hl}*1.25:${na}*1.25)*(.7+.6*rn);else{rc=paint*(.62+.6*rn);rc*=vL.y<.95?.72:1.;rc=mix(rc,vI.w<.4?${Hl}*(.7+.6*rf):cc,smoothstep(.60,.68,fbm(vWP*.8+7.)));
    if(pt==1&&(rm>>(int(vP.y+.5)+8)&1)!=0){float U=vP.y<1.5?vWP.z:vWP.x,fx=abs(fract(U/3.)*3.-1.5),fy=abs(vL.y-1.84);if(fx<.66&&fy<.86)rc=fx>.58||fy>.78||fx<.03?${ea}*1.3:${cx}*1.6;}}}
  else if(pt==3)rc=${fp}*(.8+.8*rf);else if(pt==4)rc=cc*1.1;else rc=(vP.z<.35?paint.brg:${ea})*(.7+.7*rn);
  diffuseColor.rgb=rc*(rt?1.:mix(.10,1.,exp(-rd*.55)))*(vL.y>0.||rt?mix(.72,1.,smoothstep(0.,.5,vL.y+step(.6,vWN.y)*.5)):1.);`;function ux(){Gl.tRub.value=j1();let i={side:Fe};return{piece:Mw(),heap:Au({roughness:.95},"heap",ww,"uniform sampler2D tRub;varying vec2 vH;",Sw,{smooth:!0,rough:Bl?"":"roughnessFactor*=.62+.5*texture2D(tRub,vWP.xz*.11).a;"}),litter:Au({roughness:.92,...i},"litter",Ew,"varying vec3 vLP;flat varying vec2 vS;",Tw,{rough:Bl?"":"roughnessFactor*=.62+.5*fbm(vWP*1.3);"}),room:Au({roughness:.94,...i},"room",Aw,"varying vec3 vL;flat varying vec4 vI;flat varying vec4 vP;varying float vE;",Rw,{xray:!0})}}var fx=()=>new be({uniforms:Gl,side:Fe,colorWrite:!1,vertexShader:hx+"void main(){gl_Position=projectionMatrix*viewMatrix*vec4(place(),1.);}",fragmentShader:"void main(){gl_FragColor=vec4(1.);}"});var Cu={high:{act:400,still:2400,fine:!0,puff:1},mid:{act:260,still:1400,fine:!0,puff:.7},pad:{act:150,still:600,fine:!1,puff:.42},low:{act:90,still:300,fine:!1,puff:.3}},yn=St.grid.n,ki=yn*yn,Jn=20,{min:pr,max:sn,abs:pi,floor:In,sqrt:j4,round:Pu,hypot:dx}=Math,gx=Ti.time==="day",px=rs.toHalfFloat,ra=[[1,0],[-1,0],[0,1],[0,-1]],Cw=[[0,.70711,0,.70711],[0,-.70711,0,.70711],[0,0,0,1],[0,1,0,0],[-.70711,0,0,.70711]],Iu=[[0,0,-1],[0,0,1],[1,0,0],[-1,0,0],[1,0,0]],Pw=[[0,1,0],[0,1,0],[0,1,0],[0,1,0],[0,0,-1]],sa=gx?[.4,.335,.25]:[.235,.225,.21];function xx({scene:i,renderer:t,fx:e,tier:n="high",onMoved:r=()=>{}}){let s=Cu[n]??Cu.low,o=nn(8081),{wallColour:a,roofColour:l}=Dw(i);sx(gx);let c=ox(),h=new Set(["wall","facade","metal","soft","cloth","glass"].map(W=>Je[W]));i.traverse(W=>{W.isMesh&&h.has(W.material)&&!W.isInstancedMesh&&!W.isSkinnedMesh&&(W.customDepthMaterial=c),W.name==="ghosts"&&ax(W)});let u=ux(),f=(W,tt,ot)=>{let wt=new Ee(W,tt);return wt.name="ruin-"+ot,wt.frustumCulled=!1,wt.receiveShadow=!0,wt.matrixAutoUpdate=!1,i.add(wt),wt},m=(W,tt,ot,wt)=>{let Ft=wt.reduce((S,k)=>S+k),Bt=new Float32Array(tt*Ft),Ht=new Mi(Bt,Ft);Ht.setUsage(Ki);let Vt=0;return ot.forEach((S,k)=>{W.setAttribute(S,new vi(Ht,wt[k],Vt)),Vt+=wt[k]}),{a:Bt,b:Ht,n:Ft,g:W,count:0}},x=(W,tt,ot)=>{if(ot<=tt)return;let wt=tt*W.n,Ft=ot*W.n;for(let Bt of W.b.updateRanges)wt=pr(wt,Bt.start),Ft=sn(Ft,Bt.start+Bt.count);W.b.clearUpdateRanges(),W.b.addUpdateRange(wt,Ft-wt),W.b.needsUpdate=!0},p=["a0","a1","a2","a3","a4"],d=[4,4,4,4,4],g=m(cp(),400,p,d),y=m(cp(),2400,p,d),b=m(Iw(),2600,["c"],[2]),v=m(J1(),2600,["c"],[4]),E=m(Q1(),900,["i0","i1"],[4,3]),w={act:f(g.g,u.piece,"pieces"),rest:f(y.g,u.piece,"rest"),heap:f(b.g,u.heap,"heap"),litter:f(v.g,u.litter,"litter"),room:f(E.g,u.room,"rooms")};w.act.renderOrder=w.rest.renderOrder=-3,w.litter.renderOrder=-2,w.heap.renderOrder=-1;let _=new ti,M=new Ee(g.g,fx());M.frustumCulled=!1,M.layers.set(4),_.add(M);let C=new Ee(y.g,M.material);C.frustumCulled=!1,C.layers.set(4),_.add(C);let P=new Float32Array(ki),R=new Float32Array(ki),A=new Float32Array(ki),z=new Float32Array(ki),I=new Uint16Array(ki*2),D=new an(I,yn,yn,Ni,en);D.magFilter=D.minFilter=Be,Gl.tHeap.value=D;let B=-.35,O=new Int32Array(ki),st=new Uint8Array(ki),L=new Int32Array(ki),F=new Uint8Array(ki),G=0,it=0;for(let W=0;W<ki;W++)z[W]=xs(St.cellX(W),St.cellZ(W));let lt=136,K=new Float32Array(lt*lt),vt=200,V=null,ut=(W,tt)=>{let ot=In((W+204)/3),wt=In((tt+204)/3);return ot<0||wt<0||ot>=lt||wt>=lt?-1:K[wt*lt+ot]};function ht(W,tt){let ot=ut(W,tt);return ot>=0?ot:Te(W,tt)}function Mt(W){let tt=V.high[W];if(V.solid(W)){tt=0;for(let ot of[1,-1,yn,-yn])V.solid(W+ot)||(tt=sn(tt,V.high[W+ot]))}P[W]=tt?z[W]+tt/10:B,st[W]||(st[W]=1,O[G++]=W),tt&&!F[W]&&(F[W]=1,L[it++]=W,ft=!1)}let $t=W=>{I[W*2]=px(R[W]),I[W*2+1]=px(A[W])},Rt=640,le=new Float32Array(Rt*Rt),re=new Float32Array(Rt*Rt),Qt=W=>(W=W<0?0:W>1?1:W,W*W*(3-2*W));function Te(W,tt){let ot=W+320,wt=tt+320,Ft=In(ot),Bt=In(wt);if(Ft<0||Bt<0||Ft>=Rt-1||Bt>=Rt-1)return 0;let Ht=Bt*Rt+Ft,Vt=ot-Ft,S=wt-Bt;return(re[Ht]*(1-Vt)+re[Ht+1]*Vt)*(1-S)+(re[Ht+Rt]*(1-Vt)+re[Ht+Rt+1]*Vt)*S}for(let W=0;W<Rt;W++)for(let tt=0;tt<Rt;tt++)le[W*Rt+tt]=xs(tt-320,W-320);function Ie(W){let tt=W%yn,ot=(W-tt)/yn,wt=tt*4+2,Ft=ot*4+2;for(let Bt=-3;Bt<=3;Bt++)for(let Ht=-3;Ht<=3;Ht++){let Vt=wt+Ht,S=Ft+Bt;if(Vt<0||S<0||Vt>=Rt||S>=Rt)continue;let k=(Vt-2)/4,rt=(S-2)/4,Z=sn(0,pr(yn-2,In(k))),et=sn(0,pr(yn-2,In(rt))),bt=et*yn+Z,Lt=k-Z,yt=rt-et,Tt=(1-Lt)*(1-yt),zt=Lt*(1-yt),jt=(1-Lt)*yt,fe=Lt*yt,Kt=R[bt]*Tt+R[bt+1]*zt+R[bt+yn]*jt+R[bt+yn+1]*fe,_e=A[bt]*Tt+A[bt+1]*zt+A[bt+yn]*jt+A[bt+yn+1]*fe,Ot=Tu[(S&63)*64+(Vt&63)]/255,te=Tu[(S+17&63)*64+(Vt+17&63)]/255,ge=S*Rt+Vt,Ge=Kt-(1-Qt((_e-.2)/1.3))*Ot*.95+(te-.5)*.5*Qt((_e-.3)/.9);re[ge]=Ge>le[ge]?Ge:le[ge]}}function Oe(W){if(!G)return;let tt=1-Math.exp(-W*5),ot=0;for(let wt=0;wt<G;wt++){let Ft=O[wt],Bt=P[Ft]-R[Ft],Ht=Bt*tt,Vt=W*7;R[Ft]+=pi(Bt)<.01?Bt:Ht>Vt?Vt:Ht<-Vt?-Vt:Ht,A[Ft]=sn(0,R[Ft]-(P[Ft]===B?B:z[Ft])),$t(Ft),R[Ft]!==P[Ft]?O[ot++]=Ft:st[Ft]=0,Ie(Ft)}G=ot,D.needsUpdate=!0}let Nt=new Float32Array(400*16),ke=new Int16Array(400),Ce=new Uint8Array(400),we=new Float32Array(2400*Jn),It=new Int16Array(2400).fill(-1),Ut=new Uint8Array(2400),H=new Uint8Array(Kn),Wt=0,Ct=0,Gt=0,xt=0,ct=new Eu(400,{F:re,S:K},qt,nt);function At(W,tt,ot,wt,Ft,Bt,Ht,Vt,S,k,rt,Z=o()){if(ct.n>=s.act)return-1;let et=ct.add();if(et<0)return-1;let bt=bs[W],Lt=et*3,yt=et*16,Tt=Cw[Ft];ct.p[Lt]=tt,ct.p[Lt+1]=ot,ct.p[Lt+2]=wt,ct.v[Lt]=ct.v[Lt+1]=ct.v[Lt+2]=ct.w[Lt]=ct.w[Lt+1]=ct.w[Lt+2]=0,ct.q.set(Tt,et*4);let zt=sn(.06,bt.hx*Bt),jt=sn(.06,bt.hy*Ht),fe=sn(.05,Vt/2);return ct.h[Lt]=zt*.86,ct.h[Lt+1]=jt*.86,ct.h[Lt+2]=fe,ct.r[et]=dx(zt,jt,fe)*.86,Nt[yt]=W,Nt[yt+1]=Bt,Nt[yt+2]=Ht,Nt[yt+3]=Vt,Nt[yt+4]=S,Nt[yt+5]=tt,Nt[yt+6]=ot,Nt[yt+7]=wt,Nt[yt+8]=Ft,Nt[yt+9]=k[0],Nt[yt+10]=k[1],Nt[yt+11]=k[2],Nt[yt+12]=Z,ke[et]=rt,Ce[et]=0,et}function qt(W,tt){let ot=W*3,wt=W*16,Ft=ct.p,Bt=ct.r[W],Ht=Ft[ot],Vt=Ft[ot+1],S=Ft[ot+2],k=bs[Nt[wt]],rt=!ct.hits[W];if(ct.hits[W]=pr(9,ct.hits[W]+1),rt&&Gt>0&&Bt>.35){Gt--;let Ze=Bt>1.6?2:1;for(let ve=0;ve<Ze;ve++){let ye=o()*6.283,$e=1.2+o()*2.6;Y(Ht+Math.cos(ye)*Bt*.6,Vt-Bt*.2+.4,S+Math.sin(ye)*Bt*.6,Math.cos(ye)*$e,.5+o()*.9,Math.sin(ye)*$e,.8+o()*.8,Bt*.45+.3,1.1+Bt*.95,1.9)}}if(tt<5||!k.kids.length||ct.n+k.kids.length-1>s.act)return;let Z=wt,et=Nt[Z+1],bt=Nt[Z+2],Lt=W*4,yt=ct.q[Lt],Tt=ct.q[Lt+1],zt=ct.q[Lt+2],jt=ct.q[Lt+3],fe=Nt[Z+8],Kt=U,_e=ct.v[ot],Ot=ct.v[ot+1],te=ct.v[ot+2],ge=ct.w[ot],Ge=ct.w[ot+1],Xt=ct.w[ot+2],pn=Nt[Z+5],Re=Nt[Z+6],Fn=Nt[Z+7],Se=Nt[Z+3],mn=Nt[Z+4],Xe=Nt[Z+12],bn=ke[W],pe=ct.out[W*2],Ye=ct.out[W*2+1];U[0]=Nt[Z+9],U[1]=Nt[Z+10],U[2]=Nt[Z+11],ct.remove(W);for(let Ze of k.kids){let ve=bs[Ze],ye=ve.cx*et,$e=ve.cy*bt,vr=2*(Tt*0-zt*$e),ca=2*(zt*ye-yt*0),ha=2*(yt*$e-Tt*ye),tr=ye+jt*vr+Tt*ha-zt*ca,yr=$e+jt*ca+zt*vr-yt*ha,As=jt*ha+yt*ca-Tt*vr,Qs=Iu[fe],to=Pw[fe],er=At(Ze,pn+Qs[0]*ye+to[0]*$e,Re+Qs[1]*ye+to[1]*$e,Fn+Qs[2]*ye+to[2]*$e,fe,et,bt,Se,mn,Kt,bn,Xe%16+16);if(er<0)return;let _r=er*3,$l=er*4;Ft[_r]=Ht+tr,Ft[_r+1]=Vt+yr,Ft[_r+2]=S+As,ct.q[$l]=yt,ct.q[$l+1]=Tt,ct.q[$l+2]=zt,ct.q[$l+3]=jt,ct.age[er]=.4,ct.hits[er]=1,ct.out[er*2]=pe,ct.out[er*2+1]=Ye;let yp=.6+o()*1.1;ct.v[_r]=(_e+Ge*As-Xt*yr)*.75+tr*yp,ct.v[_r+1]=Ot*.5+(Xt*tr-ge*As)*.5+o()*.8,ct.v[_r+2]=(te+ge*yr-Ge*tr)*.75+As*yp,ct.w[_r]=ge*.6+(o()-.5)*2.6,ct.w[_r+1]=Ge*.6+(o()-.5)*1.6,ct.w[_r+2]=Xt*.6+(o()-.5)*2.6}}let U=new Float32Array(3);function T(W,tt,ot,wt=0,Ft=0){let Bt=W*3,Ht=W*4,Vt=W*16;tt[ot]=ct.p[Bt],tt[ot+1]=ct.p[Bt+1]-wt,tt[ot+2]=ct.p[Bt+2],tt[ot+3]=Nt[Vt],tt[ot+4]=ct.q[Ht],tt[ot+5]=ct.q[Ht+1],tt[ot+6]=ct.q[Ht+2],tt[ot+7]=ct.q[Ht+3];for(let S=0;S<4;S++)tt[ot+8+S]=Nt[Vt+1+S];for(let S=0;S<4;S++)tt[ot+12+S]=Nt[Vt+5+S];tt[ot+15]+=Ft;for(let S=0;S<4;S++)tt[ot+16+S]=Nt[Vt+9+S]}function nt(W){let tt=ct.p[W*3],ot=ct.p[W*3+2],wt=ut(tt,ot)>=0?Et(tt,ot):-1,Ft=St.cellOf(tt,ot),Bt=wt<0&&A[Ft]>.05;if(!Bt&&wt<0&&V.high[Ft]>0&&ct.age[W]<5)return;let Ht=-1;for(let S=0;S<s.still;S++){let k=(Ct+S)%s.still;if(!Ut[k]){Ht=k;break}}if(Ht<0){Ht=Ct;for(let S=0;S<40;S++){let k=(Ct+S)%s.still;if(!oi(we[k*Jn],we[k*Jn+2])){Ht=k;break}}}Ct=(Ht+1)%s.still;let Vt=!Ut[Ht];T(W,we,Ht*Jn,Bt?re[In(ot+320.5)*Rt+In(tt+320.5)]:0,Bt?8:0),It[Ht]=wt,Ut[Ht]=1,Wt=sn(Wt,Ht+1),ct.remove(W),Vt&&y.count<2400?(y.a.set(we.subarray(Ht*Jn,Ht*Jn+Jn),y.count*Jn),x(y,y.count,y.count+1),y.count++):ft=!1}let Et=(W,tt)=>{let ot=In((W+204)/3),wt=In((tt+204)/3);return ot<0||wt<0||ot>=lt||wt>=lt?-1:gt[wt*lt+ot]},gt=new Int16Array(lt*lt).fill(-1);for(let W of Pe)for(let tt=W.z0;tt<W.z1;tt+=3)for(let ot=W.x0;ot<W.x1;ot+=3)gt[(tt+204)/3*lt+(ot+204)/3]=W.id;let Y=(W,tt,ot,wt,Ft,Bt,Ht,Vt,S,k=1.4,rt=0,Z=1)=>{Ai||e.put(dr,W,tt,ot,wt,Ft,Bt,Ht,Vt,S,sa[0]*Z,sa[1]*Z,sa[2]*Z,0,k,rt)},Q=1,X=W=>{let tt=W*s.puff*Q;return In(tt)+(o()<tt%1?1:0)},$=new Float32Array(Kn),at=new Float32Array(Kn),N=new Uint8Array(Qe.length),J=[],j=!1,ft=!0,dt=!1,pt=0,kt=0,ee=new Uint8Array(Kn),_t=[],Yt=W=>ix(W,_t.length?ne(W):V.left[W],V.hole[W],V.spot[W],$[W],N[Pe[W].house]),ne=W=>{for(let tt of _t)if(tt.i===W)return tt.h;return V.left[W]};function Dt(W){for(let tt=0;tt<_t.length;tt++){let ot=_t[tt],wt=Pe[ot.i],Ft=V.left[ot.i];ot.v+=W*9.81*.8/rn,ot.h=sn(Ft,ot.h-ot.v*W);let Bt=In(ot.h);if(Bt!==ee[ot.i]&&(ee[ot.i]=Bt,dt=!0,Jt(wt,Bt*rn),oi(wt.x0,wt.z0))){for(let Ht=0;Ht<4;Ht++)if(wt.nb[Ht]<0&&o()<.75*s.puff){let[Vt,S]=ra[Ht],k=o();Y(Ht===0?wt.x1:Ht===1?wt.x0:wt.x0+k*(wt.x1-wt.x0),Bt*rn+1,Ht===2?wt.z1:Ht===3?wt.z0:wt.z0+k*(wt.z1-wt.z0),Vt*(1.5+o()*2),-ot.v*1.2,S*(1.5+o()*2),1.1+o()*.9,1.3,3.6+o()*1.4,1.3)}}Yt(ot.i),ot.h<=Ft&&(ee[ot.i]=Ft,dt=!0,Jt(wt,Ft*rn),_t.splice(tt--,1),pt=sn(pt,.02))}}let Jt=(W,tt)=>{for(let ot=W.z0;ot<W.z1;ot+=3)for(let wt=W.x0;wt<W.x1;wt+=3)K[(ot+204)/3*lt+(wt+204)/3]=tt||-1};function ie(W){if(qr.uRuin.value=1,N[W])return;N[W]=1;let tt=Qe[W];for(let ot=tt.first;ot<tt.first+tt.count;ot++)at[ot]=sn(at[ot],.12),Yt(ot);j=!0}function si(W){if(W.t==="warn"){let tt=Pe[W.bay];ie(tt.house),at[W.bay]=1,j=!0,J.push(W.bay,0)}else if(W.t==="hurt"){ie(Pe[W.bay].house),at[W.bay]=sn(at[W.bay],pr(.75,.25+V.wear[W.bay]/90)),j=dt=!0,Yt(W.bay);let tt=Pe[W.bay],ot=V.hole[W.bay];ot&&Ts(tt,(ot&15)-1,ot>>4,V.spot[W.bay])}else if(W.t==="fall")xr(W);else if(W.t==="land"){let tt=W.cell;Mt(tt);for(let ot=-2;ot<=2;ot++)for(let wt=-2;wt<=2;wt++){let Ft=tt+ot*yn+wt;(V.high[Ft]||P[Ft]>B)&&Mt(Ft)}for(let ot of[1,-1,yn,-yn])V.solid(tt+ot)&&Mt(tt+ot);if(kt++<14&&oi(St.cellX(tt),St.cellZ(tt)))for(let ot=X(.42);ot>0;ot--){let wt=o()*6.283,Ft=1+o()*3;Y(St.cellX(tt)+(o()-.5)*3,R[tt]+.8,St.cellZ(tt)+(o()-.5)*3,Math.cos(wt)*Ft,.5+o()*1.2,Math.sin(wt)*Ft,1+o()*.9,1.1,2.9+o()*1.3,1.2,0,.9)}}}function Ts(W,tt,ot,wt){if(!oi(W.x0,W.z0))return;let[Ft,Bt]=ra[ot],Ht=ot===0?W.x1:ot===1?W.x0:W.x0+wt*3+1.5,Vt=ot===2?W.z1:ot===3?W.z0:W.z0+wt*3+1.5,S=tt*rn+1.6,k=a[W.house],rt=Iu[ot];for(let Z=0,et=s.act>200?12:7;Z<et;Z++){let bt=(o()-.5)*2,Lt=(o()-.5)*2.2,yt=Z<2?.95+o()*.5:.3+o()*.45,Tt=At(ta[Z%7],Ht+rt[0]*bt+Ft*.25,S+Lt,Vt+rt[2]*bt+Bt*.25,ot,yt,yt*(.6+o()*.4),.28,Z<2?0:2,k,W.id);if(Tt<0)break;let zt=Tt*3,jt=1.5+o()*5;ct.v[zt]=Ft*jt+rt[0]*bt*1.5,ct.v[zt+1]=o()*2.5,ct.v[zt+2]=Bt*jt+rt[2]*bt*1.5,ct.w[zt]=(o()-.5)*9,ct.w[zt+1]=(o()-.5)*5,ct.w[zt+2]=(o()-.5)*9}for(let Z=X(6);Z>0;Z--){let et=2+o()*5;Y(Ht+Ft*.6,S+(o()-.5)*1.6,Vt+Bt*.6,Ft*et+rt[0]*(o()-.5)*2,.3+o(),Bt*et+rt[2]*(o()-.5)*2,1.2+o()*1.1,.9,2.6+o()*1.4,1.9)}}let jn={x:0,z:0,w:1e9,h:1e9},oi=(W,tt)=>pi(W-jn.x)<jn.w&&pi(tt-jn.z)<jn.h;function xr(W){let tt=Pe[W.bay],ot=Qe[tt.house];ie(tt.house);for(let Ot of[0,1,2,3])tt.nb[Ot]>=0&&(at[tt.nb[Ot]]=sn(at[tt.nb[Ot]],.42));at[tt.id]=$[tt.id]=sn(.45,at[tt.id]*.5),j=!0;let wt=ee[tt.id];ee[tt.id]=V.left[tt.id],Yt(tt.id),dt=!0,pt=.01;let Ft=W.to*rn+(V.held[tt.id]?.25:0);for(let Ot=tt.z0;Ot<tt.z1;Ot+=3)for(let te=tt.x0;te<tt.x1;te+=3)K[(Ot+204)/3*lt+(te+204)/3]=W.to?Ft:-1;if(!W.to)for(let Ot=tt.z0-2;Ot<=tt.z1+2;Ot+=4)for(let te=tt.x0-2;te<=tt.x1+2;te+=4)Mt(St.cellOf(te,Ot));for(let Ot=0;Ot<Wt;Ot++)if(Ut[Ot]&&It[Ot]===tt.id){Ut[Ot]=0,ft=!1;let te=Ot*Jn,ge=At(we[te+3],we[te],we[te+1],we[te+2],we[te+15]%8,we[te+8],we[te+9],we[te+10],we[te+11],we.subarray(te+16,te+19),tt.id,we[te+19]);ge>=0&&(ct.q.set(we.subarray(te+4,te+8),ge*4),Nt[ge*16+5]=we[te+12],Nt[ge*16+6]=we[te+13],Nt[ge*16+7]=we[te+14],ct.age[ge]=1)}let Bt=(tt.x0+tt.x1)/2,Ht=(tt.z0+tt.z1)/2,Vt=oi(Bt,Ht),S=W.from-W.to,k=a[tt.house],[rt,Z]=Ll[W.dir],et=V.gone[tt.house]===1;if(!Vt)return;let bt=1;for(let Ot=0;Ot<Kn;Ot++)V.doom[Ot]<V.left[Ot]&&N[Pe[Ot].house]&&oi(Pe[Ot].x0,Pe[Ot].z0)&&bt++;let Lt=sn(0,s.act-ct.n),yt=sn(5,Lt/bt*(bt>1?.92:.6)),Tt=0;for(let Ot=0;Ot<4;Ot++)(tt.nb[Ot]<0||V.left[tt.nb[Ot]]<W.from)&&(Tt+=(Ot<2?tt.z1-tt.z0:tt.x1-tt.x0)/3);let zt=Math.ceil(S/2)*(Tt/2+1);if(yt<zt*.8){ee[tt.id]=sn(W.to,pr(wt,W.from)-1);let Ot=_t.find(te=>te.i===tt.id);Ot?Ot.v=sn(Ot.v,.5):_t.push({i:tt.id,h:W.from,v:.5}),Yt(tt.id)}let jt=S*(Tt+4),fe=jt>yt?6:3,Kt=jt/(fe/3)>yt?2:1,_e=jt>yt*.8?6:3;for(let Ot=W.to;Ot<W.from;Ot+=Kt){let te=pr(Kt,W.from-Ot)*rn,ge=Ot*rn+te/2,Ge=(Ot-W.to)*.035;for(let Se=0;Se<4;Se++){let mn=tt.nb[Se];if(mn>=0&&V.left[mn]>Ot)continue;let Xe=mn<0,bn=Se<2?tt.z1-tt.z0:tt.x1-tt.x0,pe=sn(1,Pu(bn/fe)),Ye=bn/pe,[Ze,ve]=ra[Se],ye=Iu[Se];if(!(!Xe&&o()<.6))for(let $e=0;$e<pe;$e++){let vr=($e+.5)*Ye-bn/2,ca=(Se===0?tt.x1:Se===1?tt.x0:Bt+vr)-Ze*.14,ha=(Se===2?tt.z1:Se===3?tt.z0:Ht+vr)-ve*.14,tr=At(zl[In(o()*7)],ca,ge,ha,Se,Ye,te,Xe?.4:.22,Xe?0:2,k,tt.id);if(tr<0)break;let yr=tr*3,As=(Ot-W.to+1)/6,Qs=.35+o()*(.9+1.5*As),to=et?(.4+Ot*.32)*(.7+o()*.5):.35*As;ct.v[yr]=Ze*Qs+rt*to+(o()-.5)*.5,ct.v[yr+2]=ve*Qs+Z*to+(o()-.5)*.5,ct.wait[tr]=Ge+o()*.07;let er=.25+o()*.9;ct.w[yr]=ve*er+(o()-.5)*.35,ct.w[yr+1]=(o()-.5)*.35,ct.w[yr+2]=-Ze*er+(o()-.5)*.35,ct.out[tr*2]=Ze*.9,ct.out[tr*2+1]=ve*.9}}let Xt=sn(1,Pu((tt.x1-tt.x0)/_e)),pn=sn(1,Pu((tt.z1-tt.z0)/_e)),Re=(tt.x1-tt.x0)/Xt,Fn=(tt.z1-tt.z0)/pn;for(let Se=0;Se<Xt;Se++)for(let mn=0;mn<pn;mn++){let Xe=tt.x0+(Se+.5)*Re,bn=tt.z0+(mn+.5)*Fn,pe=At(zl[In(o()*7)],Xe,Ot*rn+te-.17,bn,4,Re,Fn,.38,1,Ot+Kt>=tt.floors?l[tt.house]:k,tt.id,o()+(Ot+Kt>=tt.floors?8:0));if(pe<0)break;let Ye=pe*3,Ze=Xe-Bt+rt*2,ve=bn-Ht+Z*2,ye=dx(Ze,ve)||1,$e=o()*1.1+(et?Ot*.22:0);ct.v[Ye]=Ze/ye*$e,ct.v[Ye+2]=ve/ye*$e,ct.wait[pe]=Ge+.02+o()*.1,ct.w[Ye]=(o()-.5)*1.3+ve/ye*.4,ct.w[Ye+2]=(o()-.5)*1.3-Ze/ye*.4,ct.out[pe*2]=Ze/ye,ct.out[pe*2+1]=ve/ye}if(s.act-ct.n>30&&Kt===1)for(let Se=0;Se<3;Se++){let mn=In(o()*4),[Xe,bn]=ra[mn],pe=Se===0,Ye=Bt+Xe*2+(o()-.5)*3,Ze=Ht+bn*2+(o()-.5)*3,ve=At(pe?zl[0]:ta[In(o()*7)],Ye,ge+o()-.5,Ze,mn,pe?1.25:.7+o()*.8,pe?1.7:.6+o()*.6,pe?.1:.4,pe?3:2,k,tt.id);if(ve<0)break;let ye=ve*3,$e=1+o()*3;ct.v[ye]=Xe*$e,ct.v[ye+1]=o(),ct.v[ye+2]=bn*$e,ct.wait[ve]=Ge+o()*.15,ct.w[ye]=(o()-.5)*5,ct.w[ye+1]=(o()-.5)*4,ct.w[ye+2]=(o()-.5)*5,ct.out[ve*2]=Xe,ct.out[ve*2+1]=bn}}Q=bt>3?.45:1;for(let Ot=0;Ot<4;Ot++){let[te,ge]=ra[Ot];if(tt.nb[Ot]>=0&&V.left[tt.nb[Ot]]>W.to)continue;let Ge=Ot<2?tt.z1-tt.z0:tt.x1-tt.x0,Xt=Iu[Ot],pn=Ot===0?tt.x1:Ot===1?tt.x0:Bt,Re=Ot===2?tt.z1:Ot===3?tt.z0:Ht;for(let Fn=0,Se=X(1.3*S);Fn<Se;Fn++){let mn=1+o()*2.4,Xe=(o()-.5)*Ge;Y(pn+Xt[0]*Xe,(W.to+o()*S)*rn,Re+Xt[2]*Xe,te*mn,-2-o()*3,ge*mn,1.3+o()*1.1,1.1,3.2+o()*1.6,1.3,o()*.3,.9)}if(W.to<2)for(let Fn=0,Se=X(3+S*.7);Fn<Se;Fn++){let mn=5+o()*7,Xe=(o()-.5)*Ge,bn=.35+o()*.9;Y(pn+Xt[0]*Xe+te,.9,Re+Xt[2]*Xe+ge,te*mn+Xt[0]*Xe*.4,.5+o()*1.1,ge*mn+Xt[2]*Xe*.4,1.9+o()*1.7,1.8,5+o()*2.6,1.5,bn,1)}}for(let Ot=0,te=X(2+S);Ot<te;Ot++)Y(Bt+(o()-.5)*6,Ft+1+o()*S*rn*.6,Ht+(o()-.5)*6,(o()-.5)*2,.6+o()*1.4,(o()-.5)*2,1.3+o()*1.2,2.4,5.2+o()*2.2,.8,.1+o()*.6,.85);Q=1}let hn={x:1e9,z:1e9,d:0},Ln=!0,Ai=!1;function $r(W){let tt=sn(12,W.d*.07);if(ft&&!dt&&!Ln&&pi(W.focus.x-hn.x)<tt&&pi(W.focus.z-hn.z)<tt&&pi(W.d-hn.d)<W.d*.12)return;let ot=!ft||Ln||hn.x!==W.focus.x||hn.z!==W.focus.z;hn.x=W.focus.x,hn.z=W.focus.z,hn.d=W.d,Ln=!1,ft=!0;let wt=W.radius*1.9+tt+6,Ft=W.radius*1.35+tt+22;if(jn.x=hn.x,jn.z=hn.z-6,jn.w=wt,jn.h=Ft,ot){let Ht=0;for(let S=0;S<Wt;S++)if(Ut[S]&&pi(we[S*Jn]-hn.x)<wt&&pi(we[S*Jn+2]-hn.z)<Ft){let k=S*Jn,rt=Ht++*Jn;for(let Z=0;Z<Jn;Z++)y.a[rt+Z]=we[k+Z]}y.count=Ht,x(y,0,Ht),Ht=0;let Vt=0;for(let S=0;S<it;S++){let k=L[S];if(P[k]===B&&R[k]<=B){F[k]=0;continue}L[Vt++]=k;let rt=St.cellX(k),Z=St.cellZ(k);Ht>=2600||pi(rt-hn.x)>wt||pi(Z-hn.z)>Ft||(b.a[Ht*2]=rt,b.a[Ht*2+1]=Z,v.a[Ht*4]=rt,v.a[Ht*4+1]=Z,v.a[Ht*4+2]=Ri(k*.618034),v.a[Ht*4+3]=Ri(k*.7548777),Ht++)}it=Vt,b.count=v.count=Ht,x(b,0,Ht),x(v,0,Ht)}dt=!1;let Bt=0;for(let Ht=0;Ht<Qe.length;Ht++){if(!N[Ht])continue;let Vt=Qe[Ht];if(!(pi(Vt.cx-hn.x)>wt+15||pi(Vt.cz-hn.z)>Ft+15))for(let S=Vt.first;S<Vt.first+Vt.count;S++){let k=Pe[S],rt=ee[S],Z=k.floors,et=(V.hole[S]&15)-1;for(let bt=0;bt<=rt;bt++){let Lt=0,yt=0;for(let jt=0;jt<4;jt++){let fe=k.nb[jt];fe<0?Lt|=16<<jt|256<<jt:ee[fe]>bt?Lt|=16<<jt:(Lt|=1<<jt,yt++)}if(bt===rt)if(rt===Z){if(!yt)continue;Lt|=8192}else{if(!rt&&Zr(k))continue;Lt|=4096}else if(!yt&&et!==bt)continue;if(Bt>=900)break;let Tt=Bt++*7,zt=E.a;zt[Tt]=(k.x0+k.x1)/2,zt[Tt+1]=bt*rn+(bt?0:.2)-(rt===Z&&bt===rt?.06:0),zt[Tt+2]=(k.z0+k.z1)/2,zt[Tt+3]=Ri(S*.618034+bt*.4142),zt[Tt+4]=k.x1-k.x0,zt[Tt+5]=k.z1-k.z0,zt[Tt+6]=Lt}}}E.count=Bt,x(E,0,Bt)}let Zr=W=>{let tt=St.cellOf((W.x0+W.x1)/2,(W.z0+W.z1)/2);return V.high[tt]>14},Ri=W=>W-In(W),Ci={on:si,casters:_,mesh:w,body:ct,ground:ht,set(W){V=W,ct.clear(),_t.length=0,ee.set(W.left),Ut.fill(0),Wt=Ct=0,J.length=0,$.fill(0),at.fill(0),N.fill(0),G=0,st.fill(0),it=0,F.fill(0),R.fill(B),P.fill(B),A.fill(0),K.fill(-1);for(let ot of St.buildings)for(let wt=ot.z0;wt<ot.z1;wt+=3)for(let Ft=ot.x0;Ft<ot.x1;Ft+=3)K[(wt+204)/3*lt+(Ft+204)/3]=ot.h;let tt=!1;for(let ot of Pe){let wt=W.left[ot.id];for(let Ft=ot.z0;Ft<ot.z1;Ft+=3)for(let Bt=ot.x0;Bt<ot.x1;Bt+=3)K[(Ft+204)/3*lt+(Bt+204)/3]=wt?wt*rn:-1;(wt<ot.floors||W.hole[ot.id]||W.wear[ot.id])&&(N[ot.house]=1,tt=!0)}for(let ot of Pe){let wt=W.left[ot.id];$[ot.id]=at[ot.id]=N[ot.house]?wt<ot.floors?.45:W.wear[ot.id]?pr(.75,.25+W.wear[ot.id]/90):.12:0,Yt(ot.id)}qr.uRuin.value=tt?1:0;for(let ot=yn;ot<ki-yn;ot++)(W.high[ot]||W.solid(ot))&&Mt(ot);for(let ot=0;ot<G;ot++){let wt=O[ot];R[wt]=P[wt],A[wt]=sn(0,R[wt]-(P[wt]===B?B:z[wt])),st[wt]=0}G=0,re.set(le);for(let ot=0;ot<ki;ot++)if($t(ot),R[ot]>B)for(let wt=-1;wt<=1;wt++)for(let Ft=-1;Ft<=1;Ft++)Ie(ot+wt*yn+Ft);D.needsUpdate=!0,ft=!1,dt=Ln=!0,r()},trodden(W){Mt(W);for(let tt of[1,-1,yn,-yn])Mt(W+tt)},quality(W){s=Cu[W]??Cu.low,Ln=!0},frame(W,tt){let ot=performance.now();if(!V)return;if(Gt=sn(2,Pu(6*s.puff)),kt=0,j){j=!1;for(let Vt=0;Vt<Kn;Vt++)if($[Vt]!==at[Vt]){let S=at[Vt]-$[Vt];$[Vt]=pi(S)<.01?at[Vt]:$[Vt]+(S>0?pr(S,W*2.2):sn(S,-W)),j=!0,Yt(Vt)}}if(W>0)for(let Vt=0;Vt<J.length;Vt+=2){let S=Pe[J[Vt]];if(J[Vt+1]+=W,J[Vt+1]>.62||V.doom[S.id]===255){J.splice(Vt,2),Vt-=2;continue}if(!oi(S.x0,S.z0)||o()>W*26*s.puff)continue;let k=In(o()*4);for(let Tt=0;Tt<4&&S.nb[k]>=0;Tt++)k=(k+1)%4;if(S.nb[k]>=0)continue;let[rt,Z]=ra[k],et=o(),bt=k===0?S.x1:k===1?S.x0:S.x0+et*(S.x1-S.x0),Lt=k===2?S.z1:k===3?S.z0:S.z0+et*(S.z1-S.z0),yt=(1+In(o()*V.left[S.id]))*rn;if(Ai||e.put(dr,bt+rt*.25,yt,Lt+Z*.25,rt*.4,-.6,Z*.4,.8+o()*.5,.25,1.3,sa[0],sa[1],sa[2],-5,.4),o()<.45){let Tt=At(ta[In(o()*7)],bt+rt*.3,yt,Lt+Z*.3,k,.22+o()*.3,.2+o()*.2,.2,2,a[S.house],S.id);Tt>=0&&(ct.v[Tt*3]=rt*(.5+o()),ct.v[Tt*3+2]=Z*(.5+o()),ct.w[Tt*3]=(o()-.5)*6,ct.w[Tt*3+2]=(o()-.5)*6)}}let wt=performance.now();W>0&&(_t.length&&Dt(W),Oe(W),ct.n&&ct.step(W));let Ft=performance.now();$r(tt);let Bt=ct.top;if(Bt){let Vt=g.a;for(let S=0;S<Bt;S++)if(ct.live[S])T(S,Vt,S*Jn);else{let k=S*Jn;Vt[k+1]=-50,Vt[k+8]=Vt[k+9]=Vt[k+10]=0}x(g,0,Bt)}g.g.instanceCount=Bt,y.g.instanceCount=y.count,b.g.instanceCount=b.count,v.g.instanceCount=v.count,E.g.instanceCount=E.count;let Ht=tt.d>330||!s.fine||b.count>420;v.g.setDrawRange(0,Ht?v.g.userData.few:v.g.userData.all),E.g.setDrawRange(0,tt.d>330?E.g.userData.few:E.g.userData.all),w.act.visible=M.visible=Bt>0,w.rest.visible=C.visible=y.count>0,w.heap.visible=b.count>0,w.litter.visible=v.count>0,w.room.visible=E.count>0,pt>0&&(pt===.01&&r(!0),(pt+=W)>.6&&!V.falls.length&&(pt=0,r())),ai.ms=performance.now()-ot,ai.solve=Ft-wt,ai.moving=ct.n,ai.resting=y.count,ai.cells=b.count,ai.rooms=E.count,ct.n>ai.peak&&(ai.peak=ct.n)},stats:{ms:0,solve:0,moving:0,resting:0,cells:0,rooms:0,peak:0,warm:0},*rehearse(){let W=V,tt=ai.peak,ot=new jo(si),wt={focus:{x:0,z:0},radius:400,d:100};Ai=!0,Ci.set(ot);let Ft=Qe[0];for(let Bt of Qe)Bt.count>Ft.count&&(Ft=Bt);for(let Bt=Ft.first;Bt<Ft.first+Ft.count;Bt++)ot.drop(Pe[Bt],0,1+Bt%4,Bt%16,0);yield;for(let Bt=0;Bt<180;Bt++){let Ht=performance.now();Bt%6===0&&ot.step(),Ci.frame(1/60,wt),ai.warm+=performance.now()-Ht,Bt%4===3&&(yield)}Ai=!1,Ci.set(W),ai.peak=tt},warm(W){let tt=qr.uRuin.value;qr.uRuin.value=1;for(let ot of[g,y,b,v,E])ot.a.fill(0,0,ot.n),ot.a[1]=-30,ot.g.instanceCount=1;b.a[0]=b.a[1]=v.a[0]=v.a[1]=0,g.a[7]=y.a[7]=1,g.a[8]=g.a[9]=y.a[8]=y.a[9]=1,E.a[4]=E.a[5]=6;for(let ot of[g,y,b,v,E])x(ot,0,1);for(let ot in w)w[ot].visible=!0;M.visible=!0,W(),qr.uRuin.value=tt,Ln=!0;for(let ot of[g,y,b,v,E])ot.g.instanceCount=0}},ai=Ci.stats;return Ci}function Iw(){let i=[];for(let e=-2;e<2;e++)for(let n=-2;n<2;n++){let r=[n,0,e],s=[n+1,0,e],o=[n+1,0,e+1],a=[n,0,e+1];i.push(...n+e&1?[...r,...o,...s,...r,...a,...o]:[...r,...a,...s,...s,...a,...o])}let t=new un;return t.setAttribute("position",new ue(i,3)),t.instanceCount=0,t}function Dw(i){let t=Qe.map(()=>new Float32Array([.2,.18,.15])),e=new Float32Array(Qe.length),n=Qe.map(()=>new Float32Array([.2,.18,.15])),r=new Float32Array(Qe.length),s=new Float32Array(Qe.length*4);return i.traverse(o=>{if(!o.isMesh||!(o.material===Je.metal||o.material===Je.wall||o.material===Je.facade)||!o.geometry.attributes.position.array||!o.geometry.attributes.color)return;let a=o.geometry.attributes.position.array,l=o.geometry.attributes.color.array;for(let c=0;c<a.length;c+=9){let h=(a[c+1]+a[c+4]+a[c+7])/3;if(h<9)continue;let u=a[c+3]-a[c],f=a[c+5]-a[c+2],m=a[c+6]-a[c],x=a[c+8]-a[c+2],p=f*m-u*x;if(p<9)continue;let d=mx((a[c]+a[c+3]+a[c+6])/3,(a[c+2]+a[c+5]+a[c+8])/3);if(d<0||pi(h-Qe[d].b.floors*rn)>1.2)continue;let g=c/3*4;if(o.material===Je.metal){s[d*4]+=p;for(let y=0;y<3;y++)s[d*4+1+y]+=p*l[g+y]/65535}else p>r[d]&&(r[d]=p,n[d].set([l[g]/65535,l[g+1]/65535,l[g+2]/65535]))}}),Qe.forEach((o,a)=>{if(s[a*4]>(o.b.x1-o.b.x0)*(o.b.z1-o.b.z0))for(let l=0;l<3;l++)n[a][l]=s[a*4+1+l]/s[a*4]}),i.traverse(o=>{if(!o.isMesh||o.material!==Je.facade||!o.geometry.attributes.position.array)return;let a=o.geometry.attributes.position.array,l=o.geometry.attributes.color.array;for(let c=0;c<a.length;c+=9){let h=(a[c]+a[c+3]+a[c+6])/3,u=(a[c+2]+a[c+5]+a[c+8])/3,f=mx(h,u);if(f<0)continue;let m=pr(a[c+1],a[c+4],a[c+7]),x=sn(a[c+1],a[c+4],a[c+7]);if(m>.5||x-m<=e[f])continue;e[f]=x-m;let p=c/3*4;t[f].set([l[p]/65535,l[p+1]/65535,l[p+2]/65535])}}),{wallColour:t,roofColour:n}}var mx=(i,t)=>{for(let e of Qe)if(i>e.b.x0-.2&&i<e.b.x1+.2&&t>e.b.z0-.2&&t<e.b.z1+.2)return e.id;return-1};function vx(i,t,e,n=700){let r=new Si;r.box("horde","#3a3630",0,.75,0,.5,.75,.3),r.box("horde","#5d5648",0,1.5,.04,.26,.3,.28),r.box("horde","#26262a",-.13,0,.08,.18,.78,.2,0,.12),r.box("horde","#26262a",.13,0,-.08,.18,.78,.2,0,-.12),r.box("horde","#544a3c",-.31,.85,.16,.13,.6,.14,0,-.5),r.box("horde","#544a3c",.31,.85,.2,.13,.6,.14,0,-.7);let s=Je.horde.clone();s.onBeforeCompile=Je.horde.onBeforeCompile,s.customProgramCacheKey=Je.horde.customProgramCacheKey;let o=new yi(r.geometry("horde"),s,n);o.frustumCulled=!1,o.name="walkers",i.add(o),o.count=n;let{floor:a,sin:l,cos:c,atan2:h,abs:u,min:f,max:m}=Math,x=nn(91),p=new Float32Array(n),d=new Float32Array(n),g=new Float32Array(n),y=new Float32Array(n),b=new Float32Array(n),v=new Float32Array(n).fill(-1),E=new Uint8Array(n),w=new Nl("horde"),_=-1,M=0,C=null,P=0,R=o.instanceMatrix.array;w.start(t,Su),w.work(),_=t.changed;let A=I=>{let D=e(p[I],g[I]),B=t.high[m(0,St.cellOf(p[I],g[I]))]/10;return D<B+2.5?D:B};function z(I){let D=C??St.GATES[a(x()*10)],B=x()*26,O=(x()*2-1)*(D.half??6);p[I]=D.x-D.d[0]*B+D.d[1]*O,g[I]=D.z-D.d[1]*B+D.d[0]*O,b[I]=1.2+x()*.9,v[I]=-1,E[I]=0,d[I]=A(I)}for(let I=0;I<n;I++)z(I);return{mesh:o,way:w,get felled(){return P},set felled(I){P=I},gather(I,D,B){for(let O=0;O<n;O++)for(let st=0;st<40;st++){let L=x()*6.283,F=Math.sqrt(x())*B,G=I+c(L)*F,it=D+l(L)*F,lt=St.cellOf(G,it);if(!(lt<0||w.next[lt]<0||t.solid(lt))){p[O]=G,g[O]=it,v[O]=-1,E[O]=0,d[O]=A(O);break}}},crush(I){let D=St.cellX(I),B=St.cellZ(I);for(let O=0;O<n;O++)v[O]<0&&u(p[O]-D)<2.1&&u(g[O]-B)<2.1&&(v[O]=0,E[O]=1,P++)},blast(I,D,B){for(let O=0;O<n;O++)v[O]<0&&(p[O]-I)**2+(g[O]-D)**2<B*B&&(v[O]=0,P++)},update(I){M-=I,w.busy?w.work(1600):_!==t.changed&&M<=0&&(_=t.changed,M=.5,w.start(t,Su));for(let D=0;D<n;D++){let B=0;if(v[D]>=0)v[D]+=I,B=f(1,v[D]*4),v[D]>14&&z(D);else{let lt=St.cellOf(p[D],g[D]),K=lt<0?-1:w.next[lt];if(K<0){z(D);continue}let vt=(D%7-3)*.42,V=(D%5-2)*.5,ut=St.cellX(K)+vt-p[D],ht=St.cellZ(K)+V-g[D],Mt=h(ut,ht),$t=h(l(Mt-y[D]),c(Mt-y[D]));y[D]+=$t*f(1,I*4);let Rt=b[D]/op("horde",t.high[lt])*I,le=p[D]+l(y[D])*Rt,re=g[D]+c(y[D])*Rt,Qt=St.cellOf(le,re);Qt===lt||w.next[Qt]>=0||w.dist[Qt]===0?(p[D]=le,g[D]=re):(p[D]+=(St.cellX(lt)-p[D])*I,g[D]+=(St.cellZ(lt)-g[D])*I,y[D]+=I*2)}E[D]||(d[D]+=(A(D)-d[D])*f(1,I*10));let O=D*16,st=l(y[D]),L=c(y[D]),F=B*1.5,G=c(F),it=l(F);R[O]=L,R[O+1]=0,R[O+2]=-st,R[O+4]=st*it,R[O+5]=G,R[O+6]=L*it,R[O+8]=st*G,R[O+9]=-it,R[O+10]=L*G,R[O+12]=p[D],R[O+13]=d[D]+B*.15,R[O+14]=g[D],R[O+15]=1}o.instanceMatrix.needsUpdate=!0}}}function yx(i,t,e){let n=[["horde","#ff5a48"],["wick","#ff9a3a"],["anvil","#6f8fff"],["rain","#d9dde0"]],r=n.map(([c])=>new Nl(c)),s=n.map(([,c])=>{let h=new We;h.setAttribute("position",new Ke(new Float32Array(400*3),3));let u=new To(h,new Ls({color:c,depthTest:!1}));return u.frustumCulled=!1,u.renderOrder=9,u.visible=!1,u.layers.set(1),i.add(u),u}),o=null,a=-1,l=0;return{kinds:n,hide(){o=null;for(let c of s)c.visible=!1},from(c,h){o=[c,h],a=-1},cost:()=>r.map(c=>o?c.dist[St.cellOf(...o)]:0),update(){if(!o||(a!==t.changed&&!r[l].busy&&r[l].start(t,Su),!r[l].busy)||!r[l].work(1600))return;let c=s[l].geometry.attributes.position,h=St.cellOf(...o),u=0;for(;h>=0&&u<400;){let f=St.cellX(h)+(l-1.5)*.7,m=St.cellZ(h)+(l-1.5)*.7;c.setXYZ(u++,f,Math.min(20,e(f,m))+.5,m),h=r[l].next[h]}c.needsUpdate=!0,s[l].geometry.setDrawRange(0,u),s[l].visible=u>1,++l===4&&(l=0,a=t.changed)}}}var Yr=new URLSearchParams(location.search),mr=i=>document.getElementById(i),Wl=Al[Yr.get("tier")]?Yr.get("tier"):np?"pad":"high",{min:Js,max:js,hypot:Fu,floor:EP}=Math;Yr.get("ui")==="0"&&document.body.classList.add("bare");var gr=oe,Sn=m1(Wl),{scene:Qi,camera:Nu,rig:dn,renderer:ri,look:_x}=Sn;Sn.resize();addEventListener("resize",Sn.resize);Qi.background=new Pt(gr.bg);Qi.fog=new Ra(gr.fog,gr.fogK);var bx=new Ga(gr.sky,gr.soil,gr.hemi),Es=new Wa(gr.sun,gr.sunK);Qi.add(bx,Es);_x.ex.value=gr.ex;Es.position.set(170,230,-120);Es.castShadow=ce||Sn.tier.moon;Object.assign(Es.shadow.camera,{left:-300,right:300,top:300,bottom:-300,near:10,far:700});Es.shadow.mapSize.setScalar(Sn.tier.shadow);Es.shadow.bias=-5e-4;Es.shadow.normalBias=.12;ri.shadowMap.autoUpdate=!1;ri.shadowMap.needsUpdate=!0;var _n,ws,Ss=null,Dn=null,Xr,Yl,ql=0,pp=0,Mx=1,mp="shell",wx=Yr.get("manual")==="1",Xl=9,xp=!1,fn={x:0,z:-112},aa={sim:0,all:0,ruin:0,draw:0},la=[];Yr.has("at")&&([fn.x,fn.z]=Yr.get("at").split(",").map(Number));dn.zoom=+(Yr.get("zoom")??1);var Bi=new jo(i=>{Dn?.on(i),i.t==="land"&&Xr?.crush(i.cell)}),Lw={shell:"\u5766\u514B\u4E3B\u70AE",salvo:"\u706B\u7BAD\u8F66\u9F50\u5C04",strike:"\u7A7A\u88AD",bazooka:"\u706B\u7BAD\u7B52"},Vl=(i,t)=>la.push({t:ql+i,f:t});function Du(i,t,e,n,r=0,s=0){let o=i==="rocket"?$h.rain.main.r:i==="bomb"?$h.owl.ability.r:i==="shell"?$h.anvil.main.r:5,a=e<1.5;a?_n.explode(i==="rocket"?"l":"m",t,n,o):_n.boom(t-r*.8,e,n-s*.8,i==="rocket"?1.5:.9,10,.9),a&&Xr.blast(t,n,o),Bi.hit(i,t,e,n,0,r,s)}function Sx(i,t){if(i==="shell"||i==="bazooka"){let e=i==="shell"?55:28,n=t.x+t.nx*e+t.nz*e*.35,r=t.z+t.nz*e+t.nx*e*.35,s=Fu(t.x-n,t.z-r)||1,o=i==="shell"?700:90;if(!t.nx&&!t.nz)return Du(i,t.x,t.y,t.z);_n.tracer(n,2.2,r,t.x,t.y,t.z,o,i==="shell"?.3:.16,3,2,1,0,i==="shell"?25:4),i==="bazooka"&&_n.trail(n,2,r,(t.x-n)/s*o,(t.y-2)/s*o,(t.z-r)/s*o,0,s/o,.22,1.1,8,.6),Vl(s/o,()=>Du(i,t.x,t.y,t.z,(t.x-n)/s,(t.z-r)/s))}if(i==="salvo")for(let e=0;e<8;e++){let n=e*2.4,r=5.5*Math.sqrt(e/8),s=t.x+Math.cos(n)*r,o=t.z+Math.sin(n)*r,a=.7;Vl(e*.12,()=>{let l=Lu(s,o);_n.trail(s+60,l+52,o+30,-60/a,-52/a,-30/a,0,a,.45,2,10,.75),Vl(a,()=>Du("rocket",s,Lu(s,o),o))})}if(i==="strike")for(let e=0;e<8;e++){let n=t.x+(e-3.5)*7.5*(t.nx?0:1),r=t.z+(e-3.5)*7.5*(t.nx?1:0),s=.45;Vl(e*.11,()=>{let o=Lu(n,r);_n.trail(n-8,o+45,r,8/s,-45/s,0,0,s,.3,1.2,6,.7),Vl(s,()=>Du("bomb",n,Lu(n,r),r))})}}var Lu=(i,t)=>{let e=Dn.ground(i,t);return e>1?e:0},Ms=new q,oa={x:0,y:0,z:0,nx:0,nz:0};function Nw(i,t){Ms.set(i/Sn.W*2-1,1-t/Sn.H*2,.5).unproject(Nu).sub(Nu.position).normalize();let e=Nu.position,n=(.3-e.y)/Ms.y,r=[0,0];for(let s of Pe){let o=Bi.left[s.id];if(!o)continue;let a=0,l=n,c=null;for(let[h,u,f,m,x]of[[e.x,Ms.x,s.x0,s.x1,0],[e.y,Ms.y,0,o*rn,1],[e.z,Ms.z,s.z0,s.z1,2]]){let p=(f-h)/u,d=(m-h)/u,g=-1;p>d&&([p,d]=[d,p],g=1),p>a&&(a=p,c=[x,g]),l=Js(l,d)}a<l&&c&&(n=a,r=c[0]===0?[c[1],0]:c[0]===2?[0,c[1]]:[0,0])}return oa.x=e.x+Ms.x*n,oa.y=js(0,e.y+Ms.y*n),oa.z=e.z+Ms.z*n,[oa.nx,oa.nz]=r,oa}var Ex=St.zones.map(()=>({dark:!1,light:1})),Uw=[{a:3,k:.55},{a:.95,k:.55}];function Uu(i,t=!0){let e=performance.now(),n=i*Mx;ql+=n,Ue.uClk.value=ql%1e3;for(let c=0;c<la.length;c++)if(la[c].t<=ql){let h=la[c].f;la.splice(c--,1),h()}pp+=n;let r=performance.now();for(;pp>=wu;)pp-=wu,Bi.step(),Bi.takeNews();aa.sim=performance.now()-r,dn.update(i,fn.x,fn.z,!1),ce?(Ss.zones(Ex,n,"",-1),Ss.sky(0,0,0)):Qi.fog.density=gr.fogK*190/dn.d;let s=performance.now();Dn.frame(n,dn),aa.ruin=performance.now()-s,Xr.update(n),Yl.update(),ws.power.flush(),_n.beams.position.set(...ws.beacon),_n.aimBeams(Uw,ce?0:1,n,1),_n.far.d=dn.d;let o=_n.rain.c.value,a=Js(3,js(.5,dn.d/200));o.copy(dn.focus),_n.rain.box.value.set(125*a,70*a,85*a),_n.rain.len.value=.95*Js(a,1.3),_n.rain.k.value=.1,_n.update(ql,Nu,ri.domElement.height)&&(gp=!0),_x.vg.value=ce?.42:.85,Xl+=i,xp&&Xl>Sn.tier.sunGap&&(xp=!1,Xl=0,ri.shadowMap.needsUpdate=!0);let l=performance.now();t&&(ce&&(Ss.frame(n),Ss.castShadows([],{group:Dn.casters})),gp&&(gp=!1,_n.paint(ri)),Sn.render()),aa.draw=performance.now()-l,aa.all=performance.now()-e}var gp=!0;async function Fw(){await Xg(),_n=L1(Qi,{dust:Sn.tier.dust}),_n.quality(Wl);let i=d1(Qi,ri);for(;;){let s=i.next();if(s.done){ws=s.value;break}await yu()}if(ws.power.flush(),ce&&(Ss=U1({scene:Qi,stage:Sn,fx:_n,world:ws,sun:Es,hemi:bx}),Ss.jump(Ex)),Yr.get("plain")!=="1"?Dn=xx({scene:Qi,renderer:ri,fx:_n,tier:Wl,onMoved:s=>{xp=!0,s&&(Xl=js(Xl,Sn.tier.cast?9:Sn.tier.sunGap-.25))}}):Dn={on(){},set(){},frame(){},warm(){},ground:()=>0,casters:new ti,stats:{}},Xr=vx(Qi,Bi,Dn.ground,Wl==="pad"||Wl==="low"?350:700),Yl=yx(Qi,Bi,Dn.ground),Yr.get("crowd")==="0"&&(Xr.mesh.visible=!1),Dn.set(Bi),dn.update(.016,fn.x,fn.z,!0),Dn.rehearse)for(let s of Dn.rehearse())await yu();let t=O1(Sn,()=>Dn.warm(()=>{ce&&Ss.castShadows([],{group:Dn.casters}),Sn.render()}));for(let s of[...Qi.children])s.isMesh&&!s.isInstancedMesh&&!s.matrixAutoUpdate&&s.frustumCulled&&!s.name&&Sn.keep(s);ws.gates.forEach((s,o)=>Sn.keep(s,St.GATES[o].half+16));for(let s of ws.relays)Sn.keep(s,8,!0);Sn.keep(ws.mark,22),await k1(t.ready),await t.collect(),ri.shadowMap.needsUpdate=!0,Dn.warm(()=>{ce&&Ss.castShadows([],{group:Dn.casters}),Sn.render()}),ri.shadowMap.needsUpdate=!0,Uu(1/60),_n.blast(dn.focus.x,dn.focus.z+400,4),Uu(1/60),_n.clear(),zw();let e=performance.now(),n=0,r=[];requestAnimationFrame(function s(o){requestAnimationFrame(s);let a=o-e;if(e=o,wx){++n===4&&(window.__ready=!0);return}if(Uu(Js(.05,a/1e3)),++n===4&&(window.__ready=!0),r.push(a),r.length>60&&r.shift(),n%12===0){let l=Dn.stats;mr("hud").textContent=`\u6BCF\u5E27 ${(r.reduce((c,h)=>c+h,0)/r.length).toFixed(1)} \u6BEB\u79D2\uFF0C\u6700\u6162 ${js(...r).toFixed(0)}
\u5012\u584C\u811A\u672C ${aa.ruin.toFixed(2)} \u6BEB\u79D2
\u98DE\u7740\u7684\u788E\u5757 ${l.moving}\uFF08\u6700\u591A ${l.peak}\uFF09\u3000\u505C\u4E0B\u7684 ${l.resting}
\u6709\u74E6\u783E\u7684\u683C\u5B50 ${l.cells}\u3000\u9732\u51FA\u7684\u623F\u95F4 ${l.rooms}
\u7838\u6B7B\u548C\u70B8\u6B7B ${Xr.felled}`}})}function zw(){let i=(n,r,s,o)=>{let a=mr(n);for(let[l,c]of r){let h=document.createElement("button");h.textContent=c,h.onclick=()=>{o(l),[...a.children].forEach(u=>u.classList.toggle("on",u===h))},h.classList.toggle("on",s===l),a.append(h)}};i("tools",Object.entries(Lw),mp,n=>{mp=n}),i("pace",[[1,"\u6B63\u5E38"],[.25,"\u6162\u653E"],[.1,"\u66F4\u6162"],[0,"\u505C"]],1,n=>{Mx=n}),i("time",[["night","\u591C"],["day","\u663C"]],ce?"day":"night",n=>{let r=new URLSearchParams(location.search);r.set("time",n),r.set("at",`${fn.x.toFixed(0)},${fn.z.toFixed(0)}`),location.search=r}),mr("reset").onclick=vp,mr("many").onclick=()=>Tx(20),mr("map").onclick=()=>{dn.wantMap=!dn.wantMap},mr("near").onclick=()=>{dn.zoom=dn.zoom<.6?1:.45},mr("lead").onclick=()=>Xr.gather(fn.x,fn.z,24),mr("ways").onclick=()=>{mr("ways").classList.toggle("on")?Yl.from(fn.x,fn.z):Yl.hide()};let t=ri.domElement,e=null;t.addEventListener("pointerdown",n=>{e={x:n.clientX,y:n.clientY,ax:fn.x,az:fn.z,far:!1},t.setPointerCapture(n.pointerId)}),t.addEventListener("pointermove",n=>{if(!e)return;let r=n.clientX-e.x,s=n.clientY-e.y;if(Fu(r,s)>6&&(e.far=!0),e.far){let o=2*dn.d*Math.tan(Math.PI/12)/Sn.H;fn.x=js(-220,Js(220,e.ax-r*o)),fn.z=js(-230,Js(170,e.az-s*o*1.2))}}),t.addEventListener("pointerup",n=>{e&&!e.far&&Sx(mp,{...Nw(n.clientX,n.clientY)}),e=null}),t.addEventListener("wheel",n=>{dn.zoom=js(.2,Js(1.8,dn.zoom*(n.deltaY>0?1.12:.89)))},{passive:!0}),addEventListener("keydown",n=>{n.key==="m"&&(dn.wantMap=!dn.wantMap),n.key==="r"&&vp()})}function vp(){Bi.reset(),Dn.set(Bi),la.length=0,_n.clear(),Xr.felled=0,Dn.stats.peak=0}function Tx(i,t=null){(t?t.map(n=>Qe[n]):[...Qe].sort((n,r)=>Fu(n.cx-fn.x,n.cz-fn.z)-Fu(r.cx-fn.x,r.cz-fn.z)).slice(0,i)).forEach((n,r)=>{for(let s=n.first;s<n.first+n.count;s++)Bi.drop(Pe[s],0,Bi.tick+6+r+s%n.nx,r*5%16,0)})}var Ow=()=>{let i=ri.getContext(),t=new Uint8Array(4);return ri.setRenderTarget(null),i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,t),performance.now()};Object.assign(window,{__hold:i=>{wx=i},__step:(i=1/60,t=1)=>{for(let e=0;e<t;e++)Uu(i,e===t-1||t<4);return{...Dn.stats}},__ruin:Bi,__view:()=>Dn,__houses:Qe,__bays:Pe,__at:(i,t,e=1)=>{fn.x=i,fn.z=t,dn.zoom=e;for(let n=0;n<2;n++)dn.update(.016,i,t,!0)},__map:i=>{dn.wantMap=i,dn.update(1,fn.x,fn.z,!0)},__fire:(i,t)=>Sx(i,{nx:0,nz:0,y:1.5,...t}),__collapse:Tx,__reset:vp,__walkers:()=>Xr,__rig:dn,__trails:()=>Yl,__cost:aa,__stage:Sn,__fx:_n,__sync:Ow,__programs:()=>ri.info.programs.length,__calls:()=>({calls:ri.info.render.calls,tris:ri.info.render.triangles})});Fw().catch(i=>{console.error(i),mr("hud").textContent=String(i.stack??i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
