(()=>{var bv=Object.defineProperty;var Gn=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var Mv=(i,t)=>{for(var e in t)bv(i,e,{get:t[e],enumerable:!0})};function wv(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Sv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wm(){let i=vl("canvas");return i.style.display="block",i}function yl(...i){let t="THREE."+i.shift();ao?ao("log",t,...i):console.log(t,...i)}function qm(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function se(...i){i=qm(i);let t="THREE."+i.shift();if(ao)ao("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Me(...i){i=qm(i);let t="THREE."+i.shift();if(ao)ao("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function pl(...i){let t=i.join(" ");t in C0||(C0[t]=!0,se(...i))}function Xm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Xr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ai[i&255]+ai[i>>8&255]+ai[i>>16&255]+ai[i>>24&255]+"-"+ai[t&255]+ai[t>>8&255]+"-"+ai[t>>16&15|64]+ai[t>>24&255]+"-"+ai[e&63|128]+ai[e>>8&255]+"-"+ai[e>>16&255]+ai[e>>24&255]+ai[n&255]+ai[n>>8&255]+ai[n>>16&255]+ai[n>>24&255]).toLowerCase()}function Ge(i,t,e){return Math.max(t,Math.min(e,i))}function Ev(i,t){return(i%t+t)%t}function Of(i,t,e){return(1-e)*i+e*t}function $m(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Cu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zm(i,t){if(t.constructor===Float32Array)return i;let e=Cu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Km(i,t){if(t.constructor===Float32Array)return i;let e=Cu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function Tv(){let i={enabled:!0,workingColorSpace:gl,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Je&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Je&&(s.r=no(s.r),s.g=no(s.g),s.b=no(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gr?xl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gl]:{primaries:t,whitePoint:n,transfer:xl,toXYZ:I0,fromXYZ:L0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ki},outputColorSpaceConfig:{drawingBufferColorSpace:ki}},[ki]:{primaries:t,whitePoint:n,transfer:Je,toXYZ:I0,fromXYZ:L0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ki}}}),i}function lr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function no(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Gf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_h.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}function qf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Qf(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ca.fromArray(i,r);let o=s.x*Math.abs(ca.x)+s.y*Math.abs(ca.y)+s.z*Math.abs(ca.z),l=t.dot(ca),c=e.dot(ca),h=n.dot(ca);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function Nv(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Fv(i){Math.abs(i)>65504&&se("DataUtils.toHalfFloat(): Value out of range."),i=Ge(i,-65504,65504),or.floatView[0]=i;let t=or.uint32View[0],e=t>>23&511;return or.baseTable[e]+((t&8388607)>>or.shiftTable[e])}function Uv(i){let t=i>>10;return or.uint32View[0]=or.mantissaTable[or.offsetTable[t]+(i&1023)]+or.exponentTable[t],or.floatView[0]}function H0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Xr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function qv(i,t,e,n,s,r,a,o){let l;if(t.side===vi?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===qr,o),l===null)return null;Jc.copy(o),Jc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Jc);return c<e.near||c>e.far?null:{distance:c,point:Jc.clone(),object:i}}function jc(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Yc),i.getVertexPosition(l,$c),i.getVertexPosition(c,Zc);let h=qv(i,t,e,n,Yc,$c,Zc,W0);if(h){let u=new Q;Ur.getBarycoord(W0,Yc,$c,Zc,u),s&&(h.uv=Ur.getInterpolatedAttribute(s,o,l,c,u,new ee)),r&&(h.uv1=Ur.getInterpolatedAttribute(r,o,l,c,u,new ee)),a&&(h.normal=Ur.getInterpolatedAttribute(a,o,l,c,u,new Q),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new Q,materialIndex:0};Ur.getNormal(Yc,$c,Zc,f.normal),h.face=f,h.barycoord=u}return h}function ih(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Sh.fromBufferAttribute(o,s),Eh.fromBufferAttribute(o,r),e.distanceSqToSegment(Sh,Eh,od,tm)>n)return;od.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(od);if(!(c<t.near||c>t.far))return{distance:c,point:tm.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function Kv(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=jm(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=ey(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let f=e;f<s;f+=e){let d=i[f],x=i[f+1];d<o&&(o=d),x<l&&(l=x),d>h&&(h=d),x>u&&(u=x)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Il(r,a,e,o,l,c,0),a}function jm(i,t,e,n,s){let r;if(s===fy(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=im(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=im(a/n|0,i[a],i[a+1],r);return r&&go(r,r.next)&&(Dl(r),r=r.next),r}function pa(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(go(e,e.next)||gn(e.prev,e,e.next)===0)){if(Dl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Il(i,t,e,n,s,r,a){if(!i)return;!a&&r&&ay(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?jv(i,n,s,r):Jv(i)){t.push(l.i,i.i,c.i),Dl(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Qv(pa(i),t),Il(i,t,e,n,s,r,2)):a===2&&ty(i,t,e,n,s,r):Il(pa(i),t,e,n,s,r,1);break}}}function Jv(i){let t=i.prev,e=i,n=i.next;if(gn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=f&&x.y>=u&&x.y<=d&&dl(s,o,r,l,a,c,x.x,x.y)&&gn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function jv(i,t,e,n){let s=i.prev,r=i,a=i.next;if(gn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),x=Math.min(h,u,f),p=Math.max(o,l,c),m=Math.max(h,u,f),v=pd(d,x,t,e,n),b=pd(p,m,t,e,n),E=i.prevZ,T=i.nextZ;for(;E&&E.z>=v&&T&&T.z<=b;){if(E.x>=d&&E.x<=p&&E.y>=x&&E.y<=m&&E!==s&&E!==a&&dl(o,h,l,u,c,f,E.x,E.y)&&gn(E.prev,E,E.next)>=0||(E=E.prevZ,T.x>=d&&T.x<=p&&T.y>=x&&T.y<=m&&T!==s&&T!==a&&dl(o,h,l,u,c,f,T.x,T.y)&&gn(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;E&&E.z>=v;){if(E.x>=d&&E.x<=p&&E.y>=x&&E.y<=m&&E!==s&&E!==a&&dl(o,h,l,u,c,f,E.x,E.y)&&gn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;T&&T.z<=b;){if(T.x>=d&&T.x<=p&&T.y>=x&&T.y<=m&&T!==s&&T!==a&&dl(o,h,l,u,c,f,T.x,T.y)&&gn(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function Qv(i,t){let e=i;do{let n=e.prev,s=e.next.next;!go(n,s)&&tg(n,e,e.next,s)&&Ll(n,s)&&Ll(s,n)&&(t.push(n.i,e.i,s.i),Dl(e),Dl(e.next),e=i=s),e=e.next}while(e!==i);return pa(e)}function ty(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&cy(a,o)){let l=eg(a,o);a=pa(a,a.next),l=pa(l,l.next),Il(a,t,e,n,s,r,0),Il(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ey(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=jm(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ly(c))}s.sort(ny);for(let r=0;r<s.length;r++)e=iy(s[r],e);return e}function ny(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function iy(i,t){let e=sy(i,t);if(!e)return t;let n=eg(e,i);return pa(n,n.next),pa(e,e.next)}function sy(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(go(i,e))return e;do{if(go(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Qm(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Ll(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&ry(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function ry(i,t){return gn(i.prev,i,t.prev)<0&&gn(t.next,i,i.next)<0}function ay(i,t,e,n){let s=i;do s.z===0&&(s.z=pd(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,oy(s)}function oy(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function pd(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ly(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Qm(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function dl(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Qm(i,t,e,n,s,r,a,o)}function cy(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!hy(i,t)&&(Ll(i,t)&&Ll(t,i)&&uy(i,t)&&(gn(i.prev,i,t.prev)||gn(i,t.prev,t))||go(i,t)&&gn(i.prev,i,i.next)>0&&gn(t.prev,t,t.next)>0)}function gn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function go(i,t){return i.x===t.x&&i.y===t.y}function tg(i,t,e,n){let s=rh(gn(i,t,e)),r=rh(gn(i,t,n)),a=rh(gn(e,n,i)),o=rh(gn(e,n,t));return!!(s!==r&&a!==o||s===0&&sh(i,e,t)||r===0&&sh(i,n,t)||a===0&&sh(e,i,n)||o===0&&sh(e,t,n))}function sh(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function rh(i){return i>0?1:i<0?-1:0}function hy(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&tg(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ll(i,t){return gn(i.prev,i,i.next)<0?gn(i,t,i.next)>=0&&gn(i,i.prev,t)>=0:gn(i,t,i.prev)<0||gn(i,i.next,t)<0}function uy(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function eg(i,t){let e=md(i.i,i.x,i.y),n=md(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function im(i,t,e,n){let s=md(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Dl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function md(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fy(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function sm(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function rm(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function _a(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(am(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(am(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ci(i){let t={};for(let e=0;e<i.length;e++){let n=_a(i[e]);for(let s in n)t[s]=n[s]}return t}function am(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function dy(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:He.workingColorSpace}function Qa(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ah(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function ng(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function gy(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function xy(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=ng(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=gy(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function om(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function lm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function vy(){this._document.hidden===!1&&this.reset()}function Wd(i,t,e,n){let s=Ay(n);switch(e){case Nd:return i*t;case gs:return i*t/s.components*s.byteLength;case Kh:return i*t/s.components*s.byteLength;case Os:return i*t*2/s.components*s.byteLength;case Jh:return i*t*2/s.components*s.byteLength;case Fd:return i*t*3/s.components*s.byteLength;case yi:return i*t*4/s.components*s.byteLength;case jh:return i*t*4/s.components*s.byteLength;case Gl:case Vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wl:case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tu:case nu:return Math.max(i,16)*Math.max(t,8)/4;case Qh:case eu:return Math.max(i,8)*Math.max(t,8)/2;case iu:case su:case au:case ou:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ru:case Xl:case lu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hu:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case uu:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fu:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case du:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case pu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case mu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case gu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _u:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Mu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wu:case Su:case Eu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Tu:case Au:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Yl:case Ru:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ay(i){switch(i){case Qn:case Ld:return{byteLength:1,components:1};case bo:case Dd:case dn:return{byteLength:2,components:1};case $h:case Zh:return{byteLength:2,components:4};case Oi:case Yh:case Bi:return{byteLength:4,components:1};case kd:case zd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var dm,_d,pm,Wr,mm,yo,qr,vi,tn,pr,ms,Nn,bd,Md,Ni,xa,gm,xm,vm,ym,_m,Ti,bm,Mm,wd,Fi,wm,Sm,Em,Tm,Am,Rm,Cm,Pm,Im,uh,fh,dh,Or,ph,mh,io,gh,Vh,Lm,Dm,Us,Sd,Ed,Td,Ad,Rd,Cd,Pd,cd,km,Id,va,_o,Wh,qh,so,Ls,xh,qn,zm,Hl,je,Xh,Ui,Qn,Ld,Dd,bo,Yh,Oi,Bi,dn,$h,Zh,ya,kd,zd,Nd,Fd,yi,cr,mr,gs,Kh,Os,Jh,jh,Gl,Vl,Wl,ql,Qh,tu,eu,nu,iu,su,ru,au,ou,Xl,lu,cu,hu,uu,fu,du,pu,mu,gu,xu,vu,yu,_u,bu,Mu,wu,Su,Eu,Tu,Au,Yl,Ru,ml,vh,ch,hd,ud,fd,dd,Nm,$l,Fm,gr,ki,gl,xl,Je,hh,Um,Om,Bm,Hm,Zl,Gm,Vm,Ud,Od,Bd,Bs,Kl,Yi,ro,C0,ao,Ym,Ds,ai,Uf,yh,ee,Xn,Q,Bf,P0,ce,Hf,I0,L0,He,Ga,_h,Av,oo,Rv,Vf,xi,Ve,bh,an,_l,Br,oe,Va,os,Cv,Pv,Dr,Fc,Li,D0,k0,li,bl,Iv,z0,Wa,nr,Uc,rl,Lv,Dv,N0,F0,U0,O0,kv,qa,Wf,Ke,zn,zv,lo,Jm,kr,Oc,Ft,oi,Ml,ks,ls,ir,Xf,sr,Xa,Ya,B0,Yf,$f,Zf,Kf,Jf,jf,Ur,us,rr,cs,Bc,$a,Za,Ka,zr,Nr,la,al,Hc,Gc,ca,or,co,Pn,Vc,Ov,fn,ho,wl,Sl,re,Bv,ol,td,fs,Hv,Xi,ed,Ja,Di,ll,Vn,Qe,Mh,gi,fa,nd,Gv,Vv,hs,Wv,zs,ar,id,Wc,qc,uo,Yn,G0,ha,Xc,V0,Yc,$c,Zc,sd,Kc,W0,Jc,Ie,cl,q0,X0,Xv,Y0,Qc,rd,$0,ad,El,fo,Rn,Z0,Yv,po,$n,ja,K0,th,J0,$v,hl,ul,hr,ua,Zv,eh,Ns,j0,wh,Tl,Sh,Eh,Q0,fl,nh,od,tm,Th,em,nm,mo,Al,da,ds,Rl,Cl,ur,Ei,Pl,Ah,gd,kl,fr,ma,xo,ba,py,my,we,Rh,dr,Fs,Ch,Ph,Hr,Ih,Lh,Dh,kh,zi,Gr,zh,Nh,Fh,zl,Vr,Uh,Oh,ig,Bh,Nl,Fl,ld,cm,hm,Hh,oh,lh,Is,Ul,Fr,um,fm,Wn,ps,xd,Ol,Zn,to,eo,vo,Gh,Bl,Gd,yy,Vd,_y,by,My,wy,Sy,Ey,Ty,vd,un,gS,ga,yd,qd=Gn(()=>{dm=0,_d=1,pm=2,Wr=1,mm=2,yo=3,qr=0,vi=1,tn=2,pr=0,ms=1,Nn=2,bd=3,Md=4,Ni=5,xa=100,gm=101,xm=102,vm=103,ym=104,_m=200,Ti=201,bm=202,Mm=203,wd=204,Fi=205,wm=206,Sm=207,Em=208,Tm=209,Am=210,Rm=211,Cm=212,Pm=213,Im=214,uh=0,fh=1,dh=2,Or=3,ph=4,mh=5,io=6,gh=7,Vh=0,Lm=1,Dm=2,Us=0,Sd=1,Ed=2,Td=3,Ad=4,Rd=5,Cd=6,Pd=7,cd="attached",km="detached",Id=300,va=301,_o=302,Wh=303,qh=304,so=1e3,Ls=1001,xh=1002,qn=1003,zm=1004,Hl=1005,je=1006,Xh=1007,Ui=1008,Qn=1009,Ld=1010,Dd=1011,bo=1012,Yh=1013,Oi=1014,Bi=1015,dn=1016,$h=1017,Zh=1018,ya=1020,kd=35902,zd=35899,Nd=1021,Fd=1022,yi=1023,cr=1026,mr=1027,gs=1028,Kh=1029,Os=1030,Jh=1031,jh=1033,Gl=33776,Vl=33777,Wl=33778,ql=33779,Qh=35840,tu=35841,eu=35842,nu=35843,iu=36196,su=37492,ru=37496,au=37488,ou=37489,Xl=37490,lu=37491,cu=37808,hu=37809,uu=37810,fu=37811,du=37812,pu=37813,mu=37814,gu=37815,xu=37816,vu=37817,yu=37818,_u=37819,bu=37820,Mu=37821,wu=36492,Su=36494,Eu=36495,Tu=36283,Au=36284,Yl=36285,Ru=36286,ml=2300,vh=2301,ch=2302,hd=2303,ud=2400,fd=2401,dd=2402,Nm=3200,$l=0,Fm=1,gr="",ki="srgb",gl="srgb-linear",xl="linear",Je="srgb",hh=7680,Um=519,Om=512,Bm=513,Hm=514,Zl=515,Gm=516,Vm=517,Ud=518,Od=519,Bd=35044,Bs=35048,Kl="300 es",Yi=2e3,ro=2001;C0={},ao=null;Ym={[uh]:uh,[dh]:io,[ph]:ph,[Or]:mh,[fh]:fh,[io]:dh,[gh]:gh,[mh]:Or},Ds=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uf=Math.PI/180,yh=180/Math.PI;ee=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ge(this.x,t.x,e.x),this.y=Ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ge(this.x,t,e),this.y=Ge(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],x=r[a+2],p=r[a+3];if(u!==p||l!==f||c!==d||h!==x){let m=l*f+c*d+h*x+u*p;m<0&&(f=-f,d=-d,x=-x,p=-p,m=-m);let v=1-o;if(m<.9995){let b=Math.acos(m),E=Math.sin(b);v=Math.sin(v*b)/E,o=Math.sin(o*b)/E,l=l*v+f*o,c=c*v+d*o,h=h*v+x*o,u=u*v+p*o}else{l=l*v+f*o,c=c*v+d*o,h=h*v+x*o,u=u*v+p*o;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],x=r[a+3];return t[e]=o*x+h*u+l*d-c*f,t[e+1]=l*x+h*f+c*u-o*d,t[e+2]=c*x+h*d+o*f-l*u,t[e+3]=h*x-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u-f*d*x;break;case"YXZ":this._x=f*h*u+c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u+f*d*x;break;case"ZXY":this._x=f*h*u-c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u-f*d*x;break;case"ZYX":this._x=f*h*u-c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u+f*d*x;break;case"YZX":this._x=f*h*u+c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u-f*d*x;break;case"XZY":this._x=f*h*u-c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u+f*d*x;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(P0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(P0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ge(this.x,t.x,e.x),this.y=Ge(this.y,t.y,e.y),this.z=Ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ge(this.x,t,e),this.y=Ge(this.y,t,e),this.z=Ge(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bf.copy(this).projectOnVector(t),this.sub(Bf)}reflect(t){return this.sub(Bf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bf=new Q,P0=new Xn,ce=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],x=n[8],p=s[0],m=s[3],v=s[6],b=s[1],E=s[4],T=s[7],I=s[2],A=s[5],y=s[8];return r[0]=a*p+o*b+l*I,r[3]=a*m+o*E+l*A,r[6]=a*v+o*T+l*y,r[1]=c*p+h*b+u*I,r[4]=c*m+h*E+u*A,r[7]=c*v+h*T+u*y,r[2]=f*p+d*b+x*I,r[5]=f*m+d*E+x*A,r[8]=f*v+d*T+x*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,x=e*u+n*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/x;return t[0]=u*p,t[1]=(s*c-h*n)*p,t[2]=(o*n-s*a)*p,t[3]=f*p,t[4]=(h*e-s*l)*p,t[5]=(s*r-o*e)*p,t[6]=d*p,t[7]=(n*l-c*e)*p,t[8]=(a*e-n*r)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return pl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hf.makeScale(t,e)),this}rotate(t){return pl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hf.makeRotation(-t)),this}translate(t,e){return pl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Hf=new ce,I0=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),L0=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);He=Tv();_h=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ga===void 0&&(Ga=vl("canvas")),Ga.width=t.width,Ga.height=t.height;let s=Ga.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ga}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vl("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=lr(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(lr(e[n]/255)*255):e[n]=lr(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Av=0,oo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Av++}),this.uuid=Xr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Gf(s[a].image)):r.push(Gf(s[a]))}else r=Gf(s);n.url=r}return e||(t.images[this.uuid]=n),n}};Rv=0,Vf=new Q,xi=class i extends Ds{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ls,s=Ls,r=je,a=Ui,o=yi,l=Qn,c=i.DEFAULT_ANISOTROPY,h=gr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rv++}),this.uuid=Xr(),this.name="",this.source=new oo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vf).x}get height(){return this.source.getSize(Vf).y}get depth(){return this.source.getSize(Vf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Id)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case so:t.x=t.x-Math.floor(t.x);break;case Ls:t.x=t.x<0?0:1;break;case xh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case so:t.y=t.y-Math.floor(t.y);break;case Ls:t.y=t.y<0?0:1;break;case xh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xi.DEFAULT_IMAGE=null;xi.DEFAULT_MAPPING=Id;xi.DEFAULT_ANISOTROPY=1;Ve=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],x=l[9],p=l[2],m=l[6],v=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-p)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+p)<.1&&Math.abs(x+m)<.1&&Math.abs(c+d+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,T=(d+1)/2,I=(v+1)/2,A=(h+f)/4,y=(u+p)/4,M=(x+m)/4;return E>T&&E>I?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=A/n,r=y/n):T>I?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=A/s,r=M/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=y/r,s=M/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-x)*(m-x)+(u-p)*(u-p)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-x)/b,this.y=(u-p)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ge(this.x,t.x,e.x),this.y=Ge(this.y,t.y,e.y),this.z=Ge(this.z,t.z,e.z),this.w=Ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ge(this.x,t,e),this.y=Ge(this.y,t,e),this.z=Ge(this.z,t,e),this.w=Ge(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bh=class extends Ds{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new xi({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new oo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends bh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},_l=class extends xi{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Br=class extends xi{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},oe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,x,p,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,x,p,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,x,p,m){let v=this.elements;return v[0]=t,v[4]=e,v[8]=n,v[12]=s,v[1]=r,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=u,v[14]=f,v[3]=d,v[7]=x,v[11]=p,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Va.setFromMatrixColumn(t,0).length(),r=1/Va.setFromMatrixColumn(t,1).length(),a=1/Va.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,x=o*h,p=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+x*c,e[5]=f-p*c,e[9]=-o*l,e[2]=p-f*c,e[6]=x+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,x=c*h,p=c*u;e[0]=f+p*o,e[4]=x*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-x,e[6]=p+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,x=c*h,p=c*u;e[0]=f-p*o,e[4]=-a*u,e[8]=x+d*o,e[1]=d+x*o,e[5]=a*h,e[9]=p-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,x=o*h,p=o*u;e[0]=l*h,e[4]=x*c-d,e[8]=f*c+p,e[1]=l*u,e[5]=p*c+f,e[9]=d*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,x=o*l,p=o*c;e[0]=l*h,e[4]=p-f*u,e[8]=x*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+x,e[10]=f-p*u}else if(t.order==="XZY"){let f=a*l,d=a*c,x=o*l,p=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+p,e[5]=a*h,e[9]=d*u-x,e[2]=x*u-d,e[6]=o*h,e[10]=p*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cv,t,Pv)}lookAt(t,e,n){let s=this.elements;return Li.subVectors(t,e),Li.lengthSq()===0&&(Li.z=1),Li.normalize(),Dr.crossVectors(n,Li),Dr.lengthSq()===0&&(Math.abs(n.z)===1?Li.x+=1e-4:Li.z+=1e-4,Li.normalize(),Dr.crossVectors(n,Li)),Dr.normalize(),Fc.crossVectors(Li,Dr),s[0]=Dr.x,s[4]=Fc.x,s[8]=Li.x,s[1]=Dr.y,s[5]=Fc.y,s[9]=Li.y,s[2]=Dr.z,s[6]=Fc.z,s[10]=Li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],x=n[2],p=n[6],m=n[10],v=n[14],b=n[3],E=n[7],T=n[11],I=n[15],A=s[0],y=s[4],M=s[8],z=s[12],U=s[1],g=s[5],_=s[9],R=s[13],C=s[2],G=s[6],X=s[10],D=s[14],S=s[3],w=s[7],P=s[11],k=s[15];return r[0]=a*A+o*U+l*C+c*S,r[4]=a*y+o*g+l*G+c*w,r[8]=a*M+o*_+l*X+c*P,r[12]=a*z+o*R+l*D+c*k,r[1]=h*A+u*U+f*C+d*S,r[5]=h*y+u*g+f*G+d*w,r[9]=h*M+u*_+f*X+d*P,r[13]=h*z+u*R+f*D+d*k,r[2]=x*A+p*U+m*C+v*S,r[6]=x*y+p*g+m*G+v*w,r[10]=x*M+p*_+m*X+v*P,r[14]=x*z+p*R+m*D+v*k,r[3]=b*A+E*U+T*C+I*S,r[7]=b*y+E*g+T*G+I*w,r[11]=b*M+E*_+T*X+I*P,r[15]=b*z+E*R+T*D+I*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],x=t[3],p=t[7],m=t[11],v=t[15],b=l*d-c*f,E=o*d-c*u,T=o*f-l*u,I=a*d-c*h,A=a*f-l*h,y=a*u-o*h;return e*(p*b-m*E+v*T)-n*(x*b-m*I+v*A)+s*(x*E-p*I+v*y)-r*(x*T-p*A+m*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],x=t[12],p=t[13],m=t[14],v=t[15],b=e*o-n*a,E=e*l-s*a,T=e*c-r*a,I=n*l-s*o,A=n*c-r*o,y=s*c-r*l,M=h*p-u*x,z=h*m-f*x,U=h*v-d*x,g=u*m-f*p,_=u*v-d*p,R=f*v-d*m,C=b*R-E*_+T*g+I*U-A*z+y*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/C;return t[0]=(o*R-l*_+c*g)*G,t[1]=(s*_-n*R-r*g)*G,t[2]=(p*y-m*A+v*I)*G,t[3]=(f*A-u*y-d*I)*G,t[4]=(l*U-a*R-c*z)*G,t[5]=(e*R-s*U+r*z)*G,t[6]=(m*T-x*y-v*E)*G,t[7]=(h*y-f*T+d*E)*G,t[8]=(a*_-o*U+c*M)*G,t[9]=(n*U-e*_-r*M)*G,t[10]=(x*A-p*T+v*b)*G,t[11]=(u*T-h*A-d*b)*G,t[12]=(o*z-a*g-l*M)*G,t[13]=(e*g-n*z+s*M)*G,t[14]=(p*E-x*I-m*b)*G,t[15]=(h*I-u*E+f*b)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,x=r*u,p=a*h,m=a*u,v=o*u,b=l*c,E=l*h,T=l*u,I=n.x,A=n.y,y=n.z;return s[0]=(1-(p+v))*I,s[1]=(d+T)*I,s[2]=(x-E)*I,s[3]=0,s[4]=(d-T)*A,s[5]=(1-(f+v))*A,s[6]=(m+b)*A,s[7]=0,s[8]=(x+E)*y,s[9]=(m-b)*y,s[10]=(1-(f+p))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Va.set(s[0],s[1],s[2]).length(),o=Va.set(s[4],s[5],s[6]).length(),l=Va.set(s[8],s[9],s[10]).length();r<0&&(a=-a),os.copy(this);let c=1/a,h=1/o,u=1/l;return os.elements[0]*=c,os.elements[1]*=c,os.elements[2]*=c,os.elements[4]*=h,os.elements[5]*=h,os.elements[6]*=h,os.elements[8]*=u,os.elements[9]*=u,os.elements[10]*=u,e.setFromRotationMatrix(os),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Yi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),x,p;if(l)x=r/(a-r),p=a*r/(a-r);else if(o===Yi)x=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===ro)x=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Yi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),x,p;if(l)x=1/(a-r),p=a/(a-r);else if(o===Yi)x=-2/(a-r),p=-(a+r)/(a-r);else if(o===ro)x=-1/(a-r),p=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Va=new Q,os=new oe,Cv=new Q(0,0,0),Pv=new Q(1,1,1),Dr=new Q,Fc=new Q,Li=new Q,D0=new oe,k0=new Xn,li=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return D0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(D0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return k0.setFromEuler(this),this.setFromQuaternion(k0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";bl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Iv=0,z0=new Q,Wa=new Xn,nr=new oe,Uc=new Q,rl=new Q,Lv=new Q,Dv=new Xn,N0=new Q(1,0,0),F0=new Q(0,1,0),U0=new Q(0,0,1),O0={type:"added"},kv={type:"removed"},qa={type:"childadded",child:null},Wf={type:"childremoved",child:null},Ke=class i extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=Xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Q,e=new li,n=new Xn,s=new Q(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new ce}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wa.setFromAxisAngle(t,e),this.quaternion.multiply(Wa),this}rotateOnWorldAxis(t,e){return Wa.setFromAxisAngle(t,e),this.quaternion.premultiply(Wa),this}rotateX(t){return this.rotateOnAxis(N0,t)}rotateY(t){return this.rotateOnAxis(F0,t)}rotateZ(t){return this.rotateOnAxis(U0,t)}translateOnAxis(t,e){return z0.copy(t).applyQuaternion(this.quaternion),this.position.add(z0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(N0,t)}translateY(t){return this.translateOnAxis(F0,t)}translateZ(t){return this.translateOnAxis(U0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Uc.copy(t):Uc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),rl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(rl,Uc,this.up):nr.lookAt(Uc,rl,this.up),this.quaternion.setFromRotationMatrix(nr),s&&(nr.extractRotation(s.matrixWorld),Wa.setFromRotationMatrix(nr),this.quaternion.premultiply(Wa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(O0),qa.child=t,this.dispatchEvent(qa),qa.child=null):Me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kv),Wf.child=t,this.dispatchEvent(Wf),Wf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),nr.multiply(t.parent.matrixWorld)),t.applyMatrix4(nr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(O0),qa.child=t,this.dispatchEvent(qa),qa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rl,t,Lv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rl,Dv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ke.DEFAULT_UP=new Q(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;zn=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},zv={type:"move"},lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let p of t.hand.values()){let m=e.getJointPose(p,n),v=this._getHandJoint(c,p);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,x=.005;c.inputState.pinching&&f>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new zn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Jm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kr={h:0,s:0,l:0},Oc={h:0,s:0,l:0};Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ki){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,He.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=He.workingColorSpace){return this.r=t,this.g=e,this.b=n,He.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=He.workingColorSpace){if(t=Ev(t,1),e=Ge(e,0,1),n=Ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=qf(a,r,t+1/3),this.g=qf(a,r,t),this.b=qf(a,r,t-1/3)}return He.colorSpaceToWorking(this,s),this}setStyle(t,e=ki){function n(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ki){let n=Jm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}copyLinearToSRGB(t){return this.r=no(t.r),this.g=no(t.g),this.b=no(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ki){return He.workingToColorSpace(oi.copy(this),t),Math.round(Ge(oi.r*255,0,255))*65536+Math.round(Ge(oi.g*255,0,255))*256+Math.round(Ge(oi.b*255,0,255))}getHexString(t=ki){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=He.workingColorSpace){He.workingToColorSpace(oi.copy(this),e);let n=oi.r,s=oi.g,r=oi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=He.workingColorSpace){return He.workingToColorSpace(oi.copy(this),e),t.r=oi.r,t.g=oi.g,t.b=oi.b,t}getStyle(t=ki){He.workingToColorSpace(oi.copy(this),t);let e=oi.r,n=oi.g,s=oi.b;return t!==ki?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(kr),this.setHSL(kr.h+t,kr.s+e,kr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kr),t.getHSL(Oc);let n=Of(kr.h,Oc.h,e),s=Of(kr.s,Oc.s,e),r=Of(kr.l,Oc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oi=new Ft;Ft.NAMES=Jm;Ml=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},ks=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ls=new Q,ir=new Q,Xf=new Q,sr=new Q,Xa=new Q,Ya=new Q,B0=new Q,Yf=new Q,$f=new Q,Zf=new Q,Kf=new Ve,Jf=new Ve,jf=new Ve,Ur=class i{constructor(t=new Q,e=new Q,n=new Q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ls.subVectors(t,e),s.cross(ls);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ls.subVectors(s,e),ir.subVectors(n,e),Xf.subVectors(t,e);let a=ls.dot(ls),o=ls.dot(ir),l=ls.dot(Xf),c=ir.dot(ir),h=ir.dot(Xf),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,x=(a*h-o*l)*f;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,sr)===null?!1:sr.x>=0&&sr.y>=0&&sr.x+sr.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,sr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,sr.x),l.addScaledVector(a,sr.y),l.addScaledVector(o,sr.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Kf.setScalar(0),Jf.setScalar(0),jf.setScalar(0),Kf.fromBufferAttribute(t,e),Jf.fromBufferAttribute(t,n),jf.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Kf,r.x),a.addScaledVector(Jf,r.y),a.addScaledVector(jf,r.z),a}static isFrontFacing(t,e,n,s){return ls.subVectors(n,e),ir.subVectors(t,e),ls.cross(ir).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ls.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),ls.cross(ir).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Xa.subVectors(s,n),Ya.subVectors(r,n),Yf.subVectors(t,n);let l=Xa.dot(Yf),c=Ya.dot(Yf);if(l<=0&&c<=0)return e.copy(n);$f.subVectors(t,s);let h=Xa.dot($f),u=Ya.dot($f);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Xa,a);Zf.subVectors(t,r);let d=Xa.dot(Zf),x=Ya.dot(Zf);if(x>=0&&d<=x)return e.copy(r);let p=d*c-l*x;if(p<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(Ya,o);let m=h*x-d*u;if(m<=0&&u-h>=0&&d-x>=0)return B0.subVectors(r,s),o=(u-h)/(u-h+(d-x)),e.copy(s).addScaledVector(B0,o);let v=1/(m+p+f);return a=p*v,o=f*v,e.copy(n).addScaledVector(Xa,a).addScaledVector(Ya,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},us=class{constructor(t=new Q(1/0,1/0,1/0),e=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=cs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,cs):cs.fromBufferAttribute(r,a),cs.applyMatrix4(t.matrixWorld),this.expandByPoint(cs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bc.copy(n.boundingBox)),Bc.applyMatrix4(t.matrixWorld),this.union(Bc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,cs),cs.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(al),Hc.subVectors(this.max,al),$a.subVectors(t.a,al),Za.subVectors(t.b,al),Ka.subVectors(t.c,al),zr.subVectors(Za,$a),Nr.subVectors(Ka,Za),la.subVectors($a,Ka);let e=[0,-zr.z,zr.y,0,-Nr.z,Nr.y,0,-la.z,la.y,zr.z,0,-zr.x,Nr.z,0,-Nr.x,la.z,0,-la.x,-zr.y,zr.x,0,-Nr.y,Nr.x,0,-la.y,la.x,0];return!Qf(e,$a,Za,Ka,Hc)||(e=[1,0,0,0,1,0,0,0,1],!Qf(e,$a,Za,Ka,Hc))?!1:(Gc.crossVectors(zr,Nr),e=[Gc.x,Gc.y,Gc.z],Qf(e,$a,Za,Ka,Hc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},rr=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],cs=new Q,Bc=new us,$a=new Q,Za=new Q,Ka=new Q,zr=new Q,Nr=new Q,la=new Q,al=new Q,Hc=new Q,Gc=new Q,ca=new Q;or=Nv();co=class{static toHalfFloat(t){return Fv(t)}static fromHalfFloat(t){return Uv(t)}},Pn=new Q,Vc=new ee,Ov=0,fn=class extends Ds{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ov++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bd,this.updateRanges=[],this.gpuType=Bi,this.version=0,this._normalizationScale=t!==void 0?Cu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vc.fromBufferAttribute(this,e),Vc.applyMatrix3(t),this.setXY(e,Vc.x,Vc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyMatrix3(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyMatrix4(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyNormalMatrix(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.transformDirection(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Km(t,this.array)}},ho=class extends fn{constructor(t,e,n){super(new Uint8Array(t),e,n)}},wl=class extends fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Sl=class extends fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}},re=class extends fn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Bv=new us,ol=new Q,td=new Q,fs=class{constructor(t=new Q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bv.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ol.subVectors(t,this.center);let e=ol.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ol,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(td.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ol.copy(t.center).add(td)),this.expandByPoint(ol.copy(t.center).sub(td))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Hv=0,Xi=new oe,ed=new Ke,Ja=new Q,Di=new us,ll=new us,Vn=new Q,Qe=class i extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hv++}),this.uuid=Xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wv(t)?Sl:wl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xi.makeRotationFromQuaternion(t),this.applyMatrix4(Xi),this}rotateX(t){return Xi.makeRotationX(t),this.applyMatrix4(Xi),this}rotateY(t){return Xi.makeRotationY(t),this.applyMatrix4(Xi),this}rotateZ(t){return Xi.makeRotationZ(t),this.applyMatrix4(Xi),this}translate(t,e,n){return Xi.makeTranslation(t,e,n),this.applyMatrix4(Xi),this}scale(t,e,n){return Xi.makeScale(t,e,n),this.applyMatrix4(Xi),this}lookAt(t){return ed.lookAt(t),ed.updateMatrix(),this.applyMatrix4(ed.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ja).negate(),this.translate(Ja.x,Ja.y,Ja.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Di.setFromBufferAttribute(r),this.morphTargetsRelative?(Vn.addVectors(this.boundingBox.min,Di.min),this.boundingBox.expandByPoint(Vn),Vn.addVectors(this.boundingBox.max,Di.max),this.boundingBox.expandByPoint(Vn)):(this.boundingBox.expandByPoint(Di.min),this.boundingBox.expandByPoint(Di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){let n=this.boundingSphere.center;if(Di.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ll.setFromBufferAttribute(o),this.morphTargetsRelative?(Vn.addVectors(Di.min,ll.min),Di.expandByPoint(Vn),Vn.addVectors(Di.max,ll.max),Di.expandByPoint(Vn)):(Di.expandByPoint(ll.min),Di.expandByPoint(ll.max))}Di.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Vn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Vn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Vn.fromBufferAttribute(o,c),l&&(Ja.fromBufferAttribute(t,c),Vn.add(Ja)),s=Math.max(s,n.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new fn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let z=0;z<n.count;z++)o[z]=new Q,l[z]=new Q;let h=new Q,u=new Q,f=new Q,d=new ee,x=new ee,p=new ee,m=new Q,v=new Q;function b(z,U,g){c[z]=c[U]=c[g]=1,h.fromBufferAttribute(n,z),u.fromBufferAttribute(n,U),f.fromBufferAttribute(n,g),d.fromBufferAttribute(r,z),x.fromBufferAttribute(r,U),p.fromBufferAttribute(r,g),u.sub(h),f.sub(h),x.sub(d),p.sub(d);let _=1/(x.x*p.y-p.x*x.y);isFinite(_)&&(m.copy(u).multiplyScalar(p.y).addScaledVector(f,-x.y).multiplyScalar(_),v.copy(f).multiplyScalar(x.x).addScaledVector(u,-p.x).multiplyScalar(_),o[z].add(m),o[U].add(m),o[g].add(m),l[z].add(v),l[U].add(v),l[g].add(v))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let z=0,U=E.length;z<U;++z){let g=E[z],_=g.start,R=g.count;for(let C=_,G=_+R;C<G;C+=3)b(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let T=new Q,I=new Q,A=new Q,y=new Q;function M(z){A.fromBufferAttribute(s,z),y.copy(A);let U=o[z];T.copy(U),T.sub(A.multiplyScalar(A.dot(U))).normalize(),I.crossVectors(y,U);let _=I.dot(l[z])<0?-1:1;a.setXYZW(z,T.x,T.y,T.z,_)}for(let z=0,U=n.count;z<U;++z)c[z]&&M(z);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new Q,r=new Q,a=new Q,o=new Q,l=new Q,c=new Q,h=new Q,u=new Q;if(t)for(let f=0,d=t.count;f<d;f+=3){let x=t.getX(f+0),p=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,p),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Vn.fromBufferAttribute(t,e),Vn.normalize(),t.setXYZ(e,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,x=0;for(let p=0,m=l.length;p<m;p++){o.isInterleavedBufferAttribute?d=l[p]*o.data.stride+o.offset:d=l[p]*h;for(let v=0;v<h;v++)f[x++]=c[d++]}return new fn(f,h,u)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bd,this.updateRanges=[],this.version=0,this.uuid=Xr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=H0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=H0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};gi=new Q,fa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Cu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)gi.fromBufferAttribute(this,e),gi.applyMatrix4(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gi.fromBufferAttribute(this,e),gi.applyNormalMatrix(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gi.fromBufferAttribute(this,e),gi.transformDirection(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){yl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new fn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){yl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zm(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Km(t,this.data.array)}},nd=new Q,Gv=new Q,Vv=new ce,hs=class{constructor(t=new Q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=nd.subVectors(n,e).cross(Gv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(nd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Vv.getNormalMatrix(t),s=this.coplanarPoint(nd).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Wv=0,zs=class extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wv++}),this.uuid=Xr(),this.name="",this.type="Material",this.blending=ms,this.side=qr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wd,this.blendDst=Fi,this.blendEquation=xa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Um,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hh,this.stencilZFail=hh,this.stencilZPass=hh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new hs().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ee().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ar=new Q,id=new Q,Wc=new Q,qc=new Q,uo=class{constructor(t=new Q,e=new Q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ar)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ar.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ar.copy(this.origin).addScaledVector(this.direction,e),ar.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){id.copy(t).add(e).multiplyScalar(.5),Wc.copy(e).sub(t).normalize(),qc.copy(this.origin).sub(id);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Wc),o=qc.dot(this.direction),l=-qc.dot(Wc),c=qc.lengthSq(),h=Math.abs(1-a*a),u,f,d,x;if(h>0)if(u=a*l-o,f=a*o-l,x=r*h,u>=0)if(f>=-x)if(f<=x){let p=1/h;u*=p,f*=p,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-x?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=x?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(id).addScaledVector(Wc,f),d}intersectSphere(t,e){if(t.radius<0)return null;ar.subVectors(t.center,this.origin);let n=ar.dot(this.direction),s=ar.dot(ar)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ar)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,x=e.x-a.x,p=e.y-a.y,m=e.z-a.z,v=n.x-a.x,b=n.y-a.y,E=n.z-a.z,T=Math.abs(l),I=Math.abs(c),A=Math.abs(h),y,M,z,U,g,_,R,C,G,X,D,S;if(T>=I&&T>=A?(z=l,_=u,G=x,S=v,l>=0?(y=c,M=h,U=f,g=d,R=p,C=m,X=b,D=E):(y=h,M=c,U=d,g=f,R=m,C=p,X=E,D=b)):I>=A?(z=c,_=f,G=p,S=b,c>=0?(y=h,M=l,U=d,g=u,R=m,C=x,X=E,D=v):(y=l,M=h,U=u,g=d,R=x,C=m,X=v,D=E)):(z=h,_=d,G=m,S=E,h>=0?(y=l,M=c,U=u,g=f,R=x,C=p,X=v,D=b):(y=c,M=l,U=f,g=u,R=p,C=x,X=b,D=v)),z===0)return null;let w=y/z,P=M/z,k=1/z,B=U-w*_,H=g-P*_,F=R-w*G,$=C-P*G,O=X-w*S,Y=D-P*S,q=O*$-Y*F,Z=B*Y-H*O,rt=F*H-$*B;if(s){if(q<0||Z<0||rt<0)return null}else if((q<0||Z<0||rt<0)&&(q>0||Z>0||rt>0))return null;let J=q+Z+rt;if(J===0)return null;let ot=k*(q*_+Z*G+rt*S);return(J>0?ot<0:ot>0)?null:this.at(ot/J,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yn=class extends zs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},G0=new oe,ha=new uo,Xc=new fs,V0=new Q,Yc=new Q,$c=new Q,Zc=new Q,sd=new Q,Kc=new Q,W0=new Q,Jc=new Q,Ie=class extends Ke{constructor(t=new Qe,e=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Kc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(sd.fromBufferAttribute(u,t),a?Kc.addScaledVector(sd,h):Kc.addScaledVector(sd.sub(e),h))}e.add(Kc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xc.copy(n.boundingSphere),Xc.applyMatrix4(r),ha.copy(t.ray).recast(t.near),!(Xc.containsPoint(ha.origin)===!1&&(ha.intersectSphere(Xc,V0)===null||ha.origin.distanceToSquared(V0)>(t.far-t.near)**2))&&(G0.copy(r).invert(),ha.copy(t.ray).applyMatrix4(G0),!(n.boundingBox!==null&&ha.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ha)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,p=f.length;x<p;x++){let m=f[x],v=a[m.materialIndex],b=Math.max(m.start,d.start),E=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let T=b,I=E;T<I;T+=3){let A=o.getX(T),y=o.getX(T+1),M=o.getX(T+2);s=jc(this,v,t,n,c,h,u,A,y,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),p=Math.min(o.count,d.start+d.count);for(let m=x,v=p;m<v;m+=3){let b=o.getX(m),E=o.getX(m+1),T=o.getX(m+2);s=jc(this,a,t,n,c,h,u,b,E,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,p=f.length;x<p;x++){let m=f[x],v=a[m.materialIndex],b=Math.max(m.start,d.start),E=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let T=b,I=E;T<I;T+=3){let A=T,y=T+1,M=T+2;s=jc(this,v,t,n,c,h,u,A,y,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),p=Math.min(l.count,d.start+d.count);for(let m=x,v=p;m<v;m+=3){let b=m,E=m+1,T=m+2;s=jc(this,a,t,n,c,h,u,b,E,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};cl=new Ve,q0=new Ve,X0=new Ve,Xv=new Ve,Y0=new oe,Qc=new Q,rd=new fs,$0=new oe,ad=new uo,El=class extends Ie{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=cd,this.bindMatrix=new oe,this.bindMatrixInverse=new oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new us),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qc),this.boundingBox.expandByPoint(Qc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fs),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qc),this.boundingSphere.expandByPoint(Qc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rd.copy(this.boundingSphere),rd.applyMatrix4(s),t.ray.intersectsSphere(rd)!==!1&&($0.copy(s).invert(),ad.copy(t.ray).applyMatrix4($0),!(this.boundingBox!==null&&ad.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ad)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ve,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===cd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===km?this.bindMatrixInverse.copy(this.bindMatrix).invert():se("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;q0.fromBufferAttribute(s.attributes.skinIndex,t),X0.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(cl.copy(e),e.set(0,0,0,0)):(cl.set(e.x,e.y,e.z,1),e.set(0,0,0)),cl.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=X0.getComponent(r);if(a!==0){let o=q0.getComponent(r);Y0.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Xv.copy(cl).applyMatrix4(Y0),a)}}return e.isVector4&&(e.w=cl.w),e.applyMatrix4(this.bindMatrixInverse)}},fo=class extends Ke{constructor(){super(),this.isBone=!0,this.type="Bone"}},Rn=class extends xi{constructor(t=null,e=1,n=1,s,r,a,o,l,c=qn,h=qn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Z0=new oe,Yv=new oe,po=class i{constructor(t=[],e=[]){this.uuid=Xr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){se("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new oe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new oe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Yv;Z0.multiplyMatrices(o,e[r]),Z0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Rn(e,t,t,yi,Bi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(se("Skeleton: No bone found with UUID:",r),a=new fo),this.bones.push(a),this.boneInverses.push(new oe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},$n=class extends fn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ja=new oe,K0=new oe,th=[],J0=new us,$v=new oe,hl=new Ie,ul=new fs,hr=class extends Ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $n(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$v)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new us),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ja),J0.copy(t.boundingBox).applyMatrix4(ja),this.boundingBox.union(J0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ja),ul.copy(t.boundingSphere).applyMatrix4(ja),this.boundingSphere.union(ul)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(hl.geometry=this.geometry,hl.material=this.material,hl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ul.copy(this.boundingSphere),ul.applyMatrix4(n),t.ray.intersectsSphere(ul)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ja),K0.multiplyMatrices(n,ja),hl.matrixWorld=K0,hl.raycast(t,th);for(let a=0,o=th.length;a<o;a++){let l=th[a];l.instanceId=r,l.object=this,e.push(l)}th.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new $n(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rn(new Float32Array(s*this.count),s,this.count,gs,Bi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ua=new fs,Zv=new ee(.5,.5),eh=new Q,Ns=class{constructor(t=new hs,e=new hs,n=new hs,s=new hs,r=new hs,a=new hs){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],x=r[8],p=r[9],m=r[10],v=r[11],b=r[12],E=r[13],T=r[14],I=r[15];if(s[0].setComponents(c-a,d-h,v-x,I-b).normalize(),s[1].setComponents(c+a,d+h,v+x,I+b).normalize(),s[2].setComponents(c+o,d+u,v+p,I+E).normalize(),s[3].setComponents(c-o,d-u,v-p,I-E).normalize(),n)s[4].setComponents(l,f,m,T).normalize(),s[5].setComponents(c-l,d-f,v-m,I-T).normalize();else if(s[4].setComponents(c-l,d-f,v-m,I-T).normalize(),e===Yi)s[5].setComponents(c+l,d+f,v+m,I+T).normalize();else if(e===ro)s[5].setComponents(l,f,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ua.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ua.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ua)}intersectsSprite(t){ua.center.set(0,0,0);let e=Zv.distanceTo(t.center);return ua.radius=.7071067811865476+e,ua.applyMatrix4(t.matrixWorld),this.intersectsSphere(ua)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(eh.x=s.normal.x>0?t.max.x:t.min.x,eh.y=s.normal.y>0?t.max.y:t.min.y,eh.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(eh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},j0=new oe,wh=class i{constructor(){this.coordinateSystem=Yi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];j0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ns),n[s].setFromProjectionMatrix(j0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ns),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},Tl=class extends zs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Sh=new Q,Eh=new Q,Q0=new oe,fl=new uo,nh=new fs,od=new Q,tm=new Q,Th=class extends Ke{constructor(t=new Qe,e=new Tl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Sh.fromBufferAttribute(e,s-1),Eh.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Sh.distanceTo(Eh);t.setAttribute("lineDistance",new re(n,1))}else se("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nh.copy(n.boundingSphere),nh.applyMatrix4(s),nh.radius+=r,t.ray.intersectsSphere(nh)===!1)return;Q0.copy(s).invert(),fl.copy(t.ray).applyMatrix4(Q0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let p=d,m=x-1;p<m;p+=c){let v=h.getX(p),b=h.getX(p+1),E=ih(this,t,fl,l,v,b,p);E&&e.push(E)}if(this.isLineLoop){let p=h.getX(x-1),m=h.getX(d),v=ih(this,t,fl,l,p,m,x-1);v&&e.push(v)}}else{let d=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let p=d,m=x-1;p<m;p+=c){let v=ih(this,t,fl,l,p,p+1,p);v&&e.push(v)}if(this.isLineLoop){let p=ih(this,t,fl,l,x-1,d,x-1);p&&e.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};em=new Q,nm=new Q,mo=class extends Th{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)em.fromBufferAttribute(e,s),nm.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+em.distanceTo(nm);t.setAttribute("lineDistance",new re(n,1))}else se("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Al=class extends xi{constructor(t=[],e=va,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},da=class extends xi{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ds=class extends xi{constructor(t,e,n=Oi,s,r,a,o=qn,l=qn,c,h=cr,u=1){if(h!==cr&&h!==mr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new oo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Rl=class extends ds{constructor(t,e=Oi,n=va,s,r,a=qn,o=qn,l,c=cr){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Cl=class extends xi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ur=class i extends Qe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function x(p,m,v,b,E,T,I,A,y,M,z){let U=T/y,g=I/M,_=T/2,R=I/2,C=A/2,G=y+1,X=M+1,D=0,S=0,w=new Q;for(let P=0;P<X;P++){let k=P*g-R;for(let B=0;B<G;B++){let H=B*U-_;w[p]=H*b,w[m]=k*E,w[v]=C,c.push(w.x,w.y,w.z),w[p]=0,w[m]=0,w[v]=A>0?1:-1,h.push(w.x,w.y,w.z),u.push(B/y),u.push(1-P/M),D+=1}}for(let P=0;P<M;P++)for(let k=0;k<y;k++){let B=f+k+G*P,H=f+k+G*(P+1),F=f+(k+1)+G*(P+1),$=f+(k+1)+G*P;l.push(B,H,$),l.push(H,F,$),S+=6}o.addGroup(d,S,z),d+=S,f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ei=class i extends Qe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],x=0,p=[],m=n/2,v=0;b(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(d,2));function b(){let T=new Q,I=new Q,A=0,y=(e-t)/n;for(let M=0;M<=r;M++){let z=[],U=M/r,g=U*(e-t)+t;for(let _=0;_<=s;_++){let R=_/s,C=R*l+o,G=Math.sin(C),X=Math.cos(C);I.x=g*G,I.y=-U*n+m,I.z=g*X,u.push(I.x,I.y,I.z),T.set(G,y,X).normalize(),f.push(T.x,T.y,T.z),d.push(R,1-U),z.push(x++)}p.push(z)}for(let M=0;M<s;M++)for(let z=0;z<r;z++){let U=p[z][M],g=p[z+1][M],_=p[z+1][M+1],R=p[z][M+1];(t>0||z!==0)&&(h.push(U,g,R),A+=3),(e>0||z!==r-1)&&(h.push(g,_,R),A+=3)}c.addGroup(v,A,0),v+=A}function E(T){let I=x,A=new ee,y=new Q,M=0,z=T===!0?t:e,U=T===!0?1:-1;for(let _=1;_<=s;_++)u.push(0,m*U,0),f.push(0,U,0),d.push(.5,.5),x++;let g=x;for(let _=0;_<=s;_++){let C=_/s*l+o,G=Math.cos(C),X=Math.sin(C);y.x=z*X,y.y=m*U,y.z=z*G,u.push(y.x,y.y,y.z),f.push(0,U,0),A.x=G*.5+.5,A.y=X*.5*U+.5,d.push(A.x,A.y),x++}for(let _=0;_<s;_++){let R=I+_,C=g+_;T===!0?h.push(C,C+1,R):h.push(C+1,C,R),M+=3}c.addGroup(v,M,T===!0?1:2),v+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pl=class i extends Ei{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ah=class i extends Qe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let E=new Q,T=new Q,I=new Q;for(let A=0;A<e.length;A+=3)d(e[A+0],E),d(e[A+1],T),d(e[A+2],I),l(E,T,I,b)}function l(b,E,T,I){let A=I+1,y=[];for(let M=0;M<=A;M++){y[M]=[];let z=b.clone().lerp(T,M/A),U=E.clone().lerp(T,M/A),g=A-M;for(let _=0;_<=g;_++)_===0&&M===A?y[M][_]=z:y[M][_]=z.clone().lerp(U,_/g)}for(let M=0;M<A;M++)for(let z=0;z<2*(A-M)-1;z++){let U=Math.floor(z/2);z%2===0?(f(y[M][U+1]),f(y[M+1][U]),f(y[M][U])):(f(y[M][U+1]),f(y[M+1][U+1]),f(y[M+1][U]))}}function c(b){let E=new Q;for(let T=0;T<r.length;T+=3)E.x=r[T+0],E.y=r[T+1],E.z=r[T+2],E.normalize().multiplyScalar(b),r[T+0]=E.x,r[T+1]=E.y,r[T+2]=E.z}function h(){let b=new Q;for(let E=0;E<r.length;E+=3){b.x=r[E+0],b.y=r[E+1],b.z=r[E+2];let T=m(b)/2/Math.PI+.5,I=v(b)/Math.PI+.5;a.push(T,1-I)}x(),u()}function u(){for(let b=0;b<a.length;b+=6){let E=a[b+0],T=a[b+2],I=a[b+4],A=Math.max(E,T,I),y=Math.min(E,T,I);A>.9&&y<.1&&(E<.2&&(a[b+0]+=1),T<.2&&(a[b+2]+=1),I<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,E){let T=b*3;E.x=t[T+0],E.y=t[T+1],E.z=t[T+2]}function x(){let b=new Q,E=new Q,T=new Q,I=new Q,A=new ee,y=new ee,M=new ee;for(let z=0,U=0;z<r.length;z+=9,U+=6){b.set(r[z+0],r[z+1],r[z+2]),E.set(r[z+3],r[z+4],r[z+5]),T.set(r[z+6],r[z+7],r[z+8]),A.set(a[U+0],a[U+1]),y.set(a[U+2],a[U+3]),M.set(a[U+4],a[U+5]),I.copy(b).add(E).add(T).divideScalar(3);let g=m(I);p(A,U+0,b,g),p(y,U+2,E,g),p(M,U+4,T,g)}}function p(b,E,T,I){I<0&&b.x===1&&(a[E]=b.x-1),T.x===0&&T.z===0&&(a[E]=I/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function v(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};gd=class{static triangulate(t,e,n=2){return Kv(t,e,n)}},kl=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];sm(t),rm(n,t);let a=t.length;e.forEach(sm);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,rm(n,e[l]);let o=gd.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};fr=class i extends Ah{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ma=class i extends Qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],x=[],p=[],m=[];for(let v=0;v<h;v++){let b=v*f-a;for(let E=0;E<c;E++){let T=E*u-r;x.push(T,-b,0),p.push(0,0,1),m.push(E/o),m.push(1-v/l)}}for(let v=0;v<l;v++)for(let b=0;b<o;b++){let E=b+c*v,T=b+c*(v+1),I=b+1+c*(v+1),A=b+1+c*v;d.push(E,T,A),d.push(T,I,A)}this.setIndex(d),this.setAttribute("position",new re(x,3)),this.setAttribute("normal",new re(p,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},xo=class i extends Qe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new Q,d=new Q,x=new Q;for(let p=0;p<=n;p++){let m=a+p/n*o;for(let v=0;v<=s;v++){let b=v/s*r;d.x=(t+e*Math.cos(m))*Math.cos(b),d.y=(t+e*Math.cos(m))*Math.sin(b),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(b),f.y=t*Math.sin(b),x.subVectors(d,f).normalize(),h.push(x.x,x.y,x.z),u.push(v/s),u.push(p/n)}}for(let p=1;p<=n;p++)for(let m=1;m<=s;m++){let v=(s+1)*p+m-1,b=(s+1)*(p-1)+m-1,E=(s+1)*(p-1)+m,T=(s+1)*p+m;l.push(v,b,T),l.push(b,E,T)}this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};ba={clone:_a,merge:ci},py=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,my=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,we=class extends zs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=py,this.fragmentShader=my,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_a(t.uniforms),this.uniformsGroups=dy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[n].value=new ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ce().fromArray(s.value);break;case"m4":this.uniforms[n].value=new oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Rh=class extends we{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},dr=class extends zs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fs=class extends zs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Vh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ch=class extends zs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ph=class extends zs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Hr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ih=class extends Hr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ud,endingEnd:ud}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fd:r=t,o=2*e-n;break;case dd:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fd:a=t,l=2*n-e;break;case dd:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(n-e)/(s-e),p=x*x,m=p*x,v=-f*m+2*f*p-f*x,b=(1+f)*m+(-1.5-2*f)*p+(-.5+f)*x+1,E=(-1-d)*m+(1.5+d)*p+.5*x,T=d*m-d*p;for(let I=0;I!==o;++I)r[I]=v*a[h+I]+b*a[c+I]+E*a[l+I]+T*a[u+I];return r}},Lh=class extends Hr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Dh=class extends Hr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},kh=class extends Hr{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(n-e)/(s-e),p=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*p+a[l+m]*x;return r}let f=o*2,d=t-1;for(let x=0;x!==o;++x){let p=a[c+x],m=a[l+x],v=d*f+x*2,b=u[v],E=u[v+1],T=t*f+x*2,I=h[T],A=h[T+1],y=xy(n,e,b,I,s);r[x]=ng(y,p,E,A,m)}return r}};zi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qa(e,this.TimeBufferType),this.values=Qa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Qa(t.times,Array),values:Qa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ah(t.settings)&&(n.settings={inTangents:Qa(t.settings.inTangents,Array),outTangents:Qa(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Dh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Lh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ih(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new kh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ml:e=this.InterpolantFactoryMethodDiscrete;break;case vh:e=this.InterpolantFactoryMethodLinear;break;case ch:e=this.InterpolantFactoryMethodSmooth;break;case hd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ml;case this.InterpolantFactoryMethodLinear:return vh;case this.InterpolantFactoryMethodSmooth:return ch;case this.InterpolantFactoryMethodBezier:return hd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ah(this.settings)&&(om(this.settings.inTangents,t),om(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ah(this.settings)&&(lm(this.settings.inTangents,t),lm(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Me("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Me("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Me("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Me("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Sv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Me("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ch,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let x=0;x!==n;++x){let p=e[u+x];if(p!==e[f+x]||p!==e[d+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ah(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};zi.prototype.ValueTypeName="";zi.prototype.TimeBufferType=Float32Array;zi.prototype.ValueBufferType=Float32Array;zi.prototype.DefaultInterpolation=vh;Gr=class extends zi{constructor(t,e,n){super(t,e,n)}};Gr.prototype.ValueTypeName="bool";Gr.prototype.ValueBufferType=Array;Gr.prototype.DefaultInterpolation=ml;Gr.prototype.InterpolantFactoryMethodLinear=void 0;Gr.prototype.InterpolantFactoryMethodSmooth=void 0;zh=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}};zh.prototype.ValueTypeName="color";Nh=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}};Nh.prototype.ValueTypeName="number";Fh=class extends Hr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Xn.slerpFlat(r,0,a,c-o,a,c,l);return r}},zl=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Fh(this.times,this.values,this.getValueSize(),t)}};zl.prototype.ValueTypeName="quaternion";zl.prototype.InterpolantFactoryMethodSmooth=void 0;Vr=class extends zi{constructor(t,e,n){super(t,e,n)}};Vr.prototype.ValueTypeName="string";Vr.prototype.ValueBufferType=Array;Vr.prototype.DefaultInterpolation=ml;Vr.prototype.InterpolantFactoryMethodLinear=void 0;Vr.prototype.InterpolantFactoryMethodSmooth=void 0;Uh=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}};Uh.prototype.ValueTypeName="vector";Oh=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],x=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ig=new Oh,Bh=class{constructor(t){this.manager=t!==void 0?t:ig,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Bh.DEFAULT_MATERIAL_NAME="__DEFAULT";Nl=class extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Fl=class extends Nl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ld=new oe,cm=new Q,hm=new Q,Hh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;cm.setFromMatrixPosition(t.matrixWorld),e.position.copy(cm),hm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ld.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ld,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ro||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ld)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},oh=new Q,lh=new Xn,Is=new Q,Ul=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oh,lh,Is),Is.x===1&&Is.y===1&&Is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oh,lh,Is.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(oh,lh,Is),Is.x===1&&Is.y===1&&Is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oh,lh,Is.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fr=new Q,um=new ee,fm=new ee,Wn=class extends Ul{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Uf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yh*2*Math.atan(Math.tan(Uf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fr.x,Fr.y).multiplyScalar(-t/Fr.z),Fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fr.x,Fr.y).multiplyScalar(-t/Fr.z)}getViewSize(t,e){return this.getViewBounds(t,um,fm),e.subVectors(fm,um)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Uf*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ps=class extends Ul{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xd=class extends Hh{constructor(){super(new ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ol=class extends Nl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new xd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Zn=class extends Qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},to=-90,eo=1,vo=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wn(to,eo,t,e);s.layers=this.layers,this.add(s);let r=new Wn(to,eo,t,e);r.layers=this.layers,this.add(r);let a=new Wn(to,eo,t,e);a.layers=this.layers,this.add(a);let o=new Wn(to,eo,t,e);o.layers=this.layers,this.add(o);let l=new Wn(to,eo,t,e);l.layers=this.layers,this.add(l);let c=new Wn(to,eo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let p=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=p,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Gh=class extends Wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Bl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=vy.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};Gd="\\[\\]\\.:\\/",yy=new RegExp("["+Gd+"]","g"),Vd="[^"+Gd+"]",_y="[^"+Gd.replace("\\.","")+"]",by=/((?:WC+[\/:])*)/.source.replace("WC",Vd),My=/(WCOD+)?/.source.replace("WCOD",_y),wy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vd),Sy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vd),Ey=new RegExp("^"+by+My+wy+Sy+"$"),Ty=["material","materials","bones","map"],vd=class{constructor(t,e,n){let s=n||un.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},un=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yy,"")}static parseTrackName(t){let e=Ey.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ty.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Me("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Me("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Me("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Me("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Me("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Me("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};un.Composite=vd;un.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};un.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};un.prototype.GetterByBindingType=[un.prototype._getValue_direct,un.prototype._getValue_array,un.prototype._getValue_arrayElement,un.prototype._getValue_toArray];un.prototype.SetterByBindingTypeAndVersioning=[[un.prototype._setValue_direct,un.prototype._setValue_direct_setNeedsUpdate,un.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[un.prototype._setValue_array,un.prototype._setValue_array_setNeedsUpdate,un.prototype._setValue_array_setMatrixWorldNeedsUpdate],[un.prototype._setValue_arrayElement,un.prototype._setValue_arrayElement_setNeedsUpdate,un.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[un.prototype._setValue_fromArray,un.prototype._setValue_fromArray_setNeedsUpdate,un.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];gS=new Float32Array(1),ga=class extends Mh{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},yd=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function Eg(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Iy(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<u.length;d++){let x=u[f],p=u[d];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,u[f]=p)}u.length=f+1;for(let d=0,x=u.length;d<x;d++){let p=u[d];i.bufferSubData(c,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}function fb(i,t,e,n,s,r){let a=new Ft(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function d(b){let E=b.isScene===!0?b.background:null;if(E&&E.isTexture){let T=b.backgroundBlurriness>0;E=t.get(E,T)}return E}function x(b){let E=!1,T=d(b);T===null?m(a,o):T&&T.isColor&&(m(T,1),E=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?e.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(b,E){let T=d(E);T&&T.isCubeTexture?(c===void 0&&(c=new Ie(new ur(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:_a(Gs.backgroundCube.uniforms),vertexShader:Gs.backgroundCube.vertexShader,fragmentShader:Gs.backgroundCube.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,A,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=T,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ub.makeRotationFromEuler(E.backgroundRotation)).transpose(),T.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Tg),c.material.toneMapped=He.getTransfer(T.colorSpace)!==Je,(h!==T||u!==T.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=T,u=T.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Ie(new ma(2,2),new we({name:"BackgroundMaterial",uniforms:_a(Gs.background.uniforms),vertexShader:Gs.background.vertexShader,fragmentShader:Gs.background.fragmentShader,side:qr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=He.getTransfer(T.colorSpace)!==Je,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||u!==T.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=T,u=T.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,E){b.getRGB(Pu,Hd(i)),e.buffers.color.setClear(Pu.r,Pu.g,Pu.b,E,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,E=1){a.set(b),o=E,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:x,addToRenderList:p,dispose:v}}function db(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(g,_,R,C,G){let X=!1,D=u(g,C,R,_);r!==D&&(r=D,c(r.object)),X=d(g,C,R,G),X&&x(g,C,R,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,T(g,_,R,C),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(g){return i.bindVertexArray(g)}function h(g){return i.deleteVertexArray(g)}function u(g,_,R,C){let G=C.wireframe===!0,X=n[_.id];X===void 0&&(X={},n[_.id]=X);let D=g.isInstancedMesh===!0?g.id:0,S=X[D];S===void 0&&(S={},X[D]=S);let w=S[R.id];w===void 0&&(w={},S[R.id]=w);let P=w[G];return P===void 0&&(P=f(l()),w[G]=P),P}function f(g){let _=[],R=[],C=[];for(let G=0;G<e;G++)_[G]=0,R[G]=0,C[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:R,attributeDivisors:C,object:g,attributes:{},index:null}}function d(g,_,R,C){let G=r.attributes,X=_.attributes,D=0,S=R.getAttributes();for(let w in S)if(S[w].location>=0){let k=G[w],B=X[w];if(B===void 0&&(w==="instanceMatrix"&&g.instanceMatrix&&(B=g.instanceMatrix),w==="instanceColor"&&g.instanceColor&&(B=g.instanceColor)),k===void 0||k.attribute!==B||B&&k.data!==B.data)return!0;D++}return r.attributesNum!==D||r.index!==C}function x(g,_,R,C){let G={},X=_.attributes,D=0,S=R.getAttributes();for(let w in S)if(S[w].location>=0){let k=X[w];k===void 0&&(w==="instanceMatrix"&&g.instanceMatrix&&(k=g.instanceMatrix),w==="instanceColor"&&g.instanceColor&&(k=g.instanceColor));let B={};B.attribute=k,k&&k.data&&(B.data=k.data),G[w]=B,D++}r.attributes=G,r.attributesNum=D,r.index=C}function p(){let g=r.newAttributes;for(let _=0,R=g.length;_<R;_++)g[_]=0}function m(g){v(g,0)}function v(g,_){let R=r.newAttributes,C=r.enabledAttributes,G=r.attributeDivisors;R[g]=1,C[g]===0&&(i.enableVertexAttribArray(g),C[g]=1),G[g]!==_&&(i.vertexAttribDivisor(g,_),G[g]=_)}function b(){let g=r.newAttributes,_=r.enabledAttributes;for(let R=0,C=_.length;R<C;R++)_[R]!==g[R]&&(i.disableVertexAttribArray(R),_[R]=0)}function E(g,_,R,C,G,X,D){D===!0?i.vertexAttribIPointer(g,_,R,G,X):i.vertexAttribPointer(g,_,R,C,G,X)}function T(g,_,R,C){p();let G=C.attributes,X=R.getAttributes(),D=_.defaultAttributeValues;for(let S in X){let w=X[S];if(w.location>=0){let P=G[S];if(P===void 0&&(S==="instanceMatrix"&&g.instanceMatrix&&(P=g.instanceMatrix),S==="instanceColor"&&g.instanceColor&&(P=g.instanceColor)),P!==void 0){let k=P.normalized,B=P.itemSize,H=t.get(P);if(H===void 0)continue;let F=H.buffer,$=H.type,O=H.bytesPerElement,Y=$===i.INT||$===i.UNSIGNED_INT||P.gpuType===Yh;if(P.isInterleavedBufferAttribute){let q=P.data,Z=q.isInterleavedBuffer===!0?q.stride:q.itemSize,rt=P.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let J=0;J<w.locationSize;J++)v(w.location+J,q.meshPerAttribute);g.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let J=0;J<w.locationSize;J++)m(w.location+J);i.bindBuffer(i.ARRAY_BUFFER,F);for(let J=0;J<w.locationSize;J++)E(w.location+J,B/w.locationSize,$,k,Z*O,(rt+B/w.locationSize*J)*O,Y)}else{if(P.isInstancedBufferAttribute){for(let q=0;q<w.locationSize;q++)v(w.location+q,P.meshPerAttribute);g.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let q=0;q<w.locationSize;q++)m(w.location+q);i.bindBuffer(i.ARRAY_BUFFER,F);for(let q=0;q<w.locationSize;q++)E(w.location+q,B/w.locationSize,$,k,B*O,B/w.locationSize*q*O,Y)}}else if(D!==void 0){let k=D[S];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(w.location,k);break;case 3:i.vertexAttrib3fv(w.location,k);break;case 4:i.vertexAttrib4fv(w.location,k);break;default:i.vertexAttrib1fv(w.location,k)}}}}b()}function I(){z();for(let g in n){let _=n[g];for(let R in _){let C=_[R];for(let G in C){let X=C[G];for(let D in X)h(X[D].object),delete X[D];delete C[G]}}delete n[g]}}function A(g){if(n[g.id]===void 0)return;let _=n[g.id];for(let R in _){let C=_[R];for(let G in C){let X=C[G];for(let D in X)h(X[D].object),delete X[D];delete C[G]}}delete n[g.id]}function y(g){for(let _ in n){let R=n[_];for(let C in R){let G=R[C];if(G[g.id]===void 0)continue;let X=G[g.id];for(let D in X)h(X[D].object),delete X[D];delete G[g.id]}}}function M(g){for(let _ in n){let R=n[_],C=g.isInstancedMesh===!0?g.id:0,G=R[C];if(G!==void 0){for(let X in G){let D=G[X];for(let S in D)h(D[S].object),delete D[S];delete G[X]}delete R[C],Object.keys(R).length===0&&delete n[_]}}}function z(){U(),a=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:U,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:p,enableAttribute:m,disableUnusedAttributes:b}}function pb(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function mb(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==yi&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let M=y===dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Qn&&y!==Bi&&!M&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(se("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:x,maxTextureSize:p,maxCubemapSize:m,maxAttributes:v,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:T,maxSamples:I,samples:A}}function gb(i){let t=this,e=null,n=0,s=!1,r=!1,a=new hs,o=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let x=u.clippingPlanes,p=u.clipIntersection,m=u.clipShadows,v=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,E=b*4,T=v.clippingState||null;l.value=T,T=h(x,f,E,d);for(let I=0;I!==E;++I)T[I]=e[I];v.clippingState=T,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,x){let p=u!==null?u.length:0,m=null;if(p!==0){if(m=l.value,x!==!0||m===null){let v=d+p*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<v)&&(m=new Float32Array(v));for(let E=0,T=d;E!==p;++E,T+=4)a.copy(u[E]).applyMatrix4(b,o),a.normal.toArray(m,T),m[T+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,m}}function rg(i,t,e){return new Ql(i,{minFilter:Ui,generateMipmaps:t,type:dn,colorSpace:gl,depthBuffer:e})}function ec(i,t,e){return new we({name:i,uniforms:t,vertexShader:De.cube_vert,fragmentShader:e,side:vi,blending:pr,depthTest:!1,depthWrite:!1})}function Mb(){return ec("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ag}u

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
	`)}function wb(){return ec("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rg}},`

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
	`)}function Sb(){return ec("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vb}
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
	`)}function ag(){return ec("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function og(){return ec("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Eb(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Wh||d===qh)if(t.has(f)){let x=t.get(f).texture;return o(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let p=new Ql(x.height);return p.fromEquirectangularTexture(i,f),t.set(f,p),f.addEventListener("dispose",c),o(p.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,x=d===Wh||d===qh,p=d===va||d===_o;if(x||p){let m=e.get(f),v=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==v)return n===null&&(n=new Lu(i)),m=x?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let b=f.image;return x&&b&&b.height>0||p&&b&&l(b)?(n===null&&(n=new Lu(i)),m=x?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===Wh?f.mapping=va:d===qh&&(f.mapping=_o),f}function l(f){let d=0,x=6;for(let p=0;p<x;p++)f[p]!==void 0&&d++;return d===x}function c(f){let d=f.target;d.removeEventListener("dispose",c);let x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Tb(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&pl("WebGLRenderer: "+n+" extension not supported."),s}}}function Ab(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let p=r.get(x);p&&(t.remove(p),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,p){return s[p.id]!==void 0||(p.addEventListener("dispose",o),s[p.id]=new WeakRef(p),a.register(p,p.id,p),e.memory.geometries++),p}function h(x){let p=x.attributes;for(let m in p)t.update(p[m],i.ARRAY_BUFFER)}function u(x){let p=x.index,m=x.attributes.position,v=0;if(m===void 0)return;let b=p!==null?p.array.length:m.array.length/3-1,E=m.count>=65535?Sl:wl,T=new E(Math.ceil(b/3)*6,1),I=T.array;if(p!==null){let y=p.array;v=p.version;for(let M=0,z=0;M<b;M+=3){let U=y[M+0],g=y[M+1],_=y[M+2];I[z++]=U,I[z++]=g,I[z++]=g,I[z++]=_,I[z++]=_,I[z++]=U}}else{v=m.version;for(let y=0,M=0;y<b;y+=3){let z=y+0,U=y+1,g=y+2;I[M++]=z,I[M++]=U,I[M++]=U,I[M++]=g,I[M++]=g,I[M++]=z}}T.version=v;let A=r.get(x);A&&t.remove(A),r.set(x,T)}function f(x){let p=r.get(x);if(p){let m=x.index;m!==null&&p.version<m.version&&u(x)}else u(x);return r.get(x)}function d(){for(let x in s){let p=s[x].deref();p!==void 0&&l(p)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Rb(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let p=0;for(let m=0;m<d;m++)p+=f[m];e.update(p,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Cb(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Me("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Pb(i,t,e){let n=new WeakMap,s=new Ve;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let z=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",z)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],E=0;d===!0&&(E=1),x===!0&&(E=2),p===!0&&(E=3);let T=o.attributes.position.count*E,I=1;T>t.maxTextureSize&&(I=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let A=new Float32Array(T*I*4*u),y=new _l(A,T,I,u);y.type=Bi,y.needsUpdate=!0;let M=E*4;for(let U=0;U<u;U++){let g=m[U],_=v[U],R=b[U],C=T*I*4*U;for(let G=0;G<g.count;G++){let X=G*M;d===!0&&(s.fromBufferAttribute(g,G),A[C+X+0]=s.x,A[C+X+1]=s.y,A[C+X+2]=s.z,A[C+X+3]=0),x===!0&&(s.fromBufferAttribute(_,G),A[C+X+4]=s.x,A[C+X+5]=s.y,A[C+X+6]=s.z,A[C+X+7]=0),p===!0&&(s.fromBufferAttribute(R,G),A[C+X+8]=s.x,A[C+X+9]=s.y,A[C+X+10]=s.z,A[C+X+11]=R.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new ee(T,I)},n.set(o,f),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let p=0;p<c.length;p++)d+=c[p];let x=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ib(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function Db(i,t,e,n,s,r){let a=new an(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Qe;h.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new re([0,2,0,0,2,0],2));let u=new Rh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ie(h,u),d=new ps(-1,1,1,-1,0,1),x=null,p=null,m=!1,v,b=null,E=[],T=!1;this.setSize=function(I,A){a.setSize(I,A),o!==null&&o.setSize(I,A),l!==null&&l.setSize(I,A);for(let y=0;y<E.length;y++){let M=E[y];M.setSize&&M.setSize(I,A)}},this.setEffects=function(I){E=I,T=E.length>0&&E[0].isRenderPass===!0;let A=a.width,y=a.height;E.length>0&&o===null&&(o=new an(A,y,{type:dn,depthBuffer:!1,stencilBuffer:!1}),l=new an(A,y,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&E.some(z=>z.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new ds(A,y),r===!0&&(c.format=mr,c.type=ya)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let z=0;z<E.length;z++){let U=E[z];U.setSize&&U.setSize(A,y),M&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(I,A){if(m||I.toneMapping===Us&&E.length===0)return!1;if(b=A,A!==null){let y=A.width,M=A.height;(a.width!==y||a.height!==M)&&this.setSize(y,M)}return T===!1&&I.setRenderTarget(a),v=I.toneMapping,I.toneMapping=Us,!0},this.hasRenderPass=function(){return T},this.end=function(I,A){I.toneMapping=v,m=!0;let y=a,M=o;for(let z=0;z<E.length;z++){let U=E[z];U.enabled!==!1&&(U.render(I,M,y,A),U.needsSwap!==!1&&(y=M,M=M===o?l:o))}if(x!==I.outputColorSpace||p!==I.toneMapping){x=I.outputColorSpace,p=I.toneMapping,u.defines={},He.getTransfer(x)===Je&&(u.defines.SRGB_TRANSFER="");let z=Lb[p];z&&(u.defines[z]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,I.setRenderTarget(b),I.render(f,d),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}function wo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=lg[s];if(r===void 0&&(r=new Float32Array(s),lg[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Fn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Un(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Du(i,t){let e=cg[t];e===void 0&&(e=new Int32Array(t),cg[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function kb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function zb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fn(e,t))return;i.uniform2fv(this.addr,t),Un(e,t)}}function Nb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fn(e,t))return;i.uniform3fv(this.addr,t),Un(e,t)}}function Fb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fn(e,t))return;i.uniform4fv(this.addr,t),Un(e,t)}}function Ub(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Un(e,t)}else{if(Fn(e,n))return;fg.set(n),i.uniformMatrix2fv(this.addr,!1,fg),Un(e,n)}}function Ob(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Un(e,t)}else{if(Fn(e,n))return;ug.set(n),i.uniformMatrix3fv(this.addr,!1,ug),Un(e,n)}}function Bb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Un(e,t)}else{if(Fn(e,n))return;hg.set(n),i.uniformMatrix4fv(this.addr,!1,hg),Un(e,n)}}function Hb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Gb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fn(e,t))return;i.uniform2iv(this.addr,t),Un(e,t)}}function Vb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fn(e,t))return;i.uniform3iv(this.addr,t),Un(e,t)}}function Wb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fn(e,t))return;i.uniform4iv(this.addr,t),Un(e,t)}}function qb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Xb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fn(e,t))return;i.uniform2uiv(this.addr,t),Un(e,t)}}function Yb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fn(e,t))return;i.uniform3uiv(this.addr,t),Un(e,t)}}function $b(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fn(e,t))return;i.uniform4uiv(this.addr,t),Un(e,t)}}function ku(i){return i.version===0&&(i.compareFunction=Od,i.needsUpdate=!0),i}function Zb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ku(Pg):r=Cg,e.setTexture2D(t||r,s)}function Kb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Dg,s)}function Jb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ku(Ig):r=kg,e.setTextureCube(t||r,s)}function jb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Lg,s)}function Qb(i){switch(i){case 5126:return kb;case 35664:return zb;case 35665:return Nb;case 35666:return Fb;case 35674:return Ub;case 35675:return Ob;case 35676:return Bb;case 5124:case 35670:return Hb;case 35667:case 35671:return Gb;case 35668:case 35672:return Vb;case 35669:case 35673:return Wb;case 5125:return qb;case 36294:return Xb;case 36295:return Yb;case 36296:return $b;case 35678:case 36198:case 36298:case 36306:case 35682:return Zb;case 35679:case 36299:case 36307:return Kb;case 35680:case 36300:case 36308:case 36293:return Jb;case 36289:case 36303:case 36311:case 36292:return jb}}function tM(i,t){i.uniform1fv(this.addr,t)}function eM(i,t){let e=wo(t,this.size,2);i.uniform2fv(this.addr,e)}function nM(i,t){let e=wo(t,this.size,3);i.uniform3fv(this.addr,e)}function iM(i,t){let e=wo(t,this.size,4);i.uniform4fv(this.addr,e)}function sM(i,t){let e=wo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rM(i,t){let e=wo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function aM(i,t){let e=wo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function oM(i,t){i.uniform1iv(this.addr,t)}function lM(i,t){i.uniform2iv(this.addr,t)}function cM(i,t){i.uniform3iv(this.addr,t)}function hM(i,t){i.uniform4iv(this.addr,t)}function uM(i,t){i.uniform1uiv(this.addr,t)}function fM(i,t){i.uniform2uiv(this.addr,t)}function dM(i,t){i.uniform3uiv(this.addr,t)}function pM(i,t){i.uniform4uiv(this.addr,t)}function mM(i,t,e){let n=this.cache,s=t.length,r=Du(e,s);Fn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ku(Pg):a=Cg;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function gM(i,t,e){let n=this.cache,s=t.length,r=Du(e,s);Fn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Dg,r[a])}function xM(i,t,e){let n=this.cache,s=t.length,r=Du(e,s);Fn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ku(Ig):a=kg;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function vM(i,t,e){let n=this.cache,s=t.length,r=Du(e,s);Fn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Lg,r[a])}function yM(i){switch(i){case 5126:return tM;case 35664:return eM;case 35665:return nM;case 35666:return iM;case 35674:return sM;case 35675:return rM;case 35676:return aM;case 5124:case 35670:return oM;case 35667:case 35671:return lM;case 35668:case 35672:return cM;case 35669:case 35673:return hM;case 5125:return uM;case 36294:return fM;case 36295:return dM;case 36296:return pM;case 35678:case 36198:case 36298:case 36306:case 35682:return mM;case 35679:case 36299:case 36307:return gM;case 35680:case 36300:case 36308:case 36293:return xM;case 36289:case 36303:case 36311:case 36292:return vM}}function dg(i,t){i.seq.push(t),i.map[t.id]=t}function _M(i,t,e){let n=i.name,s=n.length;for(Xd.lastIndex=0;;){let r=Xd.exec(n),a=Xd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){dg(e,c===void 0?new $d(o,i,t):new Zd(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Kd(o),dg(e,u)),e=u}}}function pg(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function wM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function SM(i){He._getMatrix(mg,He.workingColorSpace,i);let t=`mat3( ${mg.elements.map(e=>e.toFixed(4))} )`;switch(He.getTransfer(i)){case xl:return[t,"LinearTransferOETF"];case Je:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gg(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+wM(i.getShaderSource(t),o)}else return r}function EM(i,t){let e=SM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function AM(i,t){let e=TM[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function RM(){He.getLuminanceCoefficients(Iu);let i=Iu.x.toFixed(4),t=Iu.y.toFixed(4),e=Iu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function CM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jl).join(`
`)}function PM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function IM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function jl(i){return i!==""}function xg(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vg(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Jd(i){return i.replace(LM,DM)}function DM(i,t){let e=De[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jd(e)}function yg(i){return i.replace(kM,zM)}function zM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _g(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function FM(i){return NM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function OM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":UM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function HM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":BM[i.combine]||"ENVMAP_BLENDING_NONE"}function GM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=FM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=OM(e),u=HM(e),f=CM(e),d=PM(r),x=s.createProgram(),p,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(jl).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(jl).join(`
`),m.length>0&&(m+=`
`)):(p=[_g(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jl).join(`
`),m=[_g(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Us?"#define TONE_MAPPING":"",e.toneMapping!==Us?De.tonemapping_pars_fragment:"",e.toneMapping!==Us?AM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,EM("linearToOutputTexel",e.outputColorSpace),RM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jl).join(`
`)),a=Jd(a),a=xg(a,e),a=vg(a,e),o=Jd(o),o=xg(o,e),o=vg(o,e),a=yg(a),o=yg(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=v+p+a,E=v+m+o,T=pg(s,s.VERTEX_SHADER,b),I=pg(s,s.FRAGMENT_SHADER,E);s.attachShader(x,T),s.attachShader(x,I),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(U){if(i.debug.checkShaderErrors){let g=s.getProgramInfoLog(x)||"",_=s.getShaderInfoLog(T)||"",R=s.getShaderInfoLog(I)||"",C=g.trim(),G=_.trim(),X=R.trim(),D=!0,S=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,I);else{let w=gg(s,T,"vertex"),P=gg(s,I,"fragment");Me("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+C+`
`+w+`
`+P)}else C!==""?se("WebGLProgram: Program Info Log:",C):(G===""||X==="")&&(S=!1);S&&(U.diagnostics={runnable:D,programLog:C,vertexShader:{log:G,prefix:p},fragmentShader:{log:X,prefix:m}})}s.deleteShader(T),s.deleteShader(I),y=new Mo(s,x),M=IM(s,x)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(x,bM)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=MM++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=I,this}function WM(i){return i===Os||i===Xl||i===Yl}function qM(i,t,e,n,s,r){let a=new bl,o=new jd,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function x(y,M,z,U,g,_){let R=U.fog,C=g.geometry,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?U.environment:null,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,D=t.get(y.envMap||G,X),S=f[y.type],w=n.precision;y.precision!==null&&(w=n.getMaxPrecision(y.precision),w!==y.precision&&se("WebGLProgram.getParameters:",y.precision,"not supported, using",w,"instead."));let P=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,k=P!==void 0?P.length:0,B=0;C.morphAttributes.position!==void 0&&(B=1),C.morphAttributes.normal!==void 0&&(B=2),C.morphAttributes.color!==void 0&&(B=3);let H,F,$,O;if(S){let Bt=Gs[S];H=Bt.vertexShader,F=Bt.fragmentShader}else{H=y.vertexShader,F=y.fragmentShader;let Bt=o.getVertexShaderStage(y),me=o.getFragmentShaderStage(y);o.update(y,Bt,me),$=Bt.id,O=me.id}let Y=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),Z=g.isInstancedMesh===!0,rt=g.isBatchedMesh===!0,J=!!y.map,ot=!!y.matcap,xt=!!D,st=xt&&D.isPMREMTexture===!0,bt=!!y.aoMap,mt=!!y.lightMap,Et=!!y.bumpMap&&y.wireframe===!1,pt=!!y.normalMap,zt=!!y.displacementMap,kt=!!y.emissiveMap,Qt=!!y.metalnessMap,Pe=!!y.roughnessMap,Se=y.anisotropy>0,tt=y.clearcoat>0,Ae=y.diffuseRoughness>0,he=y.dispersion>0,le=y.retroreflectivity>0,Ct=y.iridescence>0,Pt=y.sheen>0,Mt=y.transmission>0,Tt=Se&&!!y.anisotropyMap,V=tt&&!!y.clearcoatMap,L=tt&&!!y.clearcoatNormalMap,et=tt&&!!y.clearcoatRoughnessMap,vt=Ae&&!!y.diffuseRoughnessMap,ct=Ct&&!!y.iridescenceMap,ut=Ct&&!!y.iridescenceThicknessMap,St=Pt&&!!y.sheenColorMap,ht=Pt&&!!y.sheenRoughnessMap,dt=!!y.specularMap,It=!!y.specularColorMap,K=!!y.specularIntensityMap,gt=Mt&&!!y.transmissionMap,ft=Mt&&!!y.thicknessMap,Nt=!!y.gradientMap,Lt=!!y.alphaMap,Ot=y.alphaTest>0,Zt=!!y.alphaHash,de=!!y.extensions,Dt=Us;y.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Dt=i.toneMapping);let Jt=st?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,pe={shaderID:S,shaderType:y.type,shaderName:y.name,vertexShader:H,fragmentShader:F,defines:y.defines,customVertexShaderID:$,customFragmentShaderID:O,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:w,batching:rt,batchingColor:rt&&g._colorsTexture!==null,instancing:Z,instancingColor:Z&&g.instanceColor!==null,instancingMorph:Z&&g.morphTexture!==null,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:He.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:J,matcap:ot,envMap:xt,envMapMode:xt&&D.mapping,envMapPMREM:st,envMapMaxLod:st?Jt.length-1:null,envMapSize:st?Jt[0].width:null,aoMap:bt,lightMap:mt,bumpMap:Et,normalMap:pt,displacementMap:zt,emissiveMap:kt,normalMapObjectSpace:pt&&y.normalMapType===Fm,normalMapTangentSpace:pt&&y.normalMapType===$l,packedNormalMap:pt&&y.normalMapType===$l&&WM(y.normalMap.format),metalnessMap:Qt,roughnessMap:Pe,anisotropy:Se,anisotropyMap:Tt,clearcoat:tt,clearcoatMap:V,clearcoatNormalMap:L,clearcoatRoughnessMap:et,diffuseRoughness:Ae,diffuseRoughnessMap:vt,dispersion:he,retroreflection:le,iridescence:Ct,iridescenceMap:ct,iridescenceThicknessMap:ut,sheen:Pt,sheenColorMap:St,sheenRoughnessMap:ht,specularMap:dt,specularColorMap:It,specularIntensityMap:K,transmission:Mt,transmissionMap:gt,thicknessMap:ft,gradientMap:Nt,opaque:y.transparent===!1&&y.blending===ms&&y.alphaToCoverage===!1,alphaMap:Lt,alphaTest:Ot,alphaHash:Zt,combine:y.combine,mapUv:J&&d(y.map.channel),aoMapUv:bt&&d(y.aoMap.channel),lightMapUv:mt&&d(y.lightMap.channel),bumpMapUv:Et&&d(y.bumpMap.channel),normalMapUv:pt&&d(y.normalMap.channel),displacementMapUv:zt&&d(y.displacementMap.channel),emissiveMapUv:kt&&d(y.emissiveMap.channel),metalnessMapUv:Qt&&d(y.metalnessMap.channel),roughnessMapUv:Pe&&d(y.roughnessMap.channel),anisotropyMapUv:Tt&&d(y.anisotropyMap.channel),clearcoatMapUv:V&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:L&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:St&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:ht&&d(y.sheenRoughnessMap.channel),specularMapUv:dt&&d(y.specularMap.channel),specularColorMapUv:It&&d(y.specularColorMap.channel),specularIntensityMapUv:K&&d(y.specularIntensityMap.channel),transmissionMapUv:gt&&d(y.transmissionMap.channel),thicknessMapUv:ft&&d(y.thicknessMap.channel),alphaMapUv:Lt&&d(y.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(pt||Se),vertexNormals:!!C.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:g.isPoints===!0&&!!C.attributes.uv&&(J||Lt),fog:!!R,useFog:y.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||C.attributes.normal===void 0&&pt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:q,skinning:g.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:B,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:_.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:Dt,decodeVideoTexture:J&&y.map.isVideoTexture===!0&&He.getTransfer(y.map.colorSpace)===Je,decodeVideoTextureEmissive:kt&&y.emissiveMap.isVideoTexture===!0&&He.getTransfer(y.emissiveMap.colorSpace)===Je,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===tn,flipSided:y.side===vi,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:de&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&y.extensions.multiDraw===!0||rt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return pe.vertexUv1s=l.has(1),pe.vertexUv2s=l.has(2),pe.vertexUv3s=l.has(3),l.clear(),pe}function p(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let z in y.defines)M.push(z),M.push(y.defines[z]);return y.isRawShaderMaterial===!1&&(m(M,y),v(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function m(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function v(y,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function b(y){let M=f[y.type],z;if(M){let U=Gs[M];z=ba.clone(U.uniforms)}else z=y.uniforms;return z}function E(y,M){let z=h.get(M);return z!==void 0?++z.usedTimes:(z=new GM(i,M,y,s),c.push(z),h.set(M,z)),z}function T(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function I(y){o.remove(y)}function A(){o.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:b,acquireProgram:E,releaseProgram:T,releaseShaderCache:I,programs:c,dispose:A}}function XM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function YM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function bg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Mg(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,x,p,m,v){let b=i[t];return b===void 0?(b={id:f.id,object:f,geometry:d,material:x,materialVariant:a(f),groupOrder:p,renderOrder:f.renderOrder,z:m,group:v},i[t]=b):(b.id=f.id,b.object=f,b.geometry=d,b.material=x,b.materialVariant=a(f),b.groupOrder=p,b.renderOrder=f.renderOrder,b.z=m,b.group=v),t++,b}function l(f,d,x,p,m,v,b){b.reversedDepth===!0&&(m=-m);let E=o(f,d,x,p,m,v);x.transmission>0?n.push(E):x.transparent===!0?s.push(E):e.push(E)}function c(f,d,x,p,m,v){let b=o(f,d,x,p,m,v);x.transmission>0?n.unshift(b):x.transparent===!0?s.unshift(b):e.unshift(b)}function h(f,d){e.length>1&&e.sort(f||YM),n.length>1&&n.sort(d||bg),s.length>1&&s.sort(d||bg)}function u(){for(let f=t,d=i.length;f<d;f++){let x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function $M(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Mg,i.set(n,[a])):s>=r.length?(a=new Mg,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ZM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Q,color:new Ft};break;case"SpotLight":e={position:new Q,direction:new Q,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Q,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Q,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return i[t.id]=e,e}}}function KM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function jM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function QM(i){let t=new ZM,e=KM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Q);let s=new Q,r=new oe,a=new oe;function o(c){let h=0,u=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,x=0,p=0,m=0,v=0,b=0,E=0,T=0,I=0,A=0,y=0,M=0,z=0,U=0;c.sort(jM);for(let _=0,R=c.length;_<R;_++){let C=c[_],G=C.color,X=C.intensity,D=C.distance,S=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Os?S=C.shadow.map.texture:S=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=G.r*X,u+=G.g*X,f+=G.b*X;else if(C.isLightProbe){for(let w=0;w<9;w++)n.probe[w].addScaledVector(C.sh.coefficients[w],X);U++}else if(C.isSunLight){let w=t.get(C);if(w.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let P=C.shadow,k=e.get(C);k.shadowIntensity=P.intensity,k.shadowBias=P.bias,k.shadowNormalBias=P.normalBias,k.shadowRadius=P.radius,k.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),n.sunShadow[x]=k,n.sunShadowMap[x]=S;let B=P.getViewportCount();for(let H=0;H<B;H++)n.sunShadowMatrix[p+H]=P.getMatrix(H),n.sunShadowCascade[p+H]=P._cascadeData[H];p+=B,x++}n.sun[d]=w,d++}else if(C.isDirectionalLight){let w=t.get(C);if(w.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let P=C.shadow,k=e.get(C);k.shadowIntensity=P.intensity,k.shadowBias=P.bias,k.shadowNormalBias=P.normalBias,k.shadowRadius=P.radius,k.shadowMapSize=P.mapSize,n.directionalShadow[m]=k,n.directionalShadowMap[m]=S,n.directionalShadowMatrix[m]=C.shadow.matrix,I++}n.directional[m]=w,m++}else if(C.isSpotLight){let w=t.get(C);w.position.setFromMatrixPosition(C.matrixWorld),w.color.copy(G).multiplyScalar(X),w.distance=D,w.coneCos=Math.cos(C.angle),w.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),w.decay=C.decay,n.spot[b]=w;let P=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,P.updateMatrices(C),C.castShadow&&z++),n.spotLightMatrix[b]=P.matrix,C.castShadow){let k=e.get(C);k.shadowIntensity=P.intensity,k.shadowBias=P.bias,k.shadowNormalBias=P.normalBias,k.shadowRadius=P.radius,k.shadowMapSize=P.mapSize,n.spotShadow[b]=k,n.spotShadowMap[b]=S,y++}b++}else if(C.isRectAreaLight){let w=t.get(C);w.color.copy(G).multiplyScalar(X),w.halfWidth.set(C.width*.5,0,0),w.halfHeight.set(0,C.height*.5,0),n.rectArea[E]=w,E++}else if(C.isPointLight){let w=t.get(C);if(w.color.copy(C.color).multiplyScalar(C.intensity),w.distance=C.distance,w.decay=C.decay,C.castShadow){let P=C.shadow,k=e.get(C);k.shadowIntensity=P.intensity,k.shadowBias=P.bias,k.shadowNormalBias=P.normalBias,k.shadowRadius=P.radius,k.shadowMapSize=P.mapSize,k.shadowCameraNear=P.camera.near,k.shadowCameraFar=P.camera.far,n.pointShadow[v]=k,n.pointShadowMap[v]=S,n.pointShadowMatrix[v]=C.shadow.matrix,A++}n.point[v]=w,v++}else if(C.isHemisphereLight){let w=t.get(C);w.skyColor.copy(C.color).multiplyScalar(X),w.groundColor.copy(C.groundColor).multiplyScalar(X),n.hemi[T]=w,T++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let g=n.hash;(g.sunLength!==d||g.directionalLength!==m||g.pointLength!==v||g.spotLength!==b||g.rectAreaLength!==E||g.hemiLength!==T||g.numSunShadows!==x||g.numDirectionalShadows!==I||g.numPointShadows!==A||g.numSpotShadows!==y||g.numSpotMaps!==M||g.numLightProbes!==U)&&(n.sun.length=d,n.directional.length=m,n.spot.length=b,n.rectArea.length=E,n.point.length=v,n.hemi.length=T,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=p,n.sunShadowCascade.length=p,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+M-z,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=z,n.numLightProbes=U,g.sunLength=d,g.directionalLength=m,g.pointLength=v,g.spotLength=b,g.rectAreaLength=E,g.hemiLength=T,g.numSunShadows=x,g.numDirectionalShadows=I,g.numPointShadows=A,g.numSpotShadows=y,g.numSpotMaps=M,g.numLightProbes=U,n.version=JM++)}function l(c,h){let u=0,f=0,d=0,x=0,p=0,m=0,v=h.matrixWorldInverse;for(let b=0,E=c.length;b<E;b++){let T=c[b];if(T.isSunLight){let I=n.sun[u];I.direction.setFromMatrixPosition(T.matrixWorld),I.direction.transformDirection(v),u++}else if(T.isDirectionalLight){let I=n.directional[f];I.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(v),f++}else if(T.isSpotLight){let I=n.spot[x];I.position.setFromMatrixPosition(T.matrixWorld),I.position.applyMatrix4(v),I.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(v),x++}else if(T.isRectAreaLight){let I=n.rectArea[p];I.position.setFromMatrixPosition(T.matrixWorld),I.position.applyMatrix4(v),a.identity(),r.copy(T.matrixWorld),r.premultiply(v),a.extractRotation(r),I.halfWidth.set(T.width*.5,0,0),I.halfHeight.set(0,T.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),p++}else if(T.isPointLight){let I=n.point[d];I.position.setFromMatrixPosition(T.matrixWorld),I.position.applyMatrix4(v),d++}else if(T.isHemisphereLight){let I=n.hemi[m];I.direction.setFromMatrixPosition(T.matrixWorld),I.direction.transformDirection(v),m++}}}return{setup:o,setupView:l,state:n}}function wg(i){let t=new QM(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function tw(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new wg(i),t.set(s,[o])):r>=a.length?(o=new wg(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function rw(i,t,e){let n=new Ns,s=new ee,r=new ee,a=new Ve,o=new Ch,l=new Ph,c={},h=e.maxTextureSize,u={[qr]:vi,[vi]:qr,[tn]:tn},f=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:ew,fragmentShader:nw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new Qe;x.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new Ie(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wr;let v=this.type;this.render=function(A,y,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===mm&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wr);let z=i.getRenderTarget(),U=i.getActiveCubeFace(),g=i.getActiveMipmapLevel(),_=i.state;_.setBlending(pr),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let R=v!==this.type;R&&y.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(G=>G.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,G=A.length;C<G;C++){let X=A[C],D=X.shadow;if(D===void 0){se("WebGLShadowMap:",X,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let S=D.getFrameExtents();s.multiply(S),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/S.x),s.x=r.x*S.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/S.y),s.y=r.y*S.y,D.mapSize.y=r.y));let w=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=w,D.map===null||R===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===yo){if(X.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new an(s.x,s.y,{format:Os,type:dn,minFilter:je,magFilter:je,generateMipmaps:!1}),D.map.texture.name=X.name+".shadowMap",D.map.depthTexture=new ds(s.x,s.y,Bi),D.map.depthTexture.name=X.name+".shadowMapDepth",D.map.depthTexture.format=cr,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=qn,D.map.depthTexture.magFilter=qn}else X.isPointLight?(D.map=new Ql(s.x),D.map.depthTexture=new Rl(s.x,Oi)):(D.map=new an(s.x,s.y),D.map.depthTexture=new ds(s.x,s.y,Oi)),D.map.depthTexture.name=X.name+".shadowMap",D.map.depthTexture.format=cr,this.type===Wr?(D.map.depthTexture.compareFunction=w?Ud:Zl,D.map.depthTexture.minFilter=je,D.map.depthTexture.magFilter=je):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=qn,D.map.depthTexture.magFilter=qn);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let P=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();X.isPointLight!==!0&&D.updateMatrices(X,M);let k=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:M.layers;for(let B=0;B<P;B++){let H=D.getCamera(B);if(X.isPointLight){let F=D.camera,$=D.matrix,O=X.distance||F.far;O!==F.far&&(F.far=O,F.updateProjectionMatrix()),Jl.setFromMatrixPosition(X.matrixWorld),F.position.copy(Jl),Yd.copy(F.position),Yd.add(iw[B]),F.up.copy(sw[B]),F.lookAt(Yd),F.updateMatrixWorld(),$.makeTranslation(-Jl.x,-Jl.y,-Jl.z),Sg.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Sg,F.coordinateSystem,F.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,B),i.clear();else{B===0&&(i.setRenderTarget(D.map),i.clear());let F=D.getViewport(B);a.set(r.x*F.x,r.y*F.y,r.x*F.z,r.y*F.w),_.viewport(a)}n=D.getFrustum(B),T(y,M,H,X,k,this.type)}D.isPointLightShadow!==!0&&this.type===yo&&b(D,M),D.needsUpdate=!1}v=this.type,m.needsUpdate=!1,i.setRenderTarget(z,U,g)};function b(A,y){let M=t.update(p);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new an(s.x,s.y,{format:Os,type:dn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(y,null,M,f,p,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(y,null,M,d,p,null)}function E(A,y,M,z){let U=null,g=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(g!==void 0)U=g;else if(U=M.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let _=U.uuid,R=y.uuid,C=c[_];C===void 0&&(C={},c[_]=C);let G=C[R];G===void 0&&(G=U.clone(),C[R]=G,y.addEventListener("dispose",I)),U=G}if(U.visible=y.visible,U.wireframe=y.wireframe,z===yo?U.side=y.shadowSide!==null?y.shadowSide:y.side:U.side=y.shadowSide!==null?y.shadowSide:u[y.side],U.alphaMap=y.alphaMap,U.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,U.map=y.map,U.clipShadows=y.clipShadows,U.clippingPlanes=y.clippingPlanes,U.clipIntersection=y.clipIntersection,U.displacementMap=y.displacementMap,U.displacementScale=y.displacementScale,U.displacementBias=y.displacementBias,U.wireframeLinewidth=y.wireframeLinewidth,U.linewidth=y.linewidth,M.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let _=i.properties.get(U);_.light=M}return U}function T(A,y,M,z,U,g){if(A.visible===!1)return;if(A.layers.test(U)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&g===yo)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);let C=t.update(A),G=A.material;if(Array.isArray(G)){let X=C.groups;for(let D=0,S=X.length;D<S;D++){let w=X[D],P=G[w.materialIndex];if(P&&P.visible){let k=E(A,P,z,g);A.onBeforeShadow(i,A,y,M,C,k,w),i.renderBufferDirect(M,null,C,k,A,w),A.onAfterShadow(i,A,y,M,C,k,w)}}}else if(G.visible){let X=E(A,G,z,g);A.onBeforeShadow(i,A,y,M,C,X,null),i.renderBufferDirect(M,null,C,X,A,null),A.onAfterShadow(i,A,y,M,C,X,null)}}let R=A.children;for(let C=0,G=R.length;C<G;C++)T(R[C],y,M,z,U,g)}function I(A){A.target.removeEventListener("dispose",I);for(let M in c){let z=c[M],U=A.target.uuid;U in z&&(z[U].dispose(),delete z[U])}}}function aw(i,t){function e(){let K=!1,gt=new Ve,ft=null,Nt=new Ve(0,0,0,0);return{setMask:function(Lt){ft!==Lt&&!K&&(i.colorMask(Lt,Lt,Lt,Lt),ft=Lt)},setLocked:function(Lt){K=Lt},setClear:function(Lt,Ot,Zt,de,Dt){Dt===!0&&(Lt*=de,Ot*=de,Zt*=de),gt.set(Lt,Ot,Zt,de),Nt.equals(gt)===!1&&(i.clearColor(Lt,Ot,Zt,de),Nt.copy(gt))},reset:function(){K=!1,ft=null,Nt.set(-1,0,0,0)}}}function n(){let K=!1,gt=!1,ft=null,Nt=null,Lt=null;return{setReversed:function(Ot){if(gt!==Ot){let Zt=t.get("EXT_clip_control");Ot?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),gt=Ot;let de=Lt;Lt=null,this.setClear(de)}},getReversed:function(){return gt},setTest:function(Ot){Ot?q(i.DEPTH_TEST):Z(i.DEPTH_TEST)},setMask:function(Ot){ft!==Ot&&!K&&(i.depthMask(Ot),ft=Ot)},setFunc:function(Ot){if(gt&&(Ot=Ym[Ot]),Nt!==Ot){switch(Ot){case uh:i.depthFunc(i.NEVER);break;case fh:i.depthFunc(i.ALWAYS);break;case dh:i.depthFunc(i.LESS);break;case Or:i.depthFunc(i.LEQUAL);break;case ph:i.depthFunc(i.EQUAL);break;case mh:i.depthFunc(i.GEQUAL);break;case io:i.depthFunc(i.GREATER);break;case gh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Nt=Ot}},setLocked:function(Ot){K=Ot},setClear:function(Ot){Lt!==Ot&&(Lt=Ot,gt&&(Ot=1-Ot),i.clearDepth(Ot))},reset:function(){K=!1,ft=null,Nt=null,Lt=null,gt=!1}}}function s(){let K=!1,gt=null,ft=null,Nt=null,Lt=null,Ot=null,Zt=null,de=null,Dt=null;return{setTest:function(Jt){K||(Jt?q(i.STENCIL_TEST):Z(i.STENCIL_TEST))},setMask:function(Jt){gt!==Jt&&!K&&(i.stencilMask(Jt),gt=Jt)},setFunc:function(Jt,pe,Bt){(ft!==Jt||Nt!==pe||Lt!==Bt)&&(i.stencilFunc(Jt,pe,Bt),ft=Jt,Nt=pe,Lt=Bt)},setOp:function(Jt,pe,Bt){(Ot!==Jt||Zt!==pe||de!==Bt)&&(i.stencilOp(Jt,pe,Bt),Ot=Jt,Zt=pe,de=Bt)},setLocked:function(Jt){K=Jt},setClear:function(Jt){Dt!==Jt&&(i.clearStencil(Jt),Dt=Jt)},reset:function(){K=!1,gt=null,ft=null,Nt=null,Lt=null,Ot=null,Zt=null,de=null,Dt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,x=[],p=null,m=!1,v=null,b=null,E=null,T=null,I=null,A=null,y=null,M=new Ft(0,0,0),z=0,U=!1,g=null,_=null,R=null,C=null,G=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,S=0,w=i.getParameter(i.VERSION);w.indexOf("WebGL")!==-1?(S=parseFloat(/^WebGL (\d)/.exec(w)[1]),D=S>=1):w.indexOf("OpenGL ES")!==-1&&(S=parseFloat(/^OpenGL ES (\d)/.exec(w)[1]),D=S>=2);let P=null,k={},B=i.getParameter(i.SCISSOR_BOX),H=i.getParameter(i.VIEWPORT),F=new Ve().fromArray(B),$=new Ve().fromArray(H);function O(K,gt,ft,Nt){let Lt=new Uint8Array(4),Ot=i.createTexture();i.bindTexture(K,Ot),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<ft;Zt++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,Nt,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(gt+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Ot}let Y={};Y[i.TEXTURE_2D]=O(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=O(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=O(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=O(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(i.DEPTH_TEST),a.setFunc(Or),Et(!1),pt(_d),q(i.CULL_FACE),bt(pr);function q(K){h[K]!==!0&&(i.enable(K),h[K]=!0)}function Z(K){h[K]!==!1&&(i.disable(K),h[K]=!1)}function rt(K,gt){return f[K]!==gt?(i.bindFramebuffer(K,gt),f[K]=gt,K===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=gt),K===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function J(K,gt){let ft=x,Nt=!1;if(K){ft=d.get(gt),ft===void 0&&(ft=[],d.set(gt,ft));let Lt=K.textures;if(ft.length!==Lt.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let Ot=0,Zt=Lt.length;Ot<Zt;Ot++)ft[Ot]=i.COLOR_ATTACHMENT0+Ot;ft.length=Lt.length,Nt=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,Nt=!0);Nt&&i.drawBuffers(ft)}function ot(K){return p!==K?(i.useProgram(K),p=K,!0):!1}let xt={[xa]:i.FUNC_ADD,[gm]:i.FUNC_SUBTRACT,[xm]:i.FUNC_REVERSE_SUBTRACT};xt[vm]=i.MIN,xt[ym]=i.MAX;let st={[_m]:i.ZERO,[Ti]:i.ONE,[bm]:i.SRC_COLOR,[wd]:i.SRC_ALPHA,[Am]:i.SRC_ALPHA_SATURATE,[Em]:i.DST_COLOR,[wm]:i.DST_ALPHA,[Mm]:i.ONE_MINUS_SRC_COLOR,[Fi]:i.ONE_MINUS_SRC_ALPHA,[Tm]:i.ONE_MINUS_DST_COLOR,[Sm]:i.ONE_MINUS_DST_ALPHA,[Rm]:i.CONSTANT_COLOR,[Cm]:i.ONE_MINUS_CONSTANT_COLOR,[Pm]:i.CONSTANT_ALPHA,[Im]:i.ONE_MINUS_CONSTANT_ALPHA};function bt(K,gt,ft,Nt,Lt,Ot,Zt,de,Dt,Jt){if(K===pr){m===!0&&(Z(i.BLEND),m=!1);return}if(m===!1&&(q(i.BLEND),m=!0),K!==Ni){if(K!==v||Jt!==U){if((b!==xa||I!==xa)&&(i.blendEquation(i.FUNC_ADD),b=xa,I=xa),Jt)switch(K){case ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nn:i.blendFunc(i.ONE,i.ONE);break;case bd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Md:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Me("WebGLState: Invalid blending: ",K);break}else switch(K){case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bd:Me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Md:Me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Me("WebGLState: Invalid blending: ",K);break}E=null,T=null,A=null,y=null,M.set(0,0,0),z=0,v=K,U=Jt}return}Lt=Lt||gt,Ot=Ot||ft,Zt=Zt||Nt,(gt!==b||Lt!==I)&&(i.blendEquationSeparate(xt[gt],xt[Lt]),b=gt,I=Lt),(ft!==E||Nt!==T||Ot!==A||Zt!==y)&&(i.blendFuncSeparate(st[ft],st[Nt],st[Ot],st[Zt]),E=ft,T=Nt,A=Ot,y=Zt),(de.equals(M)===!1||Dt!==z)&&(i.blendColor(de.r,de.g,de.b,Dt),M.copy(de),z=Dt),v=K,U=!1}function mt(K,gt){K.side===tn?Z(i.CULL_FACE):q(i.CULL_FACE);let ft=K.side===vi;gt&&(ft=!ft),Et(ft),K.blending===ms&&K.transparent===!1?bt(pr):bt(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),a.setFunc(K.depthFunc),a.setTest(K.depthTest),a.setMask(K.depthWrite),r.setMask(K.colorWrite);let Nt=K.stencilWrite;o.setTest(Nt),Nt&&(o.setMask(K.stencilWriteMask),o.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),o.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),kt(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):Z(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(K){g!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),g=K)}function pt(K){K!==dm?(q(i.CULL_FACE),K!==_&&(K===_d?i.cullFace(i.BACK):K===pm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Z(i.CULL_FACE),_=K}function zt(K){K!==R&&(D&&i.lineWidth(K),R=K)}function kt(K,gt,ft){K?(q(i.POLYGON_OFFSET_FILL),(C!==gt||G!==ft)&&(C=gt,G=ft,a.getReversed()&&(gt=-gt,ft=-ft),i.polygonOffset(gt,ft))):Z(i.POLYGON_OFFSET_FILL)}function Qt(K){K?q(i.SCISSOR_TEST):Z(i.SCISSOR_TEST)}function Pe(K){K===void 0&&(K=i.TEXTURE0+X-1),P!==K&&(i.activeTexture(K),P=K)}function Se(K,gt,ft){ft===void 0&&(P===null?ft=i.TEXTURE0+X-1:ft=P);let Nt=k[ft];Nt===void 0&&(Nt={type:void 0,texture:void 0},k[ft]=Nt),(Nt.type!==K||Nt.texture!==gt)&&(P!==ft&&(i.activeTexture(ft),P=ft),i.bindTexture(K,gt||Y[K]),Nt.type=K,Nt.texture=gt)}function tt(){let K=k[P];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function Ae(){try{i.compressedTexImage2D(...arguments)}catch(K){Me("WebGLState:",K)}}function he(){try{i.compressedTexImage3D(...arguments)}catch(K){Me("WebGLState:",K)}}function le(){try{i.texSubImage2D(...arguments)}catch(K){Me("WebGLState:",K)}}function Ct(){try{i.texSubImage3D(...arguments)}catch(K){Me("WebGLState:",K)}}function Pt(){try{i.compressedTexSubImage2D(...arguments)}catch(K){Me("WebGLState:",K)}}function Mt(){try{i.compressedTexSubImage3D(...arguments)}catch(K){Me("WebGLState:",K)}}function Tt(){try{i.texStorage2D(...arguments)}catch(K){Me("WebGLState:",K)}}function V(){try{i.texStorage3D(...arguments)}catch(K){Me("WebGLState:",K)}}function L(){try{i.texImage2D(...arguments)}catch(K){Me("WebGLState:",K)}}function et(){try{i.texImage3D(...arguments)}catch(K){Me("WebGLState:",K)}}function vt(K){return u[K]!==void 0?u[K]:i.getParameter(K)}function ct(K,gt){u[K]!==gt&&(i.pixelStorei(K,gt),u[K]=gt)}function ut(K){F.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),F.copy(K))}function St(K){$.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),$.copy(K))}function ht(K,gt){let ft=c.get(gt);ft===void 0&&(ft=new WeakMap,c.set(gt,ft));let Nt=ft.get(K);Nt===void 0&&(Nt=i.getUniformBlockIndex(gt,K.name),i.uniformBlockBinding(gt,Nt,Nt),ft.set(K,Nt))}function dt(K,gt,ft){let Lt=c.get(gt).get(K);l[Lt]!==ft&&(i.bindBufferBase(i.UNIFORM_BUFFER,Lt,ft),l[Lt]=ft)}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},P=null,k={},f={},l={},d=new WeakMap,x=[],p=null,m=!1,v=null,b=null,E=null,T=null,I=null,A=null,y=null,M=new Ft(0,0,0),z=0,U=!1,g=null,_=null,R=null,C=null,G=null,F.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:q,disable:Z,bindFramebuffer:rt,drawBuffers:J,useProgram:ot,setBlending:bt,setMaterial:mt,setFlipSided:Et,setCullFace:pt,setLineWidth:zt,setPolygonOffset:kt,setScissorTest:Qt,activeTexture:Pe,bindTexture:Se,unbindTexture:tt,compressedTexImage2D:Ae,compressedTexImage3D:he,texImage2D:L,texImage3D:et,pixelStorei:ct,getParameter:vt,updateUBOMapping:ht,uniformBlockBinding:dt,texStorage2D:Tt,texStorage3D:V,texSubImage2D:le,texSubImage3D:Ct,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Mt,scissor:ut,viewport:St,reset:It}}function ow(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,h=new WeakMap,u=new Set,f,d=new WeakMap,x=new Set,p=new FinalizationRegistry(V=>x.delete(V)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(V,L){return m?new OffscreenCanvas(V,L):vl("canvas")}function b(V,L,et){let vt=1,ct=Tt(V);if((ct.width>et||ct.height>et)&&(vt=et/Math.max(ct.width,ct.height)),vt<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let ut=Math.floor(vt*ct.width),St=Math.floor(vt*ct.height);f===void 0&&(f=v(ut,St));let ht=L?v(ut,St):f;return ht.width=ut,ht.height=St,ht.getContext("2d").drawImage(V,0,0,ut,St),se("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+ut+"x"+St+")."),ht}else return"data"in V&&se("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),V;return V}function E(V){return V.generateMipmaps}function T(V){i.generateMipmap(V)}function I(V){return V.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?i.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(V,L,et,vt,ct,ut=!1){if(V!==null){if(i[V]!==void 0)return i[V];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let St;vt&&(St=t.get("EXT_texture_norm16"),St||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=L;if(L===i.RED&&(et===i.FLOAT&&(ht=i.R32F),et===i.HALF_FLOAT&&(ht=i.R16F),et===i.UNSIGNED_BYTE&&(ht=i.R8),et===i.UNSIGNED_SHORT&&St&&(ht=St.R16_EXT),et===i.SHORT&&St&&(ht=St.R16_SNORM_EXT)),L===i.RED_INTEGER&&(et===i.UNSIGNED_BYTE&&(ht=i.R8UI),et===i.UNSIGNED_SHORT&&(ht=i.R16UI),et===i.UNSIGNED_INT&&(ht=i.R32UI),et===i.BYTE&&(ht=i.R8I),et===i.SHORT&&(ht=i.R16I),et===i.INT&&(ht=i.R32I)),L===i.RG&&(et===i.FLOAT&&(ht=i.RG32F),et===i.HALF_FLOAT&&(ht=i.RG16F),et===i.UNSIGNED_BYTE&&(ht=i.RG8),et===i.UNSIGNED_SHORT&&St&&(ht=St.RG16_EXT),et===i.SHORT&&St&&(ht=St.RG16_SNORM_EXT)),L===i.RG_INTEGER&&(et===i.UNSIGNED_BYTE&&(ht=i.RG8UI),et===i.UNSIGNED_SHORT&&(ht=i.RG16UI),et===i.UNSIGNED_INT&&(ht=i.RG32UI),et===i.BYTE&&(ht=i.RG8I),et===i.SHORT&&(ht=i.RG16I),et===i.INT&&(ht=i.RG32I)),L===i.RGB_INTEGER&&(et===i.UNSIGNED_BYTE&&(ht=i.RGB8UI),et===i.UNSIGNED_SHORT&&(ht=i.RGB16UI),et===i.UNSIGNED_INT&&(ht=i.RGB32UI),et===i.BYTE&&(ht=i.RGB8I),et===i.SHORT&&(ht=i.RGB16I),et===i.INT&&(ht=i.RGB32I)),L===i.RGBA_INTEGER&&(et===i.UNSIGNED_BYTE&&(ht=i.RGBA8UI),et===i.UNSIGNED_SHORT&&(ht=i.RGBA16UI),et===i.UNSIGNED_INT&&(ht=i.RGBA32UI),et===i.BYTE&&(ht=i.RGBA8I),et===i.SHORT&&(ht=i.RGBA16I),et===i.INT&&(ht=i.RGBA32I)),L===i.RGB&&(et===i.UNSIGNED_SHORT&&St&&(ht=St.RGB16_EXT),et===i.SHORT&&St&&(ht=St.RGB16_SNORM_EXT),et===i.UNSIGNED_INT_5_9_9_9_REV&&(ht=i.RGB9_E5),et===i.UNSIGNED_INT_10F_11F_11F_REV&&(ht=i.R11F_G11F_B10F)),L===i.RGBA){let dt=ut?xl:He.getTransfer(ct);et===i.FLOAT&&(ht=i.RGBA32F),et===i.HALF_FLOAT&&(ht=i.RGBA16F),et===i.UNSIGNED_BYTE&&(ht=dt===Je?i.SRGB8_ALPHA8:i.RGBA8),et===i.UNSIGNED_SHORT&&St&&(ht=St.RGBA16_EXT),et===i.SHORT&&St&&(ht=St.RGBA16_SNORM_EXT),et===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),et===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function y(V,L){let et;return V?L===null||L===Oi||L===ya?et=i.DEPTH24_STENCIL8:L===Bi?et=i.DEPTH32F_STENCIL8:L===bo&&(et=i.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Oi||L===ya?et=i.DEPTH_COMPONENT24:L===Bi?et=i.DEPTH_COMPONENT32F:L===bo&&(et=i.DEPTH_COMPONENT16),et}function M(V,L){return E(V)===!0||V.isFramebufferTexture&&V.minFilter!==qn&&V.minFilter!==je?Math.log2(Math.max(L.width,L.height))+1:V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?L.mipmaps.length:1}function z(V){let L=new WeakRef(V);n.get(V).__ref=L,x.add(L),p.register(V,L,L)}function U(V){let L=n.get(V).__ref;L!==void 0&&(x.delete(L),p.unregister(L))}function g(V){R(V.target)}function _(V){C(V.target)}function R(V){V.removeEventListener("dispose",g),U(V),X(V),V.isVideoTexture&&h.delete(V),V.isHTMLTexture&&u.delete(V)}function C(V){V.removeEventListener("dispose",_),U(V),S(V)}function G(){for(let V of x){let L=V.deref();L!==void 0&&(L.isRenderTarget===!0?C(L):R(L))}x.clear(),u.clear()}function X(V){let L=n.get(V);if(L.__webglInit===void 0)return;let et=V.source,vt=d.get(et);if(vt){let ct=vt[L.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&D(V),Object.keys(vt).length===0&&d.delete(et)}n.remove(V)}function D(V){let L=n.get(V);i.deleteTexture(L.__webglTexture);let et=V.source,vt=d.get(et);delete vt[L.__cacheKey],a.memory.textures--}function S(V){let L=n.get(V);L.__depthDisposeCallback&&L.__depthDisposeCallback();let et=V.depthTexture;if(et&&et.renderTarget===V&&R(et),V.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(L.__webglFramebuffer[ct]))for(let ut=0;ut<L.__webglFramebuffer[ct].length;ut++)i.deleteFramebuffer(L.__webglFramebuffer[ct][ut]);else i.deleteFramebuffer(L.__webglFramebuffer[ct]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[ct])}else{if(Array.isArray(L.__webglFramebuffer))for(let ct=0;ct<L.__webglFramebuffer.length;ct++)i.deleteFramebuffer(L.__webglFramebuffer[ct]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let ct=0;ct<L.__webglColorRenderbuffer.length;ct++)L.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[ct]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let vt=V.textures;for(let ct=0,ut=vt.length;ct<ut;ct++){let St=n.get(vt[ct]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),a.memory.textures--),n.remove(vt[ct])}n.remove(V)}let w=0;function P(){w=0}function k(){return w}function B(V){w=V}function H(){let V=w;return V>=s.maxTextures&&se("WebGLTextures: Trying to use "+(V+1)+" texture units while this GPU supports only "+s.maxTextures),w+=1,V}function F(V){let L=[];return L.push(V.wrapS),L.push(V.wrapT),L.push(V.wrapR||0),L.push(V.magFilter),L.push(V.minFilter),L.push(V.anisotropy),L.push(V.internalFormat),L.push(V.format),L.push(V.type),L.push(V.generateMipmaps),L.push(V.mipmapsAutoUpdate),L.push(V.premultiplyAlpha),L.push(V.flipY),L.push(V.unpackAlignment),L.push(V.colorSpace),L.join()}function $(V,L){let et=n.get(V);if(V.isVideoTexture&&Pt(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&et.__version!==V.version){let vt=V.image;if(vt===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(et,V,L);return}}else V.isExternalTexture&&(et.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,et.__webglTexture,i.TEXTURE0+L)}function O(V,L){let et=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&et.__version!==V.version){mt(et,V,L);return}else V.isExternalTexture&&(et.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,et.__webglTexture,i.TEXTURE0+L)}function Y(V,L){let et=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&et.__version!==V.version){mt(et,V,L);return}e.bindTexture(i.TEXTURE_3D,et.__webglTexture,i.TEXTURE0+L)}function q(V,L){let et=n.get(V);if(V.version>0&&et.__version!==V.version){Et(et,V,L);return}e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture,i.TEXTURE0+L)}let Z={[so]:i.REPEAT,[Ls]:i.CLAMP_TO_EDGE,[xh]:i.MIRRORED_REPEAT},rt={[qn]:i.NEAREST,[zm]:i.NEAREST_MIPMAP_NEAREST,[Hl]:i.NEAREST_MIPMAP_LINEAR,[je]:i.LINEAR,[Xh]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},J={[Om]:i.NEVER,[Od]:i.ALWAYS,[Bm]:i.LESS,[Zl]:i.LEQUAL,[Hm]:i.EQUAL,[Ud]:i.GEQUAL,[Gm]:i.GREATER,[Vm]:i.NOTEQUAL};function ot(V,L){if(L.type===Bi&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===je||L.magFilter===Xh||L.magFilter===Hl||L.magFilter===Ui||L.minFilter===je||L.minFilter===Xh||L.minFilter===Hl||L.minFilter===Ui)&&se("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(V,i.TEXTURE_WRAP_S,Z[L.wrapS]),i.texParameteri(V,i.TEXTURE_WRAP_T,Z[L.wrapT]),(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)&&i.texParameteri(V,i.TEXTURE_WRAP_R,Z[L.wrapR]),i.texParameteri(V,i.TEXTURE_MAG_FILTER,rt[L.magFilter]),i.texParameteri(V,i.TEXTURE_MIN_FILTER,rt[L.minFilter]),L.compareFunction&&(i.texParameteri(V,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(V,i.TEXTURE_COMPARE_FUNC,J[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===qn||L.minFilter!==Hl&&L.minFilter!==Ui||L.type===Bi&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(V,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function xt(V,L){let et=!1;V.__webglInit===void 0&&(V.__webglInit=!0,L.addEventListener("dispose",g),z(L));let vt=L.source,ct=d.get(vt);ct===void 0&&(ct={},d.set(vt,ct));let ut=F(L);if(ut!==V.__cacheKey){ct[ut]===void 0&&(ct[ut]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,et=!0),ct[ut].usedTimes++;let St=ct[V.__cacheKey];St!==void 0&&(ct[V.__cacheKey].usedTimes--,St.usedTimes===0&&D(L)),V.__cacheKey=ut,V.__webglTexture=ct[ut].texture}return et}function st(V,L,et){return Math.floor(Math.floor(V/et)/L)}function bt(V,L,et,vt){let ut=V.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,L.width,L.height,et,vt,L.data);else{ut.sort((K,gt)=>K.start-gt.start);let St=0;for(let K=1;K<ut.length;K++){let gt=ut[St],ft=ut[K],Nt=gt.start+gt.count,Lt=st(ft.start,L.width,4),Ot=st(gt.start,L.width,4);ft.start<=Nt+1&&Lt===Ot&&st(ft.start+ft.count-1,L.width,4)===Lt?gt.count=Math.max(gt.count,ft.start+ft.count-gt.start):(++St,ut[St]=ft)}ut.length=St+1;let ht=e.getParameter(i.UNPACK_ROW_LENGTH),dt=e.getParameter(i.UNPACK_SKIP_PIXELS),It=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,L.width);for(let K=0,gt=ut.length;K<gt;K++){let ft=ut[K],Nt=Math.floor(ft.start/4),Lt=Math.ceil(ft.count/4),Ot=Nt%L.width,Zt=Math.floor(Nt/L.width),de=Lt,Dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,Zt),e.texSubImage2D(i.TEXTURE_2D,0,Ot,Zt,de,Dt,et,vt,L.data)}V.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ht),e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function mt(V,L,et){let vt=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(vt=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(vt=i.TEXTURE_3D);let ct=xt(V,L),ut=L.source;e.bindTexture(vt,V.__webglTexture,i.TEXTURE0+et);let St=n.get(ut);if(ut.version!==St.__version||ct===!0){if(e.activeTexture(i.TEXTURE0+et),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let Dt=He.getPrimaries(He.workingColorSpace),Jt=L.colorSpace===gr?null:He.getPrimaries(L.colorSpace),pe=L.colorSpace===gr||Dt===Jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe)}e.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment);let dt=b(L.image,!1,s.maxTextureSize);dt=Mt(L,dt);let It=r.convert(L.format,L.colorSpace),K=r.convert(L.type),gt=A(L.internalFormat,It,K,L.normalized,L.colorSpace,L.isVideoTexture);ot(vt,L);let ft,Nt=L.mipmaps,Lt=L.isVideoTexture!==!0,Ot=St.__version===void 0||ct===!0,Zt=ut.dataReady,de=M(L,dt);if(L.isDepthTexture)gt=y(L.format===mr,L.type),Ot&&(Lt?e.texStorage2D(i.TEXTURE_2D,1,gt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,gt,dt.width,dt.height,0,It,K,null));else if(L.isDataTexture)if(Nt.length>0){Lt&&Ot&&e.texStorage2D(i.TEXTURE_2D,de,gt,Nt[0].width,Nt[0].height);for(let Dt=0,Jt=Nt.length;Dt<Jt;Dt++)ft=Nt[Dt],Lt?Zt&&e.texSubImage2D(i.TEXTURE_2D,Dt,0,0,ft.width,ft.height,It,K,ft.data):e.texImage2D(i.TEXTURE_2D,Dt,gt,ft.width,ft.height,0,It,K,ft.data);L.generateMipmaps=!1}else Lt?(Ot&&e.texStorage2D(i.TEXTURE_2D,de,gt,dt.width,dt.height),Zt&&bt(L,dt,It,K)):e.texImage2D(i.TEXTURE_2D,0,gt,dt.width,dt.height,0,It,K,dt.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){Lt&&Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,de,gt,Nt[0].width,Nt[0].height,dt.depth);for(let Dt=0,Jt=Nt.length;Dt<Jt;Dt++)if(ft=Nt[Dt],L.format!==yi)if(It!==null)if(Lt){if(Zt)if(L.layerUpdates.size>0){let pe=Wd(ft.width,ft.height,L.format,L.type);for(let Bt of L.layerUpdates){let me=ft.data.subarray(Bt*pe/ft.data.BYTES_PER_ELEMENT,(Bt+1)*pe/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Dt,0,0,Bt,ft.width,ft.height,1,It,me)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Dt,0,0,0,ft.width,ft.height,dt.depth,It,ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Dt,gt,ft.width,ft.height,dt.depth,0,ft.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?Zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Dt,0,0,0,ft.width,ft.height,dt.depth,It,K,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Dt,gt,ft.width,ft.height,dt.depth,0,It,K,ft.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{Lt&&Ot&&e.texStorage2D(i.TEXTURE_2D,de,gt,Nt[0].width,Nt[0].height);for(let Dt=0,Jt=Nt.length;Dt<Jt;Dt++)ft=Nt[Dt],L.format!==yi?It!==null?Lt?Zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Dt,0,0,ft.width,ft.height,It,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,Dt,gt,ft.width,ft.height,0,ft.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?Zt&&e.texSubImage2D(i.TEXTURE_2D,Dt,0,0,ft.width,ft.height,It,K,ft.data):e.texImage2D(i.TEXTURE_2D,Dt,gt,ft.width,ft.height,0,It,K,ft.data)}else if(L.isDataArrayTexture)if(Lt){if(Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,de,gt,dt.width,dt.height,dt.depth),Zt)if(L.layerUpdates.size>0){let Dt=Wd(dt.width,dt.height,L.format,L.type);for(let Jt of L.layerUpdates){let pe=dt.data.subarray(Jt*Dt/dt.data.BYTES_PER_ELEMENT,(Jt+1)*Dt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Jt,dt.width,dt.height,1,It,K,pe)}L.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,It,K,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,gt,dt.width,dt.height,dt.depth,0,It,K,dt.data);else if(L.isData3DTexture)Lt?(Ot&&e.texStorage3D(i.TEXTURE_3D,de,gt,dt.width,dt.height,dt.depth),Zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,It,K,dt.data)):e.texImage3D(i.TEXTURE_3D,0,gt,dt.width,dt.height,dt.depth,0,It,K,dt.data);else if(L.isFramebufferTexture){if(Ot)if(Lt)e.texStorage2D(i.TEXTURE_2D,de,gt,dt.width,dt.height);else{let Dt=dt.width,Jt=dt.height;for(let pe=0;pe<de;pe++)e.texImage2D(i.TEXTURE_2D,pe,gt,Dt,Jt,0,It,K,null),Dt>>=1,Jt>>=1}}else if(L.isHTMLTexture){if("texElementImage2D"in i){let Dt=i.canvas;if(Dt.hasAttribute("layoutsubtree")||Dt.setAttribute("layoutsubtree","true"),dt.parentNode!==Dt){Dt.appendChild(dt),u.add(L),Dt.onpaint=Jt=>{let pe=Jt.changedElements;for(let Bt of u)pe.includes(Bt.image)&&(Bt.needsUpdate=!0)},Dt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,dt);else{let pe=i.RGBA,Bt=i.RGBA,me=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,pe,Bt,me,dt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Nt.length>0){if(Lt&&Ot){let Dt=Tt(Nt[0]);e.texStorage2D(i.TEXTURE_2D,de,gt,Dt.width,Dt.height)}for(let Dt=0,Jt=Nt.length;Dt<Jt;Dt++)ft=Nt[Dt],Lt?Zt&&e.texSubImage2D(i.TEXTURE_2D,Dt,0,0,It,K,ft):e.texImage2D(i.TEXTURE_2D,Dt,gt,It,K,ft);L.generateMipmaps=!1}else if(Lt){if(Ot){let Dt=Tt(dt);e.texStorage2D(i.TEXTURE_2D,de,gt,Dt.width,Dt.height)}Zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,K,dt)}else e.texImage2D(i.TEXTURE_2D,0,gt,It,K,dt);E(L)&&L.mipmapsAutoUpdate===!0&&T(vt),St.__version=ut.version,L.onUpdate&&L.onUpdate(L)}V.__version=L.version}function Et(V,L,et){if(L.image.length!==6)return;let vt=xt(V,L),ct=L.source;e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+et);let ut=n.get(ct);if(ct.version!==ut.__version||vt===!0){e.activeTexture(i.TEXTURE0+et);let St=He.getPrimaries(He.workingColorSpace),ht=L.colorSpace===gr?null:He.getPrimaries(L.colorSpace),dt=L.colorSpace===gr||St===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let It=L.isCompressedTexture||L.image[0].isCompressedTexture,K=L.image[0]&&L.image[0].isDataTexture,gt=[];for(let Bt=0;Bt<6;Bt++)!It&&!K?gt[Bt]=b(L.image[Bt],!0,s.maxCubemapSize):gt[Bt]=K?L.image[Bt].image:L.image[Bt],gt[Bt]=Mt(L,gt[Bt]);let ft=gt[0],Nt=r.convert(L.format,L.colorSpace),Lt=r.convert(L.type),Ot=A(L.internalFormat,Nt,Lt,L.normalized,L.colorSpace),Zt=L.isVideoTexture!==!0,de=ut.__version===void 0||vt===!0,Dt=ct.dataReady,Jt=M(L,ft);ot(i.TEXTURE_CUBE_MAP,L);let pe;if(L.isDepthTexture){if(Ot=y(L.format===mr,L.type),de)if(Zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ot,ft.width,ft.height);else for(let Bt=0;Bt<6;Bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Ot,ft.width,ft.height,0,Nt,Lt,null)}else if(It){Zt&&de&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,Ot,ft.width,ft.height);for(let Bt=0;Bt<6;Bt++){pe=gt[Bt].mipmaps;for(let me=0;me<pe.length;me++){let qe=pe[me];L.format!==yi?Nt!==null?Zt?Dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,me,0,0,qe.width,qe.height,Nt,qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,me,Ot,qe.width,qe.height,0,qe.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,me,0,0,qe.width,qe.height,Nt,Lt,qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,me,Ot,qe.width,qe.height,0,Nt,Lt,qe.data)}}}else{if(pe=L.mipmaps,Zt&&de){pe.length>0&&Jt++;let Bt=Tt(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,Ot,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(K){Zt?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,gt[Bt].width,gt[Bt].height,Nt,Lt,gt[Bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Ot,gt[Bt].width,gt[Bt].height,0,Nt,Lt,gt[Bt].data);for(let me=0;me<pe.length;me++){let Sn=pe[me].image[Bt].image;Zt?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,me+1,0,0,Sn.width,Sn.height,Nt,Lt,Sn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,me+1,Ot,Sn.width,Sn.height,0,Nt,Lt,Sn.data)}}else{Zt?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,Nt,Lt,gt[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Ot,Nt,Lt,gt[Bt]);for(let me=0;me<pe.length;me++){let qe=pe[me];Zt?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,me+1,0,0,Nt,Lt,qe.image[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,me+1,Ot,Nt,Lt,qe.image[Bt])}}}E(L)&&L.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),ut.__version=ct.version,L.onUpdate&&L.onUpdate(L)}V.__version=L.version}function pt(V,L,et,vt,ct,ut){let St=r.convert(et.format,et.colorSpace),ht=r.convert(et.type),dt=A(et.internalFormat,St,ht,et.normalized,et.colorSpace),It=n.get(L),K=n.get(et);if(K.__renderTarget=L,!It.__hasExternalTextures){let gt=Math.max(1,L.width>>ut),ft=Math.max(1,L.height>>ut);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,ut,dt,gt,ft,L.depth,0,St,ht,null):e.texImage2D(ct,ut,dt,gt,ft,0,St,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,V),Ct(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,ct,K.__webglTexture,0,le(L)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,vt,ct,K.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(V,L,et){if(i.bindRenderbuffer(i.RENDERBUFFER,V),L.depthBuffer){let vt=L.depthTexture,ct=vt&&vt.isDepthTexture?vt.type:null,ut=y(L.stencilBuffer,ct),St=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ct(L)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(L),ut,L.width,L.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(L),ut,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,ut,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,V)}else{let vt=L.textures;for(let ct=0;ct<vt.length;ct++){let ut=vt[ct],St=r.convert(ut.format,ut.colorSpace),ht=r.convert(ut.type),dt=A(ut.internalFormat,St,ht,ut.normalized,ut.colorSpace);Ct(L)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(L),dt,L.width,L.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(L),dt,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,dt,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(V,L,et){let vt=L.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,V),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(L.depthTexture);ct.__renderTarget=L;let ut=vt?L.depthTexture.image[0]:L.depthTexture.image;(!ct.__webglTexture||ut.width!==L.width||ut.height!==L.height)&&(ut.width=L.width,ut.height=L.height,L.depthTexture.needsUpdate=!0),vt?q(L.depthTexture,0):$(L.depthTexture,0);let St=ct.__webglTexture,ht=le(L),dt=vt?i.TEXTURE_CUBE_MAP_POSITIVE_X+et:i.TEXTURE_2D,It=L.depthTexture.format===mr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(L.depthTexture.format===cr)Ct(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,dt,St,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,It,dt,St,0);else if(L.depthTexture.format===mr)Ct(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,dt,St,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,It,dt,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(V){let L=n.get(V),et=V.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==V.depthTexture){let vt=V.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),vt){let ct=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,vt.removeEventListener("dispose",ct)};vt.addEventListener("dispose",ct),L.__depthDisposeCallback=ct}L.__boundDepthTexture=vt}if(V.depthTexture&&!L.__autoAllocateDepthBuffer)if(et)for(let vt=0;vt<6;vt++)kt(L.__webglFramebuffer[vt],V,vt);else V.texture.mipmaps.length>0?kt(L.__webglFramebuffer[0],V,0):kt(L.__webglFramebuffer,V,0);else if(et){L.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[vt]),L.__webglDepthbuffer[vt]===void 0)L.__webglDepthbuffer[vt]=i.createRenderbuffer(),zt(L.__webglDepthbuffer[vt],V,!1);else{let ct=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=L.__webglDepthbuffer[vt];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,ut)}}else if(V.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),zt(L.__webglDepthbuffer,V,!1);else{let ct=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(V,L,et){let vt=n.get(V);L!==void 0&&pt(vt.__webglFramebuffer,V,V.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),et!==void 0&&Qt(V)}function Se(V){let L=V.texture,et=n.get(V),vt=n.get(L);V.addEventListener("dispose",_),z(V);let ct=V.textures,ut=V.isWebGLCubeRenderTarget===!0,St=ct.length>1;if(St||(vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture()),vt.__version=L.version,a.memory.textures++),ut){et.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(L.mipmaps.length>0){et.__webglFramebuffer[ht]=[];for(let dt=0;dt<L.mipmaps.length;dt++)et.__webglFramebuffer[ht][dt]=i.createFramebuffer()}else et.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(L.mipmaps.length>0){et.__webglFramebuffer=[];for(let ht=0;ht<L.mipmaps.length;ht++)et.__webglFramebuffer[ht]=i.createFramebuffer()}else et.__webglFramebuffer=i.createFramebuffer();if(St)for(let ht=0,dt=ct.length;ht<dt;ht++){let It=n.get(ct[ht]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),a.memory.textures++)}if(V.samples>0&&Ct(V)===!1){et.__webglMultisampledFramebuffer=i.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let ht=0;ht<ct.length;ht++){let dt=ct[ht];et.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,et.__webglColorRenderbuffer[ht]);let It=r.convert(dt.format,dt.colorSpace),K=r.convert(dt.type),gt=A(dt.internalFormat,It,K,dt.normalized,dt.colorSpace,V.isXRRenderTarget===!0),ft=le(V);i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,gt,V.width,V.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,et.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),V.depthBuffer&&(et.__webglDepthRenderbuffer=i.createRenderbuffer(),zt(et.__webglDepthRenderbuffer,V,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,vt.__webglTexture),ot(i.TEXTURE_CUBE_MAP,L);for(let ht=0;ht<6;ht++)if(L.mipmaps.length>0)for(let dt=0;dt<L.mipmaps.length;dt++)pt(et.__webglFramebuffer[ht][dt],V,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,dt);else pt(et.__webglFramebuffer[ht],V,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);E(L)?T(i.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}else if(St){for(let ht=0,dt=ct.length;ht<dt;ht++){let It=ct[ht],K=n.get(It),gt=i.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(gt=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,K.__webglTexture),ot(gt,It),pt(et.__webglFramebuffer,V,It,i.COLOR_ATTACHMENT0+ht,gt,0),E(It)&&T(gt)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(ht=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,vt.__webglTexture),ot(ht,L),L.mipmaps.length>0)for(let dt=0;dt<L.mipmaps.length;dt++)pt(et.__webglFramebuffer[dt],V,L,i.COLOR_ATTACHMENT0,ht,dt);else pt(et.__webglFramebuffer,V,L,i.COLOR_ATTACHMENT0,ht,0);E(L)?T(ht):L.mipmaps.length>0&&i.texParameteri(ht,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}V.depthBuffer&&Qt(V)}function tt(V){let L=V.textures;for(let et=0,vt=L.length;et<vt;et++){let ct=L[et];if(E(ct)&&ct.mipmapsAutoUpdate===!0){let ut=I(V),St=n.get(ct).__webglTexture;e.bindTexture(ut,St),T(ut),e.unbindTexture()}}}let Ae=[];function he(V){if(V.samples>0){if(Ct(V)===!1){let L=V.textures,et=V.width,vt=V.height,ct=i.COLOR_BUFFER_BIT,ut=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(V),ht=L.length>1;if(ht)for(let It=0;It<L.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),V.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let It=0;It<L.length;It++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[It]);let K=n.get(L[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,K,0)}i.blitFramebuffer(0,0,et,vt,0,0,et,vt,ct,i.NEAREST),l===!0&&(Ae.length=0,Ae.push(i.COLOR_ATTACHMENT0+It),V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&Ae.push(ut),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ae))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let It=0;It<L.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,St.__webglColorRenderbuffer[It]);let K=n.get(L[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,K,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&l){let L=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function le(V){return Math.min(s.maxSamples,V.samples)}function Ct(V){let L=n.get(V);return V.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Pt(V){let L=a.render.frame;h.get(V)!==L&&(h.set(V,L),V.update())}function Mt(V,L){let et=V.colorSpace,vt=V.format,ct=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||et!==gl&&et!==gr&&(He.getTransfer(et)===Je?(vt!==yi||ct!==Qn)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Me("WebGLTextures: Unsupported texture color space:",et)),L}function Tt(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(c.width=V.naturalWidth||V.width,c.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(c.width=V.displayWidth,c.height=V.displayHeight):(c.width=V.width,c.height=V.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=P,this.getTextureUnits=k,this.setTextureUnits=B,this.setTexture2D=$,this.setTexture2DArray=O,this.setTexture3D=Y,this.setTextureCube=q,this.rebindTextures=Pe,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=Ct,this.dispose=G}function lw(i,t){function e(n,s=gr){let r,a=He.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===$h)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ld)return i.BYTE;if(n===Dd)return i.SHORT;if(n===bo)return i.UNSIGNED_SHORT;if(n===Yh)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===Bi)return i.FLOAT;if(n===dn)return i.HALF_FLOAT;if(n===Nd)return i.ALPHA;if(n===Fd)return i.RGB;if(n===yi)return i.RGBA;if(n===cr)return i.DEPTH_COMPONENT;if(n===mr)return i.DEPTH_STENCIL;if(n===gs)return i.RED;if(n===Kh)return i.RED_INTEGER;if(n===Os)return i.RG;if(n===Jh)return i.RG_INTEGER;if(n===jh)return i.RGBA_INTEGER;if(n===Gl||n===Vl||n===Wl||n===ql)if(a===Je)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Gl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ql)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Gl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ql)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qh||n===tu||n===eu||n===nu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===eu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===iu||n===su||n===ru||n===au||n===ou||n===Xl||n===lu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===iu||n===su)return a===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ru)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===au)return r.COMPRESSED_R11_EAC;if(n===ou)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xl)return r.COMPRESSED_RG11_EAC;if(n===lu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===cu||n===hu||n===uu||n===fu||n===du||n===pu||n===mu||n===gu||n===xu||n===vu||n===yu||n===_u||n===bu||n===Mu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cu)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hu)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uu)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fu)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===du)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pu)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mu)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gu)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xu)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vu)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yu)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_u)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bu)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mu)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wu||n===Su||n===Eu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wu)return a===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Su)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Eu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tu||n===Au||n===Yl||n===Ru)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Au)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ru)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ya?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function fw(i,t){function e(m,v){m.matrixAutoUpdate===!0&&m.updateMatrix(),v.value.copy(m.matrix)}function n(m,v){v.color.getRGB(m.fogColor.value,Hd(i)),v.isFog?(m.fogNear.value=v.near,m.fogFar.value=v.far):v.isFogExp2&&(m.fogDensity.value=v.density)}function s(m,v,b,E,T){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(m,v):v.isMeshLambertMaterial?(r(m,v),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(m,v),u(m,v)):v.isMeshPhongMaterial?(r(m,v),h(m,v),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(m,v),f(m,v),v.isMeshPhysicalMaterial&&d(m,v,T)):v.isMeshMatcapMaterial?(r(m,v),x(m,v)):v.isMeshDepthMaterial?r(m,v):v.isMeshDistanceMaterial?(r(m,v),p(m,v)):v.isMeshNormalMaterial?r(m,v):v.isLineBasicMaterial?(a(m,v),v.isLineDashedMaterial&&o(m,v)):v.isPointsMaterial?l(m,v,b,E):v.isSpriteMaterial?c(m,v):v.isShadowMaterial?(m.color.value.copy(v.color),m.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(m,v){m.opacity.value=v.opacity,v.color&&m.diffuse.value.copy(v.color),v.emissive&&m.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(m.map.value=v.map,e(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,e(v.alphaMap,m.alphaMapTransform)),v.bumpMap&&(m.bumpMap.value=v.bumpMap,e(v.bumpMap,m.bumpMapTransform),m.bumpScale.value=v.bumpScale,v.side===vi&&(m.bumpScale.value*=-1)),v.normalMap&&(m.normalMap.value=v.normalMap,e(v.normalMap,m.normalMapTransform),m.normalScale.value.copy(v.normalScale),v.side===vi&&m.normalScale.value.negate()),v.displacementMap&&(m.displacementMap.value=v.displacementMap,e(v.displacementMap,m.displacementMapTransform),m.displacementScale.value=v.displacementScale,m.displacementBias.value=v.displacementBias),v.emissiveMap&&(m.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,m.emissiveMapTransform)),v.specularMap&&(m.specularMap.value=v.specularMap,e(v.specularMap,m.specularMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest);let b=t.get(v),E=b.envMap,T=b.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(uw.makeRotationFromEuler(T)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(zg),m.reflectivity.value=v.reflectivity,m.ior.value=v.ior,m.refractionRatio.value=v.refractionRatio),v.lightMap&&(m.lightMap.value=v.lightMap,m.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,m.lightMapTransform)),v.aoMap&&(m.aoMap.value=v.aoMap,m.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,m.aoMapTransform))}function a(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,v.map&&(m.map.value=v.map,e(v.map,m.mapTransform))}function o(m,v){m.dashSize.value=v.dashSize,m.totalSize.value=v.dashSize+v.gapSize,m.scale.value=v.scale}function l(m,v,b,E){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.size.value=v.size*b,m.scale.value=E*.5,v.map&&(m.map.value=v.map,e(v.map,m.uvTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,e(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function c(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.rotation.value=v.rotation,v.map&&(m.map.value=v.map,e(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,e(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function h(m,v){m.specular.value.copy(v.specular),m.shininess.value=Math.max(v.shininess,1e-4)}function u(m,v){v.gradientMap&&(m.gradientMap.value=v.gradientMap)}function f(m,v){m.metalness.value=v.metalness,v.metalnessMap&&(m.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,m.metalnessMapTransform)),m.roughness.value=v.roughness,v.roughnessMap&&(m.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,m.roughnessMapTransform)),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)}function d(m,v,b){m.ior.value=v.ior,v.diffuseRoughness>0&&(m.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=v.diffuseRoughnessMap,e(v.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),v.sheen>0&&(m.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),m.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(m.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,m.sheenColorMapTransform)),v.sheenRoughnessMap&&(m.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,m.sheenRoughnessMapTransform))),v.clearcoat>0&&(m.clearcoat.value=v.clearcoat,m.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(m.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,m.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(m.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===vi&&m.clearcoatNormalScale.value.negate())),v.dispersion>0&&(m.dispersion.value=v.dispersion),v.retroreflectivity>0&&(m.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(m.iridescence.value=v.iridescence,m.iridescenceIOR.value=v.iridescenceIOR,m.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(m.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,m.iridescenceMapTransform)),v.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),v.transmission>0&&(m.transmission.value=v.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),v.transmissionMap&&(m.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,m.transmissionMapTransform)),m.thickness.value=v.thickness,v.thicknessMap&&(m.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=v.attenuationDistance,m.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(m.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(m.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=v.specularIntensity,m.specularColor.value.copy(v.specularColor),v.specularColorMap&&(m.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,m.specularColorMapTransform)),v.specularIntensityMap&&(m.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,v){v.matcap&&(m.matcap.value=v.matcap)}function p(m,v){let b=t.get(v).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dw(i,t,e,n){let s={},r={};function a(b,E){let T=E.program;n.uniformBlockBinding(b,T,s[b.id])}function o(b,E){let T=s[b.id];T===void 0&&(x(b),T=l(b),s[b.id]=T,b.addEventListener("dispose",m));let I=E.program;n.updateUBOMapping(b,I);let A=t.render.frame;r[b.id]!==A&&(c(b),r[b.id]=A)}function l(b){let E=i.createBuffer(),T=b.__size,I=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,T,I),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(b){let E=s[b.id],T=b.uniforms,I=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let A=0,y=T.length;A<y;A++){let M=T[A];if(Array.isArray(M))for(let z=0,U=M.length;z<U;z++)h(M[z],A,z,I);else h(M,A,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,E,T,I){if(f(b,E,T,I)===!0){let A=b.__offset,y=b.value;if(Array.isArray(y)){let M=0;for(let z=0;z<y.length;z++){let U=y[z],g=p(U,!0);u(U,b.__data,M),M+=g.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,b.__data)}}function u(b,E,T){typeof b=="number"||typeof b=="boolean"?E[T]=b:b.isMatrix3?(E[T]=b.elements[0],E[T+1]=b.elements[1],E[T+2]=b.elements[2],E[T+3]=0,E[T+4]=b.elements[3],E[T+5]=b.elements[4],E[T+6]=b.elements[5],E[T+7]=0,E[T+8]=b.elements[6],E[T+9]=b.elements[7],E[T+10]=b.elements[8],E[T+11]=0):ArrayBuffer.isView(b)?E.set(b.subarray(0,E.length-T),T):b.toArray(E,T)}function f(b,E,T,I){let A=b.value,y=E+"_"+T;if(Array.isArray(A)){I[y]===void 0&&(I[y]=[]);let M=I[y],z=!1;for(let U=0;U<A.length;U++)d(A[U],M,U)===!0&&(z=!0);return z}return d(A,I,y)}function d(b,E,T){if(E[T]===void 0)return typeof b=="number"||typeof b=="boolean"?E[T]=b:ArrayBuffer.isView(b)?E[T]=b.slice():E[T]=b.clone(),!0;{let I=E[T];if(typeof b=="number"||typeof b=="boolean"){if(I!==b)return E[T]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(I.equals(b)===!1)return I.copy(b),!0}}return!1}function x(b){let E=b.uniforms,T=0,I=16;for(let y=0,M=E.length;y<M;y++){let z=Array.isArray(E[y])?E[y]:[E[y]];for(let U=0,g=z.length;U<g;U++){let _=z[U],R=Array.isArray(_.value)?_.value:[_.value],C=Array.isArray(E[y])||Array.isArray(_.value),G=T;for(let D=0,S=R.length;D<S;D++){let w=R[D],P=p(w,C),k=T%I,B=k%P.boundary,H=k+B;T+=B,H!==0&&I-H<P.storage&&(T+=I-H),D===0&&(G=T),T+=P.storage}let X=_.type==="int"?Int32Array:_.type==="uint"?Uint32Array:Float32Array;_.__data=new X((T-G)/Float32Array.BYTES_PER_ELEMENT),_.__offset=G}}let A=T%I;return A>0&&(T+=I-A),b.__size=T,b.__cache={},this}function p(b,E){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=16,T.storage=48):b.isMatrix4?(T.boundary=16,T.storage=64):b.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(T.boundary=16,T.storage=b.byteLength):se("WebGLRenderer: Unsupported uniform value type.",b),E===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(b){let E=b.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function v(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:v}}function mw(){return Hs===null&&(Hs=new Rn(pw,16,16,Os,dn),Hs.name="DFG_LUT",Hs.minFilter=je,Hs.magFilter=je,Hs.wrapS=Ls,Hs.wrapT=Ls,Hs.generateMipmaps=!1,Hs.needsUpdate=!0),Hs}var Ly,Dy,ky,zy,Ny,Fy,Uy,Oy,By,Hy,Gy,Vy,Wy,qy,Xy,Yy,$y,Zy,Ky,Jy,jy,Qy,t2,e2,n2,i2,s2,r2,a2,o2,l2,c2,h2,u2,f2,d2,p2,m2,g2,x2,v2,y2,_2,b2,M2,w2,S2,E2,T2,A2,R2,C2,P2,I2,L2,D2,k2,z2,N2,F2,U2,O2,B2,H2,G2,V2,W2,q2,X2,Y2,$2,Z2,K2,J2,j2,Q2,t_,e_,n_,i_,s_,r_,a_,o_,l_,c_,h_,u_,f_,d_,p_,m_,g_,x_,v_,y_,__,b_,M_,w_,S_,E_,T_,A_,R_,C_,P_,I_,L_,D_,k_,z_,N_,F_,U_,O_,B_,H_,G_,V_,W_,q_,X_,Y_,$_,Z_,K_,J_,j_,Q_,tb,eb,nb,ib,sb,rb,ab,ob,lb,cb,hb,De,Vt,Gs,Pu,ub,Tg,Ql,sg,xb,vb,Ag,Rg,yb,_b,bb,Lu,Lb,Cg,Pg,Ig,Lg,Dg,kg,lg,cg,hg,ug,fg,$d,Zd,Kd,Xd,Mo,bM,MM,mg,TM,Iu,LM,kM,NM,UM,BM,VM,jd,Qd,JM,ew,nw,iw,sw,Sg,Jl,Yd,cw,hw,tp,ep,uw,zg,pw,Hs,tc,on=Gn(()=>{qd();qd();Ly=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dy=`#ifdef USE_ALPHAHASH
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
#endif`,ky=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ny=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uy=`#ifdef USE_AOMAP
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
#endif`,Oy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,By=`#ifdef USE_BATCHING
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
#endif`,Hy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qy=`#ifdef USE_IRIDESCENCE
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
#endif`,Xy=`#ifdef USE_BUMPMAP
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
#endif`,Yy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$y=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ky=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,t2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,e2=`#define PI 3.141592653589793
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
} // validated`,n2=`vec3 transformedNormal = objectNormal;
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
#endif`,i2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o2="gl_FragColor = linearToOutputTexel( gl_FragColor );",l2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c2=`#ifdef USE_ENVMAP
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
#endif`,h2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,u2=`#ifdef USE_ENVMAP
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
#endif`,f2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d2=`#ifdef USE_ENVMAP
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
#endif`,p2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,x2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v2=`#ifdef USE_GRADIENTMAP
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
}`,y2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,M2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,w2=`#ifdef USE_ENVMAP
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
#endif`,S2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R2=`PhysicalMaterial material;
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
#endif`,C2=`uniform sampler2D dfgLUT;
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
}`,P2=`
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
#endif`,I2=`#if defined( RE_IndirectDiffuse )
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
#endif`,L2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,z2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H2=`#if defined( USE_POINTS_UV )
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
#endif`,G2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q2=`#if defined( USE_MORPHCOLORS )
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
#endif`,X2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y2=`#ifdef USE_MORPHTARGETS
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
#endif`,$2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,K2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,J2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,t_=`#ifdef USE_NORMALMAP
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
#endif`,e_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g_=`float getShadowMask() {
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
}`,x_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v_=`#ifdef USE_SKINNING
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
#endif`,y_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,__=`#ifdef USE_SKINNING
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
#endif`,b_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E_=`#ifdef USE_TRANSMISSION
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
#endif`,T_=`#ifdef USE_TRANSMISSION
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
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L_=`uniform sampler2D t2D;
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
}`,D_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k_=`uniform float backgroundBlurriness;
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F_=`#include <common>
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
}`,U_=`#if DEPTH_PACKING == 3200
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
}`,O_=`#define DISTANCE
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
}`,B_=`#define DISTANCE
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
}`,H_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V_=`uniform float scale;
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
}`,W_=`uniform vec3 diffuse;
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
}`,q_=`#include <common>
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
}`,X_=`uniform vec3 diffuse;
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
}`,Y_=`#define LAMBERT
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
}`,$_=`#define LAMBERT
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
}`,Z_=`#define MATCAP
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
}`,K_=`#define MATCAP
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
}`,J_=`#define NORMAL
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
}`,j_=`#define NORMAL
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
}`,Q_=`#define PHONG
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
}`,tb=`#define PHONG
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
}`,eb=`#define STANDARD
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
}`,nb=`#define STANDARD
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
}`,ib=`#define TOON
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
}`,sb=`#define TOON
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
}`,rb=`uniform float size;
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
}`,ab=`uniform vec3 diffuse;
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
}`,ob=`#include <common>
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
}`,lb=`uniform vec3 color;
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
}`,cb=`uniform float rotation;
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
}`,hb=`uniform vec3 diffuse;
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
}`,De={alphahash_fragment:Ly,alphahash_pars_fragment:Dy,alphamap_fragment:ky,alphamap_pars_fragment:zy,alphatest_fragment:Ny,alphatest_pars_fragment:Fy,aomap_fragment:Uy,aomap_pars_fragment:Oy,batching_pars_vertex:By,batching_vertex:Hy,begin_vertex:Gy,beginnormal_vertex:Vy,bsdfs:Wy,iridescence_fragment:qy,bumpmap_pars_fragment:Xy,clipping_planes_fragment:Yy,clipping_planes_pars_fragment:$y,clipping_planes_pars_vertex:Zy,clipping_planes_vertex:Ky,color_fragment:Jy,color_pars_fragment:jy,color_pars_vertex:Qy,color_vertex:t2,common:e2,defaultnormal_vertex:n2,displacementmap_pars_vertex:i2,displacementmap_vertex:s2,emissivemap_fragment:r2,emissivemap_pars_fragment:a2,colorspace_fragment:o2,colorspace_pars_fragment:l2,envmap_fragment:c2,envmap_common_pars_fragment:h2,envmap_pars_fragment:u2,envmap_pars_vertex:f2,envmap_physical_pars_fragment:w2,envmap_vertex:d2,fog_vertex:p2,fog_pars_vertex:m2,fog_fragment:g2,fog_pars_fragment:x2,gradientmap_pars_fragment:v2,lightmap_pars_fragment:y2,lights_lambert_fragment:_2,lights_lambert_pars_fragment:b2,lights_pars_begin:M2,lights_toon_fragment:S2,lights_toon_pars_fragment:E2,lights_phong_fragment:T2,lights_phong_pars_fragment:A2,lights_physical_fragment:R2,lights_physical_pars_fragment:C2,lights_fragment_begin:P2,lights_fragment_maps:I2,lights_fragment_end:L2,lightprobes_pars_fragment:D2,logdepthbuf_fragment:k2,logdepthbuf_pars_fragment:z2,logdepthbuf_pars_vertex:N2,logdepthbuf_vertex:F2,map_fragment:U2,map_pars_fragment:O2,map_particle_fragment:B2,map_particle_pars_fragment:H2,metalnessmap_fragment:G2,metalnessmap_pars_fragment:V2,morphinstance_vertex:W2,morphcolor_vertex:q2,morphnormal_vertex:X2,morphtarget_pars_vertex:Y2,morphtarget_vertex:$2,normal_fragment_begin:Z2,normal_fragment_maps:K2,normal_pars_fragment:J2,normal_pars_vertex:j2,normal_vertex:Q2,normalmap_pars_fragment:t_,clearcoat_normal_fragment_begin:e_,clearcoat_normal_fragment_maps:n_,clearcoat_pars_fragment:i_,iridescence_pars_fragment:s_,opaque_fragment:r_,packing:a_,premultiplied_alpha_fragment:o_,project_vertex:l_,dithering_fragment:c_,dithering_pars_fragment:h_,roughnessmap_fragment:u_,roughnessmap_pars_fragment:f_,shadowmap_pars_fragment:d_,shadowmap_pars_vertex:p_,shadowmap_vertex:m_,shadowmask_pars_fragment:g_,skinbase_vertex:x_,skinning_pars_vertex:v_,skinning_vertex:y_,skinnormal_vertex:__,specularmap_fragment:b_,specularmap_pars_fragment:M_,tonemapping_fragment:w_,tonemapping_pars_fragment:S_,transmission_fragment:E_,transmission_pars_fragment:T_,uv_pars_fragment:A_,uv_pars_vertex:R_,uv_vertex:C_,worldpos_vertex:P_,background_vert:I_,background_frag:L_,backgroundCube_vert:D_,backgroundCube_frag:k_,cube_vert:z_,cube_frag:N_,depth_vert:F_,depth_frag:U_,distance_vert:O_,distance_frag:B_,equirect_vert:H_,equirect_frag:G_,linedashed_vert:V_,linedashed_frag:W_,meshbasic_vert:q_,meshbasic_frag:X_,meshlambert_vert:Y_,meshlambert_frag:$_,meshmatcap_vert:Z_,meshmatcap_frag:K_,meshnormal_vert:J_,meshnormal_frag:j_,meshphong_vert:Q_,meshphong_frag:tb,meshphysical_vert:eb,meshphysical_frag:nb,meshtoon_vert:ib,meshtoon_frag:sb,points_vert:rb,points_frag:ab,shadow_vert:ob,shadow_frag:lb,sprite_vert:cb,sprite_frag:hb},Vt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Gs={basic:{uniforms:ci([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:ci([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:ci([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:ci([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:ci([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:ci([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:ci([Vt.points,Vt.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:ci([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:ci([Vt.common,Vt.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:ci([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:ci([Vt.sprite,Vt.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distance:{uniforms:ci([Vt.common,Vt.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distance_vert,fragmentShader:De.distance_frag},shadow:{uniforms:ci([Vt.lights,Vt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};Gs.physical={uniforms:ci([Gs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};Pu={r:0,b:0,g:0},ub=new oe,Tg=new ce;Tg.set(-1,0,0,0,1,0,0,0,1);Ql=class extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Al(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ur(5,5,5),r=new we({name:"CubemapFromEquirect",uniforms:_a(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vi,blending:pr});r.uniforms.tEquirect.value=e;let a=new Ie(s,r),o=e.minFilter;return e.minFilter===Ui&&(e.minFilter=je),new vo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},sg=256,xb=3,vb=20,Ag=256,Rg=16,yb=3,_b=new Q,bb=new Ft,Lu=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new vo(1,10,null),this._boxMesh=new Ie(new ur(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=_b}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,x=l.autoClearStencil,p=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,p===null&&(t.background=l.getClearColor(bb));let m=new vo(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=x,t.background=p,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=og(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ag(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(sg,$m(t))}_fromTexture(t,e){t.mapping===va||t.mapping===_o?this._setSize(t.image.length===0?sg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=rg(t,!1,!1),n=Math.log2(t)-xb;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rg(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===va||t.mapping===_o?(this._cubemapMaterial===null&&(this._cubemapMaterial=og()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ag()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Mb(),this._integrationMaterial=wb());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Rg);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-yb)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ag*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Sb());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};Lb={[Sd]:"LINEAR_TONE_MAPPING",[Ed]:"REINHARD_TONE_MAPPING",[Td]:"CINEON_TONE_MAPPING",[Ad]:"ACES_FILMIC_TONE_MAPPING",[Cd]:"AGX_TONE_MAPPING",[Pd]:"NEUTRAL_TONE_MAPPING",[Rd]:"CUSTOM_TONE_MAPPING"};Cg=new xi,Pg=new ds(1,1),Ig=new Rl(1),Lg=new _l,Dg=new Br,kg=new Al,lg=[],cg=[],hg=new Float32Array(16),ug=new Float32Array(9),fg=new Float32Array(4);$d=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Qb(e.type)}},Zd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yM(e.type)}},Kd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Xd=/(\w+)(\])?(\[|\.)?/g;Mo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);_M(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};bM=37297,MM=0;mg=new ce;TM={[Sd]:"Linear",[Ed]:"Reinhard",[Td]:"Cineon",[Ad]:"ACESFilmic",[Cd]:"AgX",[Pd]:"Neutral",[Rd]:"Custom"};Iu=new Q;LM=/^[ \t]*#include +<([\w\d./]+)>/gm;kM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;NM={[Wr]:"SHADOWMAP_TYPE_PCF",[yo]:"SHADOWMAP_TYPE_VSM"};UM={[_o]:"ENVMAP_MODE_REFRACTION"};BM={[Vh]:"ENVMAP_BLENDING_MULTIPLY",[Lm]:"ENVMAP_BLENDING_MIX",[Dm]:"ENVMAP_BLENDING_ADD"};VM=0,jd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Qd(t),e.set(t,n)),n}},Qd=class{constructor(t){this.id=VM++,this.code=t,this.usedTimes=0}};JM=0;ew=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nw=`uniform sampler2D shadow_pass;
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
}`,iw=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],sw=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],Sg=new oe,Jl=new Q,Yd=new Q;cw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hw=`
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

}`,tp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Cl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new we({vertexShader:cw,fragmentShader:hw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new ma(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ep=class extends Ds{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,x=null,p=typeof XRWebGLBinding<"u",m=new tp,v={},b=e.getContextAttributes(),E=null,T=null,I=[],A=[],y=new ee,M=null,z=null,U=new Wn;U.viewport=new Ve;let g=new Wn;g.viewport=new Ve;let _=[U,g],R=new Gh,C=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let $=I[F];return $===void 0&&($=new lo,I[F]=$),$.getTargetRaySpace()},this.getControllerGrip=function(F){let $=I[F];return $===void 0&&($=new lo,I[F]=$),$.getGripSpace()},this.getHand=function(F){let $=I[F];return $===void 0&&($=new lo,I[F]=$),$.getHandSpace()};function X(F){let $=A.indexOf(F.inputSource);if($===-1)return;let O=I[$];O!==void 0&&(O.update(F.inputSource,F.frame,c||a),O.dispatchEvent({type:F.type,data:F.inputSource}))}function D(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",S);for(let F=0;F<I.length;F++){let $=A[F];$!==null&&(A[F]=null,I[F].disconnect($))}C=null,G=null,m.reset();for(let F in v)delete v[F];if(t.setRenderTarget(E),d=null,f=null,u=null,s=null,T=null,H.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(y.width,y.height,!1),z!==null){let F=z.camera;F.fov=z.fov,F.zoom=z.zoom,F.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&p&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",D),s.addEventListener("inputsourceschange",S),b.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(y),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let O=null,Y=null,q=null;b.depth&&(q=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,O=b.stencil?mr:cr,Y=b.stencil?ya:Oi);let Z={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Z),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),T=new an(f.textureWidth,f.textureHeight,{format:yi,type:Qn,depthTexture:new ds(f.textureWidth,f.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let O={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,O),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new an(d.framebufferWidth,d.framebufferHeight,{format:yi,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),H.setContext(s),H.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function S(F){for(let $=0;$<F.removed.length;$++){let O=F.removed[$],Y=A.indexOf(O);Y>=0&&(A[Y]=null,I[Y].disconnect(O))}for(let $=0;$<F.added.length;$++){let O=F.added[$],Y=A.indexOf(O);if(Y===-1){for(let Z=0;Z<I.length;Z++)if(Z>=A.length){A.push(O),Y=Z;break}else if(A[Z]===null){A[Z]=O,Y=Z;break}if(Y===-1)break}let q=I[Y];q&&q.connect(O)}}function w(F,$){$===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices($.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let $=F.near,O=F.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(O=m.depthFar)),R.near=g.near=U.near=$,R.far=g.far=U.far=O,(C!==R.near||G!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),C=R.near,G=R.far),R.layers.mask=F.layers.mask|6,U.layers.mask=R.layers.mask&-5,g.layers.mask=R.layers.mask&-3;let Y=F.parent,q=R.cameras;w(R,Y);for(let Z=0;Z<q.length;Z++)w(q[Z],Y);R.projectionMatrix.copy(U.projectionMatrix),R.projectionMatrixInverse.copy(U.projectionMatrixInverse),z===null&&F.isPerspectiveCamera&&(z={camera:F,fov:F.fov,zoom:F.zoom}),P(F,R,Y)};function P(F,$,O){O===null?F.matrix.copy($.matrixWorld):(F.matrix.copy(O.matrixWorld),F.matrix.invert(),F.matrix.multiply($.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy($.projectionMatrix),F.projectionMatrixInverse.copy($.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=yh*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(F){l=F,f!==null&&(f.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(F){return v[F]};let k=null;function B(F,$){if(h=$.getViewerPose(c||a),x=$,h!==null){let O=h.views;d!==null&&(t.setRenderTargetFramebuffer(T,d.framebuffer),t.setRenderTarget(T));let Y=!1;O.length!==R.cameras.length&&(R.cameras.length=0,Y=!0);for(let J=0;J<O.length;J++){let ot=O[J],xt=null;if(d!==null)xt=d.getViewport(ot);else{let bt=u.getViewSubImage(f,ot);xt=bt.viewport,J===0&&(t.setRenderTargetTextures(T,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(T))}let st=_[J];st===void 0&&(st=new Wn,st.layers.enable(J),st.viewport=new Ve,_[J]=st),st.matrix.fromArray(ot.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(ot.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(xt.x,xt.y,xt.width,xt.height),J===0&&(R.matrix.copy(st.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Y===!0&&R.cameras.push(st)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&p){u=n.getBinding();let J=u.getDepthInformation(O[0]);J&&J.isValid&&J.texture&&m.init(J,s.renderState)}if(q&&q.includes("camera-access")&&p){t.state.unbindTexture(),u=n.getBinding();for(let J=0;J<O.length;J++){let ot=O[J].camera;if(ot){let xt=v[ot];xt||(xt=new Cl,v[ot]=xt);let st=u.getCameraImage(ot);xt.sourceTexture=st}}}}for(let O=0;O<I.length;O++){let Y=A[O],q=I[O];Y!==null&&q!==void 0&&q.update(Y,$,c||a)}k&&k(F,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),x=null}let H=new Eg;H.setAnimationLoop(B),this.setAnimationLoop=function(F){k=F},this.dispose=function(){}}},uw=new oe,zg=new ce;zg.set(-1,0,0,0,1,0,0,0,1);pw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hs=null;tc=class{constructor(t={}){let{canvas:e=Wm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Qn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let p=d,m=new Set([jh,Jh,Kh]),v=new Set([Qn,Oi,bo,ya,$h,Zh]),b=new Uint32Array(4),E=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]},I=null,A=null,y=[],M=[],z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Us,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,g=!1,_=null,R=null,C=null,G=null;this._outputColorSpace=ki;let X=0,D=0,S=null,w=-1,P=null,k=new Ve,B=new Ve,H=null,F=new Ft(0),$=0,O=e.width,Y=e.height,q=1,Z=null,rt=null,J=new Ve(0,0,O,Y),ot=new Ve(0,0,O,Y),xt=!1,st=new Ns,bt=new wh,mt=!1,Et=!1,pt=new oe,zt=new Q,kt=new Ve,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Se(){return S===null?q:1}let tt=n;function Ae(N,j){return e.getContext(N,j)}let he,le,Ct,Pt,Mt,Tt,V,L,et,vt,ct,ut,St,ht,dt,It,K,gt,ft,Nt,Lt,Ot,Zt;try{let N={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",pe,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),tt===null){let j="webgl2";if(tt=Ae(j,N),tt===null)throw Ae(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(N){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",pe,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),Me("WebGLRenderer: "+N.message),N}function de(){he=new Tb(tt),he.init(),Lt=new lw(tt,he),le=new mb(tt,he,t,Lt),Ct=new aw(tt,he),le.reversedDepthBuffer&&f&&Ct.buffers.depth.setReversed(!0),R=tt.createFramebuffer(),C=tt.createFramebuffer(),G=tt.createFramebuffer(),Pt=new Cb(tt),Mt=new XM,Tt=new ow(tt,he,Ct,Mt,le,Lt,Pt),V=new Eb(U),L=new Iy(tt),Ot=new db(tt,L),et=new Ab(tt,L,Pt,Ot),vt=new Ib(tt,et,L,Ot,Pt),gt=new Pb(tt,le,Tt),dt=new gb(Mt),ct=new qM(U,V,he,le,Ot,dt),ut=new fw(U,Mt),St=new $M,ht=new tw(he),K=new fb(U,V,Ct,vt,x,l),It=new rw(U,vt,le),Zt=new dw(tt,Pt,le,Ct),ft=new pb(tt,he,Pt),Nt=new Rb(tt,he,Pt),Pt.programs=ct.programs,U.capabilities=le,U.extensions=he,U.properties=Mt,U.renderLists=St,U.shadowMap=It,U.state=Ct,U.info=Pt}p!==Qn&&(z=new Db(p,e.width,e.height,o,s,r));let Dt=new ep(U,tt);this.xr=Dt,this.getContext=function(){return tt},this.getContextAttributes=function(){return tt.getContextAttributes()},this.forceContextLoss=function(){let N=he.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=he.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(N){N!==void 0&&(q=N,this.setSize(O,Y,!1))},this.getSize=function(N){return N.set(O,Y)},this.setSize=function(N,j,W=!0){if(Dt.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}O=N,Y=j,e.width=Math.floor(N*q),e.height=Math.floor(j*q),W===!0&&(e.style.width=N+"px",e.style.height=j+"px"),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,N,j)},this.getDrawingBufferSize=function(N){return N.set(O*q,Y*q).floor()},this.setDrawingBufferSize=function(N,j,W){O=N,Y=j,q=W,e.width=Math.floor(N*W),e.height=Math.floor(j*W),this.setViewport(0,0,N,j)},this.setEffects=function(N){if(p===Qn){Me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let j=0;j<N.length;j++)if(N[j].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(k)},this.getViewport=function(N){return N.copy(J)},this.setViewport=function(N,j,W,nt){N.isVector4?J.set(N.x,N.y,N.z,N.w):J.set(N,j,W,nt),Ct.viewport(k.copy(J).multiplyScalar(Se()).round())},this.getScissor=function(N){return N.copy(ot)},this.setScissor=function(N,j,W,nt){N.isVector4?ot.set(N.x,N.y,N.z,N.w):ot.set(N,j,W,nt),Ct.scissor(B.copy(ot).multiplyScalar(Se()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(N){Ct.setScissorTest(xt=N)},this.setOpaqueSort=function(N){Z=N},this.setTransparentSort=function(N){rt=N},this.getClearColor=function(N){return N.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(N=!0,j=!0,W=!0){let nt=0;if(N){let it=!1;if(S!==null){let wt=S.texture.format;it=m.has(wt)}if(it){let wt=S.texture.type,yt=v.has(wt),At=K.getClearColor(),Rt=K.getClearAlpha(),Ut=At.r,Yt=At.g,$t=At.b;yt?(b[0]=Ut,b[1]=Yt,b[2]=$t,b[3]=Rt,tt.clearBufferuiv(tt.COLOR,0,b)):(E[0]=Ut,E[1]=Yt,E[2]=$t,E[3]=Rt,tt.clearBufferiv(tt.COLOR,0,E))}else nt|=tt.COLOR_BUFFER_BIT}j&&(nt|=tt.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(nt|=tt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&tt.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),_=N},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",pe,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),K.dispose(),St.dispose(),ht.dispose(),Tt.dispose(),Mt.dispose(),V.dispose(),vt.dispose(),et.dispose(),Ot.dispose(),Zt.dispose(),ct.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",sl),Dt.removeEventListener("sessionend",Lc),Ps.stop()};function Jt(N){N.preventDefault(),yl("WebGLRenderer: Context Lost."),g=!0}function pe(){yl("WebGLRenderer: Context Restored."),g=!1;let N=Pt.autoReset,j=It.enabled,W=It.autoUpdate,nt=It.needsUpdate,it=It.type;de(),Pt.autoReset=N,It.enabled=j,It.autoUpdate=W,It.needsUpdate=nt,It.type=it}function Bt(N){Me("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function me(N){let j=N.target;j.removeEventListener("dispose",me),qe(j)}function qe(N){Sn(N),Mt.remove(N)}function Sn(N){let j=Mt.get(N).programs;j!==void 0&&(j.forEach(function(W){ct.releaseProgram(W)}),N.isShaderMaterial&&ct.releaseShaderCache(N))}this.renderBufferDirect=function(N,j,W,nt,it,wt){j===null&&(j=Qt);let yt=it.isMesh&&it.matrixWorld.determinantAffine()<0,At=ie(N,j,W,nt,it);Ct.setMaterial(nt,yt);let Rt=W.index,Ut=1;if(nt.wireframe===!0){if(Rt=et.getWireframeAttribute(W),Rt===void 0)return;Ut=2}let Yt=W.drawRange,$t=W.attributes.position,Ht=Yt.start*Ut,te=(Yt.start+Yt.count)*Ut;wt!==null&&(Ht=Math.max(Ht,wt.start*Ut),te=Math.min(te,(wt.start+wt.count)*Ut)),Rt!==null?(Ht=Math.max(Ht,0),te=Math.min(te,Rt.count)):$t!=null&&(Ht=Math.max(Ht,0),te=Math.min(te,$t.count));let Ye=te-Ht;if(Ye<0||Ye===1/0)return;Ot.setup(it,nt,At,W,Rt);let Te,Ue=ft;if(Rt!==null&&(Te=L.get(Rt),Ue=Nt,Ue.setIndex(Te)),it.isMesh)nt.wireframe===!0?(Ct.setLineWidth(nt.wireframeLinewidth*Se()),Ue.setMode(tt.LINES)):Ue.setMode(tt.TRIANGLES);else if(it.isLine){let cn=nt.linewidth;cn===void 0&&(cn=1),Ct.setLineWidth(cn*Se()),it.isLineSegments?Ue.setMode(tt.LINES):it.isLineLoop?Ue.setMode(tt.LINE_LOOP):Ue.setMode(tt.LINE_STRIP)}else it.isPoints?Ue.setMode(tt.POINTS):it.isSprite&&Ue.setMode(tt.TRIANGLES);if(it.isBatchedMesh)if(he.get("WEBGL_multi_draw"))Ue.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let cn=it._multiDrawStarts,Gt=it._multiDrawCounts,nn=it._multiDrawCount,ve=Rt?L.get(Rt).bytesPerElement:1,En=Mt.get(nt).currentProgram.getUniforms();for(let Ze=0;Ze<nn;Ze++)En.setValue(tt,"_gl_DrawID",Ze),Ue.render(cn[Ze]/ve,Gt[Ze])}else if(it.isInstancedMesh)Ue.renderInstances(Ht,Ye,it.count);else if(W.isInstancedBufferGeometry){let cn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Gt=Math.min(W.instanceCount,cn);Ue.renderInstances(Ht,Ye,Gt)}else Ue.render(Ht,Ye)};function tr(N,j,W,nt){_!==null&&N.isNodeMaterial&&_.setObject(nt,N),mt===!0&&dt.setState(N,W,!1),N.transparent===!0&&N.side===tn&&N.forceSinglePass===!1?(N.side=vi,N.needsUpdate=!0,aa(N,j,nt),N.side=qr,N.needsUpdate=!0,aa(N,j,nt),N.side=tn):aa(N,j,nt)}this.compile=function(N,j,W=null){W===null&&(W=N),_!==null&&_.renderStart(N,j,W),A=ht.get(W),A.init(j),M.push(A),W.traverseVisible(function(it){it.isLight&&it.layers.test(j.layers)&&(A.pushLight(it),it.castShadow&&A.pushShadow(it))}),N!==W&&N.traverseVisible(function(it){it.isLight&&it.layers.test(j.layers)&&(A.pushLight(it),it.castShadow&&A.pushShadow(it))}),A.setupLights(),_!==null&&_.updateLights(A.state.lightsArray),Et=this.localClippingEnabled,mt=dt.init(this.clippingPlanes,Et),mt===!0&&dt.setGlobalState(this.clippingPlanes,j),_!==null&&It.render(A.state.shadowsArray,W,j);let nt=new Set;return N.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let wt=it.material;if(wt)if(Array.isArray(wt))for(let yt=0;yt<wt.length;yt++){let At=wt[yt];tr(At,W,j,it),nt.add(At)}else tr(wt,W,j,it),nt.add(wt)}),A=M.pop(),_!==null&&_.renderEnd(),nt},this.compileAsync=function(N,j,W=null){let nt=this.compile(N,j,W);return new Promise(it=>{function wt(){if(nt.forEach(function(yt){let Rt=Mt.get(yt).currentProgram;(Rt===void 0||Rt.isReady())&&nt.delete(yt)}),nt.size===0){it(N);return}setTimeout(wt,10)}he.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Oa=null;function il(N){Oa&&Oa(N)}function sl(){Ps.stop()}function Lc(){Ps.start()}let Ps=new Eg;Ps.setAnimationLoop(il),typeof self<"u"&&Ps.setContext(self),this.setAnimationLoop=function(N){Oa=N,Dt.setAnimationLoop(N),N===null?Ps.stop():Ps.start()},Dt.addEventListener("sessionstart",sl),Dt.addEventListener("sessionend",Lc),this.render=function(N,j){if(j!==void 0&&j.isCamera!==!0){Me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(g===!0)return;_!==null&&_.renderStart(N,j);let W=Dt.enabled===!0&&Dt.isPresenting===!0,nt=z!==null&&(S===null||W)&&z.begin(U,S);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(j),j=Dt.getCamera()),N.isScene===!0&&N.onBeforeRender(U,N,j,S),A=ht.get(N,M.length),A.init(j),A.state.textureUnits=Tt.getTextureUnits(),M.push(A),pt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?bt.setFromArrayCamera(j):st.setFromProjectionMatrix(pt,Yi,j.reversedDepth),Et=this.localClippingEnabled,mt=dt.init(this.clippingPlanes,Et),I=St.get(N,y.length),I.init(),y.push(I),this.info.render.frame++,Dt.enabled===!0&&Dt.isPresenting===!0){let yt=U.xr.getDepthSensingMesh();yt!==null&&er(yt,j,-1/0,U.sortObjects)}er(N,j,0,U.sortObjects),I.finish(),_!==null&&_.updateLights(A.state.lightsArray),U.sortObjects===!0&&I.sort(Z,rt),Pe=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,Pe&&K.addToRenderList(I,N),this.info.autoReset===!0&&this.info.reset(),mt===!0&&dt.beginShadows();let it=A.state.shadowsArray;if(It.render(it,N,j),mt===!0&&dt.endShadows(),(nt&&z.hasRenderPass())===!1){let yt=I.opaque,At=I.transmissive;if(A.setupLights(),j.isArrayCamera){let Rt=j.cameras;if(At.length>0)for(let Ut=0,Yt=Rt.length;Ut<Yt;Ut++){let $t=Rt[Ut];kc(yt,At,N,$t)}Pe&&K.render(N);for(let Ut=0,Yt=Rt.length;Ut<Yt;Ut++){let $t=Rt[Ut];Dc(I,N,$t,$t.viewport)}}else At.length>0&&kc(yt,At,N,j),Pe&&K.render(N),Dc(I,N,j)}S!==null&&D===0&&(Tt.updateMultisampleRenderTarget(S),Tt.updateRenderTargetMipmap(S)),nt&&z.end(U),N.isScene===!0&&N.onAfterRender(U,N,j),Ot.resetDefaultState(),w=-1,P=null,M.pop(),M.length>0?(A=M[M.length-1],Tt.setTextureUnits(A.state.textureUnits),mt===!0&&dt.setGlobalState(U.clippingPlanes,A.state.camera)):A=null,y.pop(),y.length>0?I=y[y.length-1]:I=null,_!==null&&_.renderEnd()};function er(N,j,W,nt){if(N.visible===!1)return;if(N.layers.test(j.layers)){if(N.isGroup)W=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(j);else if(N.isLight)A.pushLight(N),N.castShadow&&A.pushShadow(N);else if(N.isSprite){let yt=j.isArrayCamera?bt:st;if(!N.frustumCulled||N.intersectsFrustum(yt)){nt&&kt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(pt);let At=vt.update(N),Rt=N.material;Rt.visible&&I.push(N,At,Rt,W,kt.z,null,j)}}else if(N.isMesh||N.isLine||N.isPoints){let yt=j.isArrayCamera?bt:st;if(!N.frustumCulled||N.intersectsFrustum(yt)){let At=vt.update(N),Rt=N.material;if(nt&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),kt.copy(N.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),kt.copy(At.boundingSphere.center)),kt.applyMatrix4(N.matrixWorld).applyMatrix4(pt)),Array.isArray(Rt)){let Ut=At.groups;for(let Yt=0,$t=Ut.length;Yt<$t;Yt++){let Ht=Ut[Yt],te=Rt[Ht.materialIndex];te&&te.visible&&I.push(N,At,te,W,kt.z,Ht,j)}}else Rt.visible&&I.push(N,At,Rt,W,kt.z,null,j)}}}let wt=N.children;for(let yt=0,At=wt.length;yt<At;yt++)er(wt[yt],j,W,nt)}function Dc(N,j,W,nt){let{opaque:it,transmissive:wt,transparent:yt}=N;A.setupLightsView(W),mt===!0&&dt.setGlobalState(U.clippingPlanes,W),nt&&Ct.viewport(k.copy(nt)),it.length>0&&jn(it,j,W),wt.length>0&&jn(wt,j,W),yt.length>0&&jn(yt,j,W),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function kc(N,j,W,nt){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[nt.id]===void 0){let Ht=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[nt.id]=new an(1,1,{generateMipmaps:!0,type:Ht?dn:Qn,minFilter:Ui,samples:Math.max(4,le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:He.workingColorSpace})}let wt=A.state.transmissionRenderTarget[nt.id],yt=nt.viewport||k;wt.setSize(yt.z*U.transmissionResolutionScale,yt.w*U.transmissionResolutionScale);let At=U.getRenderTarget(),Rt=U.getActiveCubeFace(),Ut=U.getActiveMipmapLevel();U.setRenderTarget(wt),U.getClearColor(F),$=U.getClearAlpha(),$<1&&U.setClearColor(16777215,.5),U.clear(),Pe&&K.render(W);let Yt=U.toneMapping;U.toneMapping=Us;let $t=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),A.setupLightsView(nt),mt===!0&&dt.setGlobalState(U.clippingPlanes,nt),jn(N,W,nt),Tt.updateMultisampleRenderTarget(wt),Tt.updateRenderTargetMipmap(wt),he.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let te=0,Ye=j.length;te<Ye;te++){let Te=j[te],{object:Ue,geometry:cn,material:Gt,group:nn}=Te;if(Gt.side===tn&&Ue.layers.test(nt.layers)){let ve=Gt.side;Gt.side=vi,Gt.needsUpdate=!0,zc(Ue,W,nt,cn,Gt,nn),Gt.side=ve,Gt.needsUpdate=!0,Ht=!0}}Ht===!0&&(Tt.updateMultisampleRenderTarget(wt),Tt.updateRenderTargetMipmap(wt))}U.setRenderTarget(At,Rt,Ut),U.setClearColor(F,$),$t!==void 0&&(nt.viewport=$t),U.toneMapping=Yt}function jn(N,j,W){let nt=j.isScene===!0?j.overrideMaterial:null;for(let it=0,wt=N.length;it<wt;it++){let yt=N[it],{object:At,geometry:Rt,group:Ut}=yt,Yt=yt.material;Yt.allowOverride===!0&&nt!==null&&(Yt=nt),At.layers.test(W.layers)&&zc(At,j,W,Rt,Yt,Ut)}}function zc(N,j,W,nt,it,wt){_!==null&&it.isNodeMaterial&&_.setObject(N,it),N.onBeforeRender(U,j,W,nt,it,wt),N.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),it.onBeforeRender(U,j,W,nt,N,wt),it.transparent===!0&&it.side===tn&&it.forceSinglePass===!1?(it.side=vi,it.needsUpdate=!0,U.renderBufferDirect(W,j,nt,it,N,wt),it.side=qr,it.needsUpdate=!0,U.renderBufferDirect(W,j,nt,it,N,wt),it.side=tn):U.renderBufferDirect(W,j,nt,it,N,wt),N.onAfterRender(U,j,W,nt,it,wt)}function Nc(N){let j=0;for(let W of N)W.texture!==null&&j++;return j}function aa(N,j,W){j.isScene!==!0&&(j=Qt);let nt=Mt.get(N),it=A.state.lights,wt=A.state.shadowsArray,yt=it.state.version,At=ct.getParameters(N,it.state,wt,j,W,A.state.lightProbeGridArray),Rt=ct.getProgramCacheKey(At),Ut=nt.programs;nt.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?j.environment:null,nt.fog=j.fog;let Yt=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;nt.envMap=V.get(N.envMap||nt.environment,Yt),nt.envMapRotation=nt.environment!==null&&N.envMap===null?j.environmentRotation:N.envMapRotation,Ut===void 0&&(N.addEventListener("dispose",me),Ut=new Map,nt.programs=Ut,nt.programVariants=new Map);let $t=Ut.get(Rt);if($t!==void 0){if(nt.currentProgram===$t&&nt.lightsStateVersion===yt)return qt(N,At),$t}else At.uniforms=ct.getUniforms(N),_!==null&&N.isNodeMaterial&&_.build(N,W,At),N.onBeforeCompile(At,U),$t=ct.acquireProgram(At,Rt),Ut.set(Rt,$t),nt.uniforms=At.uniforms;let Ht=nt.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Ht.clippingPlanes=dt.uniform),qt(N,At),nt.needsLights=ge(N),nt.lightsStateVersion=yt,nt.needsLights&&(Ht.ambientLightColor.value=it.state.ambient,Ht.lightProbe.value=it.state.probe,Ht.sunLights.value=it.state.sun,Ht.sunLightShadows.value=it.state.sunShadow,Ht.directionalLights.value=it.state.directional,Ht.directionalLightShadows.value=it.state.directionalShadow,Ht.spotLights.value=it.state.spot,Ht.spotLightShadows.value=it.state.spotShadow,Ht.rectAreaLights.value=it.state.rectArea,Ht.ltc_1.value=it.state.rectAreaLTC1,Ht.ltc_2.value=it.state.rectAreaLTC2,Ht.pointLights.value=it.state.point,Ht.pointLightShadows.value=it.state.pointShadow,Ht.hemisphereLights.value=it.state.hemi,Ht.sunShadowMatrix.value=it.state.sunShadowMatrix,Ht.sunShadowCascade.value=it.state.sunShadowCascade,Ht.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Ht.spotLightMatrix.value=it.state.spotLightMatrix,Ht.spotLightMap.value=it.state.spotLightMap,Ht.pointShadowMatrix.value=it.state.pointShadowMatrix),nt.numLightProbeGrids=Nc(A.state.lightProbeGridArray),nt.currentProgram=$t,nt.uniformsList=null,$t}function S0(N,j,W,nt,it){let wt=Mt.get(N),yt=wt.currentProgram.id+","+nt+","+it,At=wt.programVariants.get(yt);return At===void 0?(At=aa(N,j,W),wt.programVariants.set(yt,At)):(wt.currentProgram=At,wt.uniformsList=null,wt.outputColorSpace=nt,wt.toneMapping=it),At}function lt(N){if(N.uniformsList===null){let j=N.currentProgram.getUniforms();N.uniformsList=Mo.seqWithValue(j.seq,N.uniforms)}return N.uniformsList}function qt(N,j){let W=Mt.get(N);W.outputColorSpace=j.outputColorSpace,W.batching=j.batching,W.batchingColor=j.batchingColor,W.instancing=j.instancing,W.instancingColor=j.instancingColor,W.instancingMorph=j.instancingMorph,W.skinning=j.skinning,W.morphTargets=j.morphTargets,W.morphNormals=j.morphNormals,W.morphColors=j.morphColors,W.morphTargetsCount=j.morphTargetsCount,W.numClippingPlanes=j.numClippingPlanes,W.numIntersection=j.numClipIntersection,W.vertexAlphas=j.vertexAlphas,W.vertexTangents=j.vertexTangents,W.toneMapping=j.toneMapping}function ie(N,j,W,nt,it){j.isScene!==!0&&(j=Qt),Tt.resetTextureUnits();let wt=j.fog,yt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?j.environment:null,At=S===null?U.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:He.workingColorSpace,Rt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,Ut=V.get(nt.envMap||yt,Rt),Yt=nt.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,$t=!!W.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Ht=!!W.morphAttributes.position,te=!!W.morphAttributes.normal,Ye=!!W.morphAttributes.color,Te=Us;nt.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Te=U.toneMapping);let Ue=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,cn=Ue!==void 0?Ue.length:0,Gt=Mt.get(nt),nn=A.state.lights;if(mt===!0&&(Et===!0||N!==P)){let jt=N===P&&nt.id===w;dt.setState(nt,N,jt)}let ve=!1,En=!1;nt.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==nn.state.version||it.isBatchedMesh&&Gt.batching===!1||!it.isBatchedMesh&&Gt.batching===!0||it.isBatchedMesh&&Gt.batchingColor===!0&&it._colorsTexture===null||it.isBatchedMesh&&Gt.batchingColor===!1&&it._colorsTexture!==null||it.isInstancedMesh&&Gt.instancing===!1||!it.isInstancedMesh&&Gt.instancing===!0||it.isSkinnedMesh&&Gt.skinning===!1||!it.isSkinnedMesh&&Gt.skinning===!0||it.isInstancedMesh&&Gt.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&Gt.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&Gt.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&Gt.instancingMorph===!1&&it.morphTexture!==null||Gt.envMap!==Ut||nt.fog===!0&&Gt.fog!==wt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==dt.numPlanes||Gt.numIntersection!==dt.numIntersection)||Gt.vertexAlphas!==Yt||Gt.vertexTangents!==$t||Gt.morphTargets!==Ht||Gt.morphNormals!==te||Gt.morphColors!==Ye||Gt.morphTargetsCount!==cn||Gt.numLightProbeGrids!==Nc(A.state.lightProbeGridArray)?ve=!0:(Gt.outputColorSpace!==At||Gt.toneMapping!==Te)&&(En=!0):(ve=!0,Gt.__version=nt.version);let Ze=Gt.currentProgram;(ve===!0||En===!0)&&(Ze=En===!0?S0(nt,j,it,At,Te):aa(nt,j,it),_&&nt.isNodeMaterial&&_.onUpdateProgram(nt,Ze,Gt));let sn=!1,hn=!1,rn=!1,ne=Ze.getUniforms(),Ce=Gt.uniforms;if(Ct.useProgram(Ze.program)&&(sn=!0,hn=!0,rn=!0),nt.id!==w&&(w=nt.id,hn=!0),sn||P!==N){Ct.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),ne.setValue(tt,"projectionMatrix",N.projectionMatrix),ne.setValue(tt,"viewMatrix",N.matrixWorldInverse);let Le=ne.map.cameraPosition;Le!==void 0&&Le.setValue(tt,zt.setFromMatrixPosition(N.matrixWorld)),le.logarithmicDepthBuffer&&ne.setValue(tt,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&ne.setValue(tt,"isOrthographic",N.isOrthographicCamera===!0),P!==N&&(P=N,hn=!0,rn=!0)}if(Gt.needsLights&&(nn.state.sunShadowMap.length>0&&ne.setValue(tt,"sunShadowMap",nn.state.sunShadowMap,Tt),nn.state.directionalShadowMap.length>0&&ne.setValue(tt,"directionalShadowMap",nn.state.directionalShadowMap,Tt),nn.state.spotShadowMap.length>0&&ne.setValue(tt,"spotShadowMap",nn.state.spotShadowMap,Tt),nn.state.pointShadowMap.length>0&&ne.setValue(tt,"pointShadowMap",nn.state.pointShadowMap,Tt)),it.isSkinnedMesh){ne.setOptional(tt,it,"bindMatrix"),ne.setOptional(tt,it,"bindMatrixInverse");let jt=it.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),ne.setValue(tt,"boneTexture",jt.boneTexture,Tt))}it.isBatchedMesh&&(ne.setOptional(tt,it,"batchingTexture"),ne.setValue(tt,"batchingTexture",it._matricesTexture,Tt),ne.setOptional(tt,it,"batchingIdTexture"),ne.setValue(tt,"batchingIdTexture",it._indirectTexture,Tt),ne.setOptional(tt,it,"batchingColorTexture"),it._colorsTexture!==null&&ne.setValue(tt,"batchingColorTexture",it._colorsTexture,Tt));let ke=W.morphAttributes;if((ke.position!==void 0||ke.normal!==void 0||ke.color!==void 0)&&gt.update(it,W,Ze),(hn||Gt.receiveShadow!==it.receiveShadow)&&(Gt.receiveShadow=it.receiveShadow,ne.setValue(tt,"receiveShadow",it.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&j.environment!==null&&(Ce.envMapIntensity.value=j.environmentIntensity),Ce.dfgLUT!==void 0&&(Ce.dfgLUT.value=mw()),hn){if(ne.setValue(tt,"toneMappingExposure",U.toneMappingExposure),Gt.needsLights&&be(Ce,rn),wt&&nt.fog===!0&&ut.refreshFogUniforms(Ce,wt),ut.refreshMaterialUniforms(Ce,nt,q,Y,A.state.transmissionRenderTarget[N.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let jt=T,Le=0;for(let kn of A.state.lightProbeGridArray)kn.texture!==null&&(jt.textures[Le]=kn.texture,jt.min[Le]=kn.boundingBox.min,jt.max[Le]=kn.boundingBox.max,jt.resolution[Le]=kn.resolution,Le++);for(let kn in jt)jt[kn].length=Le;Ce.probesSH.value=jt.textures,Ce.probesMin.value=jt.min,Ce.probesMax.value=jt.max,Ce.probesResolution.value=jt.resolution}Mo.upload(tt,lt(Gt),Ce,Tt)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Mo.upload(tt,lt(Gt),Ce,Tt),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&ne.setValue(tt,"center",it.center),ne.setValue(tt,"modelViewMatrix",it.modelViewMatrix),ne.setValue(tt,"normalMatrix",it.normalMatrix),ne.setValue(tt,"modelMatrix",it.matrixWorld),nt.uniformsGroups!==void 0){let jt=nt.uniformsGroups;for(let Le=0,kn=jt.length;Le<kn;Le++){let oa=jt[Le];Zt.update(oa,Ze),Zt.bind(oa,Ze)}}return Ze}function be(N,j){N.ambientLightColor.needsUpdate=j,N.lightProbe.needsUpdate=j,N.sunLights.needsUpdate=j,N.sunLightShadows.needsUpdate=j,N.directionalLights.needsUpdate=j,N.directionalLightShadows.needsUpdate=j,N.pointLights.needsUpdate=j,N.pointLightShadows.needsUpdate=j,N.spotLights.needsUpdate=j,N.spotLightShadows.needsUpdate=j,N.rectAreaLights.needsUpdate=j,N.hemisphereLights.needsUpdate=j}function ge(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(N,j,W){let nt=Mt.get(N);nt.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),Mt.get(N.texture).__webglTexture=j,Mt.get(N.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:W,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,j){let W=Mt.get(N);W.__webglFramebuffer=j,W.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(N,j=0,W=0){S=N,X=j,D=W;let nt=null,it=!1,wt=!1;if(N){let At=Mt.get(N);if(At.__useDefaultFramebuffer!==void 0){Ct.bindFramebuffer(tt.FRAMEBUFFER,At.__webglFramebuffer),k.copy(N.viewport),B.copy(N.scissor),H=N.scissorTest,Ct.viewport(k),Ct.scissor(B),Ct.setScissorTest(H),w=-1;return}else if(At.__webglFramebuffer===void 0)Tt.setupRenderTarget(N);else if(At.__hasExternalTextures)Tt.rebindTextures(N,Mt.get(N.texture).__webglTexture,Mt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Yt=N.depthTexture;if(At.__boundDepthTexture!==Yt){if(Yt!==null&&Mt.has(Yt)&&(N.width!==Yt.image.width||N.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Tt.setupDepthRenderbuffer(N)}}let Rt=N.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(wt=!0);let Ut=Mt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Ut[j])?nt=Ut[j][W]:nt=Ut[j],it=!0):N.samples>0&&Tt.useMultisampledRTT(N)===!1?nt=Mt.get(N).__webglMultisampledFramebuffer:Array.isArray(Ut)?nt=Ut[W]:nt=Ut,k.copy(N.viewport),B.copy(N.scissor),H=N.scissorTest}else k.copy(J).multiplyScalar(q).floor(),B.copy(ot).multiplyScalar(q).floor(),H=xt;if(W!==0&&(nt=R),Ct.bindFramebuffer(tt.FRAMEBUFFER,nt)&&Ct.drawBuffers(N,nt),Ct.viewport(k),Ct.scissor(B),Ct.setScissorTest(H),it){let At=Mt.get(N.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_CUBE_MAP_POSITIVE_X+j,At.__webglTexture,W)}else if(wt){let At=j;for(let Rt=0;Rt<N.textures.length;Rt++){let Ut=Mt.get(N.textures[Rt]);tt.framebufferTextureLayer(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0+Rt,Ut.__webglTexture,W,At)}}else if(N!==null&&W!==0){let At=Mt.get(N.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,At.__webglTexture,W)}w=-1};function xe(N){let j=Mt.get(N);return(j.__readFormat!==N.format||j.__readType!==N.type)&&(j.__readFormat=N.format,j.__readType=N.type,j.__formatReadable=le.textureFormatReadable(N.format),j.__typeReadable=le.textureTypeReadable(N.type)),j}this.readRenderTargetPixels=function(N,j,W,nt,it,wt,yt,At=0){if(!(N&&N.isWebGLRenderTarget)){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Mt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&yt!==void 0&&(Rt=Rt[yt],Array.isArray(Rt)&&(Rt=Rt[0])),Rt){Ct.bindFramebuffer(tt.FRAMEBUFFER,Rt);try{let Ut=N.textures[At],Yt=Ut.format,$t=Ut.type;N.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+At);let Ht=xe(Ut);if(Ht.__formatReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ht.__typeReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=N.width-nt&&W>=0&&W<=N.height-it&&tt.readPixels(j,W,nt,it,Lt.convert(Yt),Lt.convert($t),wt)}finally{let Ut=S!==null?Mt.get(S).__webglFramebuffer:null;Ct.bindFramebuffer(tt.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(N,j,W,nt,it,wt,yt,At=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Mt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&yt!==void 0&&(Rt=Rt[yt],Array.isArray(Rt)&&(Rt=Rt[0])),Rt)if(j>=0&&j<=N.width-nt&&W>=0&&W<=N.height-it){Ct.bindFramebuffer(tt.FRAMEBUFFER,Rt);let Ut=N.textures[At],Yt=Ut.format,$t=Ut.type;N.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+At);let Ht=xe(Ut);if(Ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=tt.createBuffer();tt.bindBuffer(tt.PIXEL_PACK_BUFFER,te),tt.bufferData(tt.PIXEL_PACK_BUFFER,wt.byteLength,tt.STREAM_READ),tt.readPixels(j,W,nt,it,Lt.convert(Yt),Lt.convert($t),0),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,null);let Ye=S!==null?Mt.get(S).__webglFramebuffer:null;Ct.bindFramebuffer(tt.FRAMEBUFFER,Ye);let Te=tt.fenceSync(tt.SYNC_GPU_COMMANDS_COMPLETE,0);return tt.flush(),await Xm(tt,Te,4),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,te),tt.getBufferSubData(tt.PIXEL_PACK_BUFFER,0,wt),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,null),tt.deleteBuffer(te),tt.deleteSync(Te),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,j=null,W=0){let nt=Math.pow(2,-W),it=Math.floor(N.image.width*nt),wt=Math.floor(N.image.height*nt),yt=j!==null?j.x:0,At=j!==null?j.y:0;Tt.setTexture2D(N,0),tt.copyTexSubImage2D(tt.TEXTURE_2D,W,0,0,yt,At,it,wt),Ct.unbindTexture()},this.copyTextureToTexture=function(N,j,W=null,nt=null,it=0,wt=0){let yt,At,Rt,Ut,Yt,$t,Ht,te,Ye,Te=N.isCompressedTexture?N.mipmaps[wt]:N.image;if(W!==null)yt=W.max.x-W.min.x,At=W.max.y-W.min.y,Rt=W.isBox3?W.max.z-W.min.z:1,Ut=W.min.x,Yt=W.min.y,$t=W.isBox3?W.min.z:0;else{let ne=Math.pow(2,-it);yt=Math.floor(Te.width*ne),At=Math.floor(Te.height*ne),N.isDataArrayTexture?Rt=Te.depth:N.isData3DTexture?Rt=Math.floor(Te.depth*ne):Rt=1,Ut=0,Yt=0,$t=0}nt!==null?(Ht=nt.x,te=nt.y,Ye=nt.z):(Ht=0,te=0,Ye=0);let Ue=Lt.convert(j.format),cn=Lt.convert(j.type),Gt;j.isData3DTexture?(Tt.setTexture3D(j,0),Gt=tt.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Tt.setTexture2DArray(j,0),Gt=tt.TEXTURE_2D_ARRAY):(Tt.setTexture2D(j,0),Gt=tt.TEXTURE_2D),Ct.activeTexture(tt.TEXTURE0),Ct.pixelStorei(tt.UNPACK_FLIP_Y_WEBGL,j.flipY),Ct.pixelStorei(tt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),Ct.pixelStorei(tt.UNPACK_ALIGNMENT,j.unpackAlignment);let nn=Ct.getParameter(tt.UNPACK_ROW_LENGTH),ve=Ct.getParameter(tt.UNPACK_IMAGE_HEIGHT),En=Ct.getParameter(tt.UNPACK_SKIP_PIXELS),Ze=Ct.getParameter(tt.UNPACK_SKIP_ROWS),sn=Ct.getParameter(tt.UNPACK_SKIP_IMAGES);Ct.pixelStorei(tt.UNPACK_ROW_LENGTH,Te.width),Ct.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,Te.height),Ct.pixelStorei(tt.UNPACK_SKIP_PIXELS,Ut),Ct.pixelStorei(tt.UNPACK_SKIP_ROWS,Yt),Ct.pixelStorei(tt.UNPACK_SKIP_IMAGES,$t);let hn=N.isDataArrayTexture||N.isData3DTexture,rn=j.isDataArrayTexture||j.isData3DTexture;if(N.isDepthTexture){let ne=Mt.get(N),Ce=Mt.get(j),ke=Mt.get(ne.__renderTarget),jt=Mt.get(Ce.__renderTarget);Ct.bindFramebuffer(tt.READ_FRAMEBUFFER,ke.__webglFramebuffer),Ct.bindFramebuffer(tt.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let Le=0;Le<Rt;Le++)hn&&(tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Mt.get(N).__webglTexture,it,$t+Le),tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Mt.get(j).__webglTexture,wt,Ye+Le)),tt.blitFramebuffer(Ut,Yt,Ut+yt,Yt+At,Ht,te,Ht+yt,te+At,tt.DEPTH_BUFFER_BIT,tt.NEAREST);Ct.bindFramebuffer(tt.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else if(it!==0||N.isRenderTargetTexture||Mt.has(N)){let ne=Mt.get(N),Ce=Mt.get(j);Ct.bindFramebuffer(tt.READ_FRAMEBUFFER,C),Ct.bindFramebuffer(tt.DRAW_FRAMEBUFFER,G);for(let ke=0;ke<Rt;ke++)hn?tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,ne.__webglTexture,it,$t+ke):tt.framebufferTexture2D(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,ne.__webglTexture,it),rn?tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Ce.__webglTexture,wt,Ye+ke):tt.framebufferTexture2D(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,Ce.__webglTexture,wt),it!==0?tt.blitFramebuffer(Ut,Yt,Ut+yt,Yt+At,Ht,te,Ht+yt,te+At,tt.COLOR_BUFFER_BIT,tt.NEAREST):rn?tt.copyTexSubImage3D(Gt,wt,Ht,te,Ye+ke,Ut,Yt,yt,At):tt.copyTexSubImage2D(Gt,wt,Ht,te,Ut,Yt,yt,At);Ct.bindFramebuffer(tt.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else rn?N.isDataTexture||N.isData3DTexture?tt.texSubImage3D(Gt,wt,Ht,te,Ye,yt,At,Rt,Ue,cn,Te.data):j.isCompressedArrayTexture?tt.compressedTexSubImage3D(Gt,wt,Ht,te,Ye,yt,At,Rt,Ue,Te.data):tt.texSubImage3D(Gt,wt,Ht,te,Ye,yt,At,Rt,Ue,cn,Te):N.isDataTexture?tt.texSubImage2D(tt.TEXTURE_2D,wt,Ht,te,yt,At,Ue,cn,Te.data):N.isCompressedTexture?tt.compressedTexSubImage2D(tt.TEXTURE_2D,wt,Ht,te,Te.width,Te.height,Ue,Te.data):tt.texSubImage2D(tt.TEXTURE_2D,wt,Ht,te,yt,At,Ue,cn,Te);Ct.pixelStorei(tt.UNPACK_ROW_LENGTH,nn),Ct.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,ve),Ct.pixelStorei(tt.UNPACK_SKIP_PIXELS,En),Ct.pixelStorei(tt.UNPACK_SKIP_ROWS,Ze),Ct.pixelStorei(tt.UNPACK_SKIP_IMAGES,sn),wt===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&tt.generateMipmap(Gt),Ct.unbindTexture()},this.initRenderTarget=function(N){Mt.get(N).__webglFramebuffer===void 0&&Tt.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?Tt.setTextureCube(N,0):N.isData3DTexture?Tt.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?Tt.setTexture2DArray(N,0):Tt.setTexture2D(N,0),Ct.unbindTexture()},this.resetState=function(){X=0,D=0,S=null,Ct.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=He._getDrawingBufferColorSpace(t),e.unpackColorSpace=He._getUnpackColorSpace()}}});var n1,Ao,Bu=Gn(()=>{n1={orange:"#ff7a1a",cyan:"#19c3e6",lime:"#a6e22e",pink:"#ff4f9a"},Ao={A:{name:"\u96E8\u591C\u5199\u5B9E",outer:!0,team:n1,pal:{walls:["#8d8375","#7a5546","#6f7674","#8a7a62","#5f666b","#75695f"],trim:"#a39a8b",shutter:"#3f5650",roof:"#4b4a49",concrete:"#77756f",asphalt:"#2c2e31",patch:"#1f2124",lane:"#b9b4a4",side:"#5d5d5b",curb:"#7c7a74",paving:"#6a655e",joint:"#3b3936",glass:"#10161c",lit:["#ffb765","#ffd092","#ff9a4a"],neon:["#ff5a3c","#39d5ff","#ffcf6b"],sign:["#ff5a3c","#ff5a3c","#ffd9a8","#ff5a3c","#ff5a3c"],lamp:"#ffb060",litRate:.13,metal:"#6d7274",dark:"#1d1f21",tank:"#5a4a3c",solar:"#1a2740",rust:"#6b3a22",awning:["#7d2f28","#2f5a5c","#8a6a2c"],white:"#b8b2a6",tyre:"#141416",tail:"#7a1510",cars:["#7b2a22","#8b8c8a","#2d4a5c","#a08a4c","#3b3d3f"],bus:"#a8792c",wood:"#5a4431",trunk:"#3a2d22",leaf:["#2f3d27","#3a4a2c","#28351f"],sand:["#8d7f63","#7c7058","#978a70"],crate:"#6d5a3a",barrier:["#8b8982","#b5562a"],rubble:["#8d8375","#6f6a62","#7a5546","#55524d"],water:"#1b2a30",vehicle:"#6b705f",vehicleDark:"#26292a",head:"#fff2d8",sensor:"#7dffb0",uniform:"#59604f",uniformDark:"#3a3f37",skinHuman:"#a87f63",skinDead:["#8f9a86","#a3a392","#7d8a7c","#98907f"],hair:"#5a5450",shirts:["#6b3d38","#48586a","#8b8574","#4b5a45","#7a6a4a","#38383e","#9a9488","#5d4660"],trousers:["#2b3140","#3a352f","#24262a","#4b463c"],eyes:"#ffd27a",boss:["#6d4a48","#7c5650","#5a3f42"],bossDark:"#1c1012",bone:"#b9ab8e",sac:"#ffb03a"}},B:{name:"\u684C\u9762\u6C99\u76D8",outer:!1,team:n1,pal:{walls:["#ead9b5","#d98a66","#a9c0a4","#efc77e","#8fb3bd","#e3b2a0"],trim:"#f6efdf",shutter:"#3f8a80",roof:"#b9a48a",concrete:"#c9c0b0",asphalt:"#6b6a6c",patch:"#5e5d60",lane:"#f3e6b8",side:"#cfc3ae",curb:"#e6dcc9",paving:"#dcc6a0",joint:"#bda680",glass:"#4f7f93",lit:["#ffdf8f","#ffe9b0"],neon:["#e8503a","#2f9fb8","#f2b632"],sign:["#e8503a","#fff3da","#e8503a","#fff3da","#e8503a"],lamp:"#fff1c4",litRate:.05,metal:"#b7bdbd",dark:"#3d3a3b",tank:"#c0683c",solar:"#34507a",rust:"#a4552d",awning:["#d9432f","#2d8f8a","#e8a22c"],white:"#fbf6ea",tyre:"#38363a",tail:"#d23a2a",cars:["#d2412f","#f1ead9","#3c8fb0","#f0b93a","#6da86a"],bus:"#f2b22e",wood:"#a87646",trunk:"#8a5f3b",leaf:["#7fa64a","#94b956","#6a9440"],sand:["#dcc592","#cdb582","#e6d2a4"],crate:"#c79a58",barrier:["#ece6d8","#e8643a"],rubble:["#ead9b5","#c9c0b0","#d98a66","#b9a48a"],water:"#5fb7c4",vehicle:"#8a9a6a",vehicleDark:"#4a5040",head:"#fff6d6",sensor:"#7dffb0",uniform:"#7f8f5c",uniformDark:"#5d6b45",skinHuman:"#e0a883",skinDead:["#a3b795","#b5c3a3","#93a988","#c0c6a8"],hair:"#7a6f66",shirts:["#c4554a","#5a7fa6","#e3d6b8","#7a9a62","#d9a24a","#5a5762","#b98aa8","#6fa8a4"],trousers:["#4a5a7a","#6a5a48","#4a484e","#8a7a5c"],eyes:"#fff7d0",boss:["#a65a5c","#b96d68","#8f4c55"],bossDark:"#4a2028",bone:"#f3e4bd",sac:"#ffc23c"}},C:{name:"\u58A8\u7EBF\u6F2B\u753B",outer:!0,team:{orange:"#ff8a00",cyan:"#00c2e0",lime:"#b4e600",pink:"#ff3f8e"},pal:{walls:["#efe0c2","#d9694a","#6fa39c","#e9b44c","#3f6f78","#c9b79a"],trim:"#fbf1da",shutter:"#2f5a5c",roof:"#d6c4a0",concrete:"#d8cab0",asphalt:"#b7a78c",patch:"#a59579",lane:"#fff6df",side:"#e2d3b4",curb:"#fbf1da",paving:"#e9d9b8",joint:"#b9a582",glass:"#22304a",lit:["#ffd34d","#ffd34d"],neon:["#ff3b2f","#ffd34d","#ff3b2f"],sign:["#ff3b2f","#fff6df","#ff3b2f","#fff6df","#ff3b2f"],lamp:"#ffd34d",litRate:.1,metal:"#cfd2c4",dark:"#232338",tank:"#d9694a",solar:"#2c3f66",rust:"#d9694a",awning:["#ff3b2f","#2f7f86","#e9b44c"],white:"#fff6df",tyre:"#1b1b2c",tail:"#ff3b2f",cars:["#ff5a3c","#fff6df","#3f8f9c","#e9b44c","#8a8a9c"],bus:"#ffc233",wood:"#b07a4a",trunk:"#6a4632",leaf:["#5f8a5a","#76a066","#4a7450"],sand:["#e9d9a8","#dcc88f","#f3e6bd"],crate:"#d29a4a",barrier:["#fff6df","#ff5a3c"],rubble:["#efe0c2","#d8cab0","#d9694a","#c9b79a"],water:"#5fb3b8",vehicle:"#7f9a78",vehicleDark:"#2b3344",head:"#fff6df",sensor:"#00ffc8",uniform:"#8aa57c",uniformDark:"#4c6656",skinHuman:"#f0b48c",skinDead:["#c6e3a8","#d3e8b4","#b4d79a"],hair:"#4a4a66",shirts:["#8f7fc0","#6f8fc4","#b86f9a","#7f86b8","#c98a7a","#6c6a9c","#8fb0c4"],trousers:["#4a4a78","#565690","#3f4a70"],eyes:"#fffbe0",boss:["#a8325a","#c03f62","#8a2a52"],bossDark:"#2a0f26",bone:"#fff0c4",sac:"#ffd000"}}}});var Ro,hp=Gn(()=>{Ro={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var vs,_w,up,bw,Co,hc=Gn(()=>{on();vs=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},_w=new ps(-1,1,1,-1,0,1),up=class extends Qe{constructor(){super(),this.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new re([0,2,0,0,2,0],2))}},bw=new up,Co=class{constructor(t){this._mesh=new Ie(bw,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,_w)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}});var Po,fp=Gn(()=>{on();hc();Po=class extends vs{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof we?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ba.clone(t.uniforms),this.material=new we({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Co(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var uc,Hu,i1=Gn(()=>{hc();uc=class extends vs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Hu=class extends vs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}});var Gu,s1=Gn(()=>{on();hp();fp();i1();Gu=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ee);this._width=n.width,this._height=n.height,e=new an(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:dn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Po(Ro),this.copyPass.material.blending=pr,this.timer=new Bl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}uc!==void 0&&(a instanceof uc?n=!0:a instanceof Hu&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var Vu,r1=Gn(()=>{on();hc();Vu=class extends vs{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ft}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}});var a1,o1=Gn(()=>{on();a1={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ft(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var Io,l1=Gn(()=>{on();hc();hp();o1();Io=class i extends vs{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ee(t.x,t.y):new ee(256,256),this.clearColor=new Ft(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new an(r,a,{type:dn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new an(r,a,{type:dn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new an(r,a,{type:dn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=a1;this.highPassUniforms=ba.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new we({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ee(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Q(1,1,1),new Q(1,1,1),new Q(1,1,1),new Q(1,1,1),new Q(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ba.clone(Ro.uniforms),this.blendMaterial=new we({uniforms:this.copyUniforms,vertexShader:Ro.vertexShader,fragmentShader:Ro.fragmentShader,premultipliedAlpha:!0,blending:Nn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ft,this._oldClearAlpha=1,this._basic=new Yn,this._fsQuad=new Co(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ee(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new we({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ee(.5,.5)},direction:{value:new ee(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new we({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Io.BlurDirectionX=new ee(1,0);Io.BlurDirectionY=new ee(0,1)});function c1(){let e=new Uint8Array(1769472),n=o=>{let l=new Float32Array(o*o*o),c=1234+o;for(let h=0;h<l.length;h++)c=Math.imul(c,1664525)+1013904223>>>0,l[h]=c/4294967296;return l},s=[16,32,64].map(o=>{let l=n(o),c=new Int32Array(96),h=new Int32Array(96),u=new Float32Array(96);for(let f=0;f<96;f++){let d=f/96*o,x=Math.floor(d),p=d-x;c[f]=x%o,h[f]=(x+1)%o,u[f]=p*p*(3-2*p)}return(f,d,x)=>{let p=c[f],m=h[f],v=c[d]*o,b=h[d]*o,E=c[x]*o*o,T=h[x]*o*o,I=u[f],A=u[d],y=u[x],M=(z,U,g)=>z+(U-z)*g;return M(M(M(l[p+v+E],l[m+v+E],I),M(l[p+b+E],l[m+b+E],I),A),M(M(l[p+v+T],l[m+v+T],I),M(l[p+b+T],l[m+b+T],I),A),y)}}),r=0;for(let o=0;o<96;o++)for(let l=0;l<96;l++)for(let c=0;c<96;c++){let h=s[0](c,l,o);e[r++]=255*(h*.5+s[1](c,l,o)*.28+s[2](c,l,o)*.18+.02),e[r++]=255*h}let a=new Br(e,96,96,96);return a.format=Os,a.wrapS=a.wrapT=a.wrapR=so,a.magFilter=je,a.minFilter=Ui,a.generateMipmaps=!0,a.unpackAlignment=1,a.needsUpdate=!0,a}var Ws,In,Wu,h1,fc=Gn(()=>{on();Ws=`
uniform sampler3D tN3;
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float fbm(vec3 p){return texture(tN3,p/16.).r;}
float vn(vec3 p){return texture(tN3,p/16.).g;}`,In={min:[-60,0,-60],size:[160,14,120],cell:1},Wu="uniform sampler3D tVC,tVD;",h1=i=>`{
  vec3 vq=(vWP+normalize(vWN)*.4-vec3(${In.min.map(t=>t.toFixed(1)).join()}))/vec3(${In.size.map(t=>t.toFixed(1)).join()});
  if(all(greaterThan(vq.xz,vec2(0.)))&&all(lessThan(vq.xz,vec2(1.)))){
    vec3 vc=texture(tVC,vq).rgb*(1.-smoothstep(.85,1.1,vq.y)),vd=texture(tVD,vq).xyz*2.-1.,wn=normalize(vWN);
    reflectedLight.directDiffuse+=diffuseColor.rgb*vc*RECIPROCAL_PI*max(dot(wn,vd)*.85+.15,0.);
    ${i?"vec3 hv=normalize(normalize(cameraPosition-vWP)+normalize(vd+.0001));float gl=1.-roughnessFactor;reflectedLight.directSpecular+=vc*pow(max(dot(wn,hv),0.),mix(6.,90.,gl))*gl*gl*.22;":""}
  }}`});function Jn(i){let t=i>>>0,e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.range=(n,s)=>n+e()*(s-n),e.pick=n=>n[Math.floor(e()*n.length)],e}var u1,Ki,Mw,ys,vr=Gn(()=>{on();u1=i=>{let t=i.index?i.toNonIndexed():i;return t.computeVertexNormals(),t},Ki=i=>i.index?i.toNonIndexed():i,Mw={box:Ki(new ur(1,1,1).translate(0,.5,0)),cyl:Ki(new Ei(.5,.5,1,14).translate(0,.5,0)),cyl6:Ki(new Ei(.5,.5,1,6).translate(0,.5,0)),taper:Ki(new Ei(.36,.5,1,6).translate(0,.5,0)),cone:Ki(new Pl(.5,1,7).translate(0,.5,0)),ball:Ki(new fr(.5,2)),ball1:Ki(new fr(.5,1)),ball0:Ki(new fr(.54,0)),taper4:Ki(new Ei(.4,.54,1,4,1,!0).translate(0,.5,0)),rock:u1(new fr(.5,1)),ring:Ki(new xo(.5,.07,8,28).rotateX(Math.PI/2)),ringthin:Ki(new xo(.5,.014,6,64).rotateX(Math.PI/2)),puff:(()=>{let i=new fr(.5,4),t=i.attributes.position,e=new Q;for(let a=0;a<t.count;a++){e.fromBufferAttribute(t,a);let o=e.clone().normalize(),l=Math.sin(o.x*7+1)*Math.sin(o.y*6+2)*Math.sin(o.z*7)+.5*Math.sin(o.x*13)*Math.sin(o.y*14+1)*Math.sin(o.z*12+2);e.multiplyScalar(1+l*.2),t.setXYZ(a,e.x,e.y,e.z)}i.computeVertexNormals();let n=i.attributes.normal,s=new Map,r=a=>[t.getX(a),t.getY(a),t.getZ(a)].map(o=>o.toFixed(4)).join();for(let a=0;a<t.count;a++){let o=s.get(r(a))??new Q;o.x+=n.getX(a),o.y+=n.getY(a),o.z+=n.getZ(a),s.set(r(a),o)}for(let a=0;a<t.count;a++){let o=s.get(r(a)).clone().normalize();n.setXYZ(a,o.x,o.y,o.z)}return Ki(i)})(),hull:(()=>{let i=new ur(1,1,1).translate(0,.5,0),t=i.attributes.position;for(let e=0;e<t.count;e++)t.getY(e)>.5&&(t.setX(e,t.getX(e)*.78),t.setZ(e,t.getZ(e)*.8));return u1(i)})()},ys=class{constructor(t={}){this.swap=t,this.parts={},this.stack=[new oe]}get top(){return this.stack[this.stack.length-1]}push(t=0,e=0,n=0,s=0,r=0,a=0,o=1){let l=new oe().compose(new Q(t,e,n),new Xn().setFromEuler(new li(r,s,a,"YXZ")),new Q(o,o,o));return this.stack.push(this.top.clone().multiply(l)),this}pop(){return this.stack.pop(),this}add(t,e,n,s,r,a,o,l,c,h=0,u=0,f=0){let d=this.parts[t]??={p:[],n:[],c:[]},x=new oe().compose(new Q(s,r,a),new Xn().setFromEuler(new li(u,h,f,"YXZ")),new Q(o,l,c));x.premultiply(this.top);let p=new ce().getNormalMatrix(x),m=Mw[this.swap[e]??e],v=m.attributes.position,b=m.attributes.normal,E=new Q,T=new Ft(n);for(let I=0;I<v.count;I++)E.fromBufferAttribute(v,I).applyMatrix4(x),d.p.push(E.x,E.y,E.z),E.fromBufferAttribute(b,I).applyMatrix3(p).normalize(),d.n.push(E.x,E.y,E.z),d.c.push(T.r,T.g,T.b);return this}box(t,e,n,s,r,a,o,l,c,h,u){return this.add(t,"box",e,n,s,r,a,o,l,c,h,u)}bar(t,e,n,s,r,a="cyl6"){let o=new Q(...n),l=new Q(...s).sub(o),c=l.length(),h=new li().setFromQuaternion(new Xn().setFromUnitVectors(new Q(0,1,0),l.normalize()),"YXZ");return this.add(t,a,e,...n,r*2,c,r*2,h.y,h.x,h.z)}geometry(t){let e=this.parts[t];if(!e)return null;let n=new Qe;return n.setAttribute("position",new re(e.p,3)),n.setAttribute("normal",new re(e.n,3)),n.setAttribute("color",new re(e.c,3)),n}}});function m1(i,{color:t="",rough:e="",emit:n=""}){return i.onBeforeCompile=s=>{s.uniforms.tN3={value:yr},Object.assign(s.uniforms,Ea),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 wq=vec4(position,1.);vec3 wn=normal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=wn;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+Wu+Ws).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+e).replace("#include <color_fragment>",`#include <color_fragment>
`+t).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+n).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+h1(i.isMeshStandardMaterial))},i.customProgramCacheKey=()=>t+e+n,i}var yr,Ea,Ri,g1,f1,d1,p1,n5,i5,ww,s5,r5,x1=Gn(()=>{on();fc();vr();yr=c1(),Ea={};Ri=(i,t)=>m1(new dr({vertexColors:!0,...i}),t),g1=`float side=1.-abs(normalize(vWN).y);float n=fbm(vWP*.9);float st=fbm(vec3(vWP.x*2.6,vWP.y*.16,vWP.z*2.6));
  diffuseColor.rgb*=mix(.55,1.18,n);diffuseColor.rgb*=mix(1.,smoothstep(.2,.62,st)*.65+.42,side);diffuseColor.rgb*=mix(.6,1.,smoothstep(0.,2.2,vWP.y));
  float pl=smoothstep(.6,.66,fbm(vWP*.45+11.));vec2 bu=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)*2.6,vWP.y*6.);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);
  float br=step(bf.x,.45)*step(bf.y,.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.10,.07)*(.55+.6*h31(vec3(floor(bu),1.)))*(.45+.55*br),pl*side*.85);`,f1=i=>g1+`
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
  }`,d1=i=>`totalEmissiveRadiance+=diffuseColor.rgb*${i}+vec3(.35,.5,.7)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.)*${i};`,p1="roughnessFactor*=.55+.6*fbm(vWP*1.3);",n5={wall:Ri({roughness:.92},{color:g1}),facade:Ri({roughness:.9},{color:f1(.15),emit:"totalEmissiveRadiance+=fEm;"}),facadeDark:Ri({roughness:.9},{color:f1(0),emit:"totalEmissiveRadiance+=fEm;"}),ground:Ri({roughness:.62},{color:"float n=fbm(vWP*vec3(.5,1.,.5));diffuseColor.rgb*=mix(.4,1.35,n)*(.82+.36*vn(vWP*7.))*mix(.7,1.2,vn(vWP*.11+3.));float ck=abs(fbm(vWP*.33+5.)-.5);diffuseColor.rgb*=mix(.5,1.,smoothstep(.0,.012,ck));",rough:"roughnessFactor=mix(.34,.85,smoothstep(.3,.72,fbm(vWP*vec3(.33,1.,.33)+20.)));"}),metal:Ri({roughness:.42,metalness:.35},{color:"float n=fbm(vWP*2.2);diffuseColor.rgb*=mix(.5,1.2,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.075,.035),smoothstep(.62,.74,fbm(vWP*3.1+4.))*.6);",rough:p1}),soft:Ri({roughness:.75},{color:"diffuseColor.rgb*=mix(.55,1.2,fbm(vWP*3.));",rough:p1}),leaf:Ri({roughness:.6,flatShading:!0},{color:"diffuseColor.rgb*=mix(.35,1.5,fbm(vWP*4.));"}),tower:Ri({roughness:.8},{color:"diffuseColor.rgb*=mix(.7,1.1,fbm(vec3(vWP.x*1.6,vWP.y*.3,vWP.z*1.6)));",emit:"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.82,.58)*mix(.62,.30,smoothstep(10.,38.,vWP.y))*(.55+.45*abs(normal.z));"}),cloth:Ri({roughness:.7,side:tn},{color:"diffuseColor.rgb*=mix(.5,1.1,fbm(vWP*2.));"}),glass:Ri({roughness:.12,metalness:.3},{}),flesh:Ri({roughness:.38},{color:"float n=fbm(vWP*1.6);diffuseColor.rgb*=mix(.35,1.45,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.28,.03,.03),smoothstep(.55,.7,fbm(vWP*2.7+9.))*.6);"}),water:Ri({roughness:.16,metalness:.2},{color:"diffuseColor.rgb*=.6+.7*fbm(vWP*vec3(.5,1.,1.4));",rough:"roughnessFactor=mix(.12,.4,fbm(vWP*vec3(.8,1.,2.)));"}),uMetal:Ri({roughness:.42,metalness:.2},{color:"diffuseColor.rgb*=mix(.65,1.15,fbm(vWP*2.2));",emit:d1(".26")}),uSoft:Ri({roughness:.75},{color:"diffuseColor.rgb*=mix(.7,1.15,fbm(vWP*3.));",emit:d1(".13")}),horde:m1(new Fs({vertexColors:!0}),{color:"diffuseColor.rgb*=mix(.5,1.15,fbm(vWP*5.))*mix(.3,1.,smoothstep(0.,1.5,vWP.y));"}),glow:new Yn({vertexColors:!0,color:new Ft(1.7,1.7,1.7)}),ring:new Yn({vertexColors:!0,color:new Ft(.9,.9,.9)}),eyes:new Yn({color:new Ft(3,3,3)})},i5=Jn(42),ww=i=>{let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=Jn(i);for(let s=0;s<46;s++){let r=n()*6.28,a=Math.pow(n(),.7)*34,o=64+Math.cos(r)*a,l=64+Math.sin(r)*a,c=n.range(9,27),h=e.createRadialGradient(o,l,0,o,l,c);h.addColorStop(0,"rgba(255,255,255,.16)"),h.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=h,e.fillRect(0,0,128,128)}return new da(t)},s5=[1,2,3,4].map(ww),r5=["#fff0c0","#ffc05a","#ff7a22","#c23a10"].map(i=>new Ft(i).multiplyScalar(1.6))});var Sw,Xt,_r,v1,Ci,Re,y1,dp,ti,pp,_1,b1,M1,w1,S1,Ew,Tw,Aw,E1,Rw,Cw,Pw,T1,A1,Ji=Gn(()=>{on();Bu();Sw=i=>{try{return localStorage.getItem(i)}catch{return null}},Xt=(()=>{if(typeof document>"u"||!document.getElementById("start"))return!1;let i=new URLSearchParams(location.search).get("time");return(i==="day"||i==="night"?i:Sw("ls.time"))==="day"})(),_r=new Q(-.7,.574,.424).normalize(),v1=[-_r.x/_r.y,-_r.z/_r.y],Ci={bg:"#a99474",haze:"#a99474",sky:"#a4b6da",soil:"#94775a",hemi:1.42,sun:"#ffdcb0",sunK:5.3,ex:.9,fogK:.0015,sat:.9,won:{haze:"#dcb67c",sun:"#ffc582",sunK:6.6,ex:1,fogK:.001,sat:1.06},lost:{haze:"#85694a",sunK:1,hemi:.95,ex:.97,fogK:.0028}},Re={...Ao.A.pal,walls:["#d3bf9c","#c2a072","#b98a55","#a8694a","#cbb89a","#bf9c7c"],plaster:["#d9cdb6","#cbb48e","#bd9a68","#a8694a","#c7a58b","#d6c8ac","#9fa08c","#b4845c","#b9836a","#cfc0a2"],trim:"#cbbb9d",roof:"#b7a381",roofs:["#b5a384","#c6b698","#9c9284","#a87f5f","#8c867d","#b89a72","#a5967f","#7f766c"],concrete:"#a39782",shutter:"#2f7268",asphalt:"#6f675d",lane:"#efe6cf",side:"#b7a585",curb:"#c9bb9e",paving:"#c0ab88",metal:"#9a9b92",dark:"#3a352f",tank:"#46606c",tanks:["#d9d2c0","#2b2d2d","#3f6679","#c9c0aa","#8a4b33"],solar:"#22314a",rust:"#7a4426",neon:["#a8402c","#2f6f78","#c08a34"],sign:["#a8402c"],lamp:"#cfc6b0",awning:["#b23b2c","#2f648c","#3f7a4c"],white:"#e8dec8",cars:["#d6cbb4","#8e3527","#4d7078","#b08a45","#77766c","#c9bda4"],trunk:"#7d6244",leaf:["#4f6b34","#5d773a","#456030"],wood:"#8a6840",crate:"#a27a48",sand:["#c0a677","#b39a6d","#cbb287"],barrier:["#b8ab94","#b5562a"],water:"#7f9d90",cloth:["#b23b2c","#2f648c","#c9963a","#e8dec8","#3f7a4c","#8d4f6a","#d08a5a"]},y1={skin:["#5d604a","#6b614d","#515844","#6f594d"],tops:["#3f1e18","#2f2b27","#4a392b","#262c2e","#594636","#2a1916","#373a30","#5a2e24"],legs:["#2b2d33","#3b322a","#26262a","#443a30"]},dp=(i,t,e)=>{let n=new Rn(new Uint8Array([i,t,e,255]),1,1);return n.needsUpdate=!0,n},ti={tDust:{value:dp(0,0,0)},tGround:{value:dp(0,0,0)},tStain:{value:dp(0,0,0)},tSh:{value:null},uShM:{value:new oe},uShK:{value:0},uHaze:{value:new Ft(Ci.haze)},uPall:{value:new Ft(.128,.081,.044)},uDBox:{value:new Ve(-264,-264,1/528,1/528)}},pp=800,_1=`
uniform sampler2D tDyn,tDynD,tDust;uniform vec4 uDB,uBeam,uDBox;uniform vec2 uTw;uniform float uClk,uShK;uniform mat4 uShM;uniform sampler2DShadow tSh;uniform vec3 uHaze,uPall;
float outside(vec2 p){return max(max(abs(p.x)-206.,-206.-p.y),p.y-146.);}`,b1=`
  vec2 dzW=texture(tN3,vec3(vWP.xz*.0047+uClk*vec2(.0016,-.001),uClk*.003)).rg-.5;
  float dz=texture(tDust,(vWP.xz+dzW*vec2(34.,22.)-uDBox.xy)*uDBox.zw).r,dh=dz*exp(-max(vWP.y-16.,0.)*.045); // dh: tall things (the lighthouse) rise out of it into the sun
`,M1="diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.55,.15)))*vec3(1.05,.9,.72),dh*.72);",w1=i=>`{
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
  }}`,S1=i=>`{
  float b=texture(tN3,vec3(vWP.xz*.0031+uClk*vec2(.0042,-.0026),uClk*.004)).r;
  float k=dz*${[".66",".40",".27"][+i]}*(.45+.95*smoothstep(.36,.62,b))*exp(-max(vWP.y-3.,0.)*.018);
  outgoingLight=mix(outgoingLight,uPall*(.55+.95*b),min(k,.86));
  outgoingLight=mix(outgoingLight,uHaze,smoothstep(14.,190.,outside(vWP.xz))*.86);}`,Ew=`vec3 tl(vec2 p,float s,float o){return vec3(p.x*s,dot(p,vec2(.371,.233))*s+o,p.y*s);}
`,Tw="{float s=texture(tStain,vWP.xz/640.+.5).r;if(s>.01){float q=fbm(tl(vWP.xz,.9,3.));s=smoothstep(.30,.85,s*1.15+(q-.5)*1.1)*min(1.,s*4.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.062,.021,.013)*(.6+q),s*.86);}}",Aw=`vec2 P=vWP.xz;float n=fbm(tl(P,.5,0.)),m=fbm(tl(P,.085,7.)),big=vn(tl(P,.021,3.)),fine=vn(tl(P,5.5,1.));vec4 gm=texture(tGround,P/${pp.toFixed(1)}+.5);float ao=smoothstep(.02,.55,gm.r);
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
  diffuseColor.rgb*=1.-.52*ao;${Tw}`,E1=`float side=step(.5,1.-abs(normalize(vWN).y));float n=fbm(vWP*.83),m=fbm(vWP*.17+3.);
  if(side>.5){
    float st=fbm(vec3(vWP.x*2.3,vWP.y*.13,vWP.z*2.3));diffuseColor.rgb*=mix(.80,1.14,n)*mix(.86,1.12,m)*(smoothstep(.22,.55,st)*.30+.72);
    float ft=1.-smoothstep(0.,2.6,vWP.y+(n-.5)*2.4);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.60,.50,.40),ft*.8);
    float pf=fbm(vWP*.41+11.)+.05*fbm(vWP*2.7);float pl=smoothstep(.695,.705,pf),rim=smoothstep(.675,.695,pf)*(1.-pl);
    vec2 bu=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)*2.4,vWP.y*5.5);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);float br=step(bf.x,.45)*step(bf.y,.40);
    diffuseColor.rgb=mix(diffuseColor.rgb*(1.+.25*rim),vec3(.30,.185,.120)*(.65+.6*h31(vec3(floor(bu),1.)))*(.55+.45*br),pl);
  }`,Rw=E1+`else{
    vec2 P=vWP.xz;float a=fbm(tl(P,.36,2.)),b=fbm(tl(P,.11,9.)),c=vn(tl(P,3.6,4.));
    diffuseColor.rgb*=mix(.66,1.20,a)*(.86+.24*c);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.43,.34,.23),smoothstep(.50,.66,b)*.45);
    vec2 g=P/2.45,cc=floor(g),ff=abs(fract(g)-.5),w=fwidth(g);diffuseColor.rgb*=.90+.17*h31(vec3(cc,7.));diffuseColor.rgb*=1.-.30*max(smoothstep(.478-w.x,.49,ff.x),smoothstep(.478-w.y,.49,ff.y))*smoothstep(.36,.6,a)*(1.-smoothstep(.12,.4,max(w.x,w.y)));
    diffuseColor.rgb*=1.-.42*smoothstep(.56,.70,fbm(tl(P,.27,41.)));
  }`,Cw=E1+`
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
  }`,Pw="float up=smoothstep(.35,.9,normalize(vWN).y);",T1={wall:{color:Rw},facade:{color:Cw},ground:{color:Aw},metal:{color:Pw+"float n=fbm(vWP*2.2);diffuseColor.rgb*=mix(.72,1.18,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.085,.035),smoothstep(.60,.72,fbm(vWP*2.6+4.))*.65);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.35,.22),up*smoothstep(.40,.66,fbm(vWP*.7+9.))*.42);",rough:"roughnessFactor*=.8+.5*fbm(vWP*1.3);"},soft:{color:"diffuseColor.rgb*=mix(.70,1.22,fbm(vWP*3.));"},leaf:{color:"diffuseColor.rgb*=mix(.55,1.35,fbm(vWP*2.4));"},tower:{color:"diffuseColor.rgb*=mix(.80,1.08,fbm(vec3(vWP.x*1.6,vWP.y*.3,vWP.z*1.6)));float tp=smoothstep(.61,.63,fbm(vWP*.8+4.));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.43,.38,.31),tp*.6);"},cloth:{color:"float cn=fbm(vWP*2.1);diffuseColor.rgb*=mix(.74,1.16,cn);if(dz>.3&&fbm(vWP*1.25+4.)>.86-dz*.34)discard;"},glass:{},water:{color:"diffuseColor.rgb*=.7+.6*fbm(vWP*vec3(.35,1.,1.1)+vec3(uClk*.05,0.,uClk*.02));"},uMetal:{color:"diffuseColor.rgb*=mix(.8,1.12,fbm(vWP*2.2));"},horde:{color:"diffuseColor.rgb*=mix(.62,1.2,fbm(vWP*4.))*mix(.42,1.,smoothstep(0.,1.4,vWP.y));"},glow:{emit:"totalEmissiveRadiance+=diffuseColor.rgb*(vWP.y>30.?1.2:.05);"}},A1=`
uniform sampler2D tGround,tStain;
`+Ew});function _p(i,{color:t="",rough:e="",emit:n=""},{xray:s=!1,power:r=!1,dusk:a=!0,thin:o=!1}={}){return Xt?kw(i,{color:t,rough:e,emit:n},{xray:s,thin:o}):(i.onBeforeCompile=l=>{l.uniforms.tN3={value:yr},Object.assign(l.uniforms,Ea,_n),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+(r?Yu:"")).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 wq=vec4(position,1.);vec3 wn=normal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=wn;`+(r?$u:"")),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+(r?"varying float vPow;":"")+Wu+Iw+Ws+(s?vp:"")).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+(s?yp[s]:"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+e).replace("#include <color_fragment>",`#include <color_fragment>
`+t).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+n).replace("#include <opaque_fragment>",(s?`outgoingLight*=xGhost;
`:"")+(a?`outgoingLight=mix(outgoingLight,vec3(.0035,.0062,.011),smoothstep(35.,165.,outside(vWP.xz))*.96*(1.-uDay));
`:"")+"#include <opaque_fragment>").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+Lw(i.isMeshStandardMaterial))},i.customProgramCacheKey=()=>"game"+t+e+n+s+r+a,i)}function kw(i,{color:t,rough:e,emit:n},{xray:s,thin:r}){return i.onBeforeCompile=a=>{a.uniforms.tN3={value:yr},Object.assign(a.uniforms,_n,ti),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 wq=vec4(position,1.);vec3 wn=normal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=wn;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+_1+Ws+(Dw.test(t)?A1:"")+(s?vp:"")).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+(s?yp[s]:"")+b1).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+e).replace("#include <color_fragment>",`#include <color_fragment>
`+t).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+M1+n).replace("#include <opaque_fragment>",(s?`outgoingLight*=xGhost;
`:"")+S1(r)+`
#include <opaque_fragment>`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+w1(r===2?"1.45":"1."))},i.customProgramCacheKey=()=>"day"+t+e+n+s+r,i}function D1(i,t){let e=In.cell,[n,s,r]=In.size.map(_=>Math.round(_/e)),[a,o,l]=In.min,c=new Uint16Array(n*s*r*4),h=new Uint8Array(n*s*r*4),u=new Float32Array(n*s*r*7),f=co.toHalfFloat,d=(_,R,C)=>{let G=Math.min(1,Math.max(0,(C-_)/(R-_)));return G*G*(3-2*G)},x=(_,R)=>Math.max(0,Math.floor((_-R)/e)),p=(_,R,C)=>Math.min(C-1,Math.floor((_-R)/e)),m=4,v=new Uint8Array(n*r*m).fill(255),b=new Float32Array(n*r*m),E=new Ft,T=new Q;for(let _ of i){E.set(_.c);let R=E.r*_.k,C=E.g*_.k,G=E.b*_.k,X=!!_.to,D=Math.cos(_.ang??0),S=Math.cos((_.ang??0)*(1-(_.pen??0)));X&&T.set(..._.to).sub(new Q(..._.p)).normalize();let w=Math.min(_.r,Math.sqrt(_.k/.02));for(let P=x(_.p[2]-w,l);P<=p(_.p[2]+w,l,r);P++)for(let k=x(_.p[0]-w,a);k<=p(_.p[0]+w,a,n);k++){let B=0;for(let H=x(_.p[1]-w,o);H<=p(_.p[1]+w,o,s);H++){let F=_.p[0]-(a+(k+.5)*e),$=_.p[1]-(o+(H+.5)*e),O=_.p[2]-(l+(P+.5)*e),Y=F*F+$*$+O*O;if(Y>w*w)continue;let q=Math.sqrt(Y)||1,Z=Math.pow(1-Math.pow(q/_.r,4),2)/Math.max(Y,2)-.02/_.k;if(X&&(Z*=d(D,S,-(F*T.x+$*T.y+O*T.z)/q)),Z<=0)continue;let rt=(P*s*n+H*n+k)*7,J=Z*_.k;u[rt]+=R*Z,u[rt+1]+=C*Z,u[rt+2]+=G*Z,u[rt+3]+=F/q*J,u[rt+4]+=$/q*J,u[rt+5]+=O/q*J,u[rt+6]+=J,H<3&&(B+=J)}if(B>0){let H=(P*n+k)*m,F=-1,$=0;for(let O=0;O<m;O++){if(v[H+O]===_.circ||v[H+O]===255){F=O;break}b[H+O]<b[H+$]&&($=O)}if(F<0){if(b[H+$]>B)continue;F=$,b[H+F]=0}v[H+F]=_.circ,b[H+F]+=B}}}for(let _=0,R=0;_<c.length;_+=4,R+=7){let C=u[R+6]||1;for(let G=0;G<3;G++)c[_+G]=f(u[R+G]),h[_+G]=127.5+127.5*u[R+3+G]/C;c[_+3]=f(1)}let I=(_,R)=>{let C=new Br(_,n,s,r);return C.type=R,C.format=yi,C.minFilter=C.magFilter=je,C.needsUpdate=!0,C};Object.assign(Ea,{tVC:{value:I(c,dn)},tVD:{value:I(h,Qn)}});let A=new Uint8Array(n*r*5),y=[[0,0],[3,0],[-3,0],[0,3],[0,-3]];for(let _=0;_<r;_++)for(let R=0;R<n;R++)y.forEach(([C,G],X)=>{A[(_*n+R)*5+X]=t(a+(R+.5)*e+C,l+(_+.5)*e+G)});let M=new Uint8Array(n*r*4),z=new Rn(M,n,r);z.minFilter=z.magFilter=je,_n.tLamp.value=z,_n.uLB.value.set(a,l,1/In.size[0],1/In.size[2]);let U=new Float32Array(Do).fill(1);U[gp]=0;let g=!0;return{power:U,set(_,R){Math.abs(U[_]-R)>.004&&(U[_]=R,g=!0)},flush(){if(g){g=!1;for(let _=0;_<Do;_++)I1[_*4]=Math.min(255,U[_]*127.5);xp.needsUpdate=!0;for(let _=0,R=n*r;_<R;_++){let C=0,G=0;for(let D=_*m,S=D+m;D<S&&v[D]!==255;D++)C+=b[D],G+=b[D]*U[v[D]];let X=0;for(let D=_*5,S=D+5;D<S;D++){let w=A[D];X+=w===255?.7:U[w]<1?U[w]:1}M[_*4]=C>0?Math.min(255,G/C*127.5):127,M[_*4+1]=X*25.5}z.needsUpdate=!0}}}}function k1(i){let t=new Ei(.12,5,7.3,24,1,!0).translate(0,-3.65,0),e=new Zn;e.index=t.index,e.setAttribute("position",t.attributes.position),e.setAttribute("normal",t.attributes.normal),Lo(e,"ip",i.flatMap(s=>s.p),3),Lo(e,"aZ",i.map(s=>s.circ),1),e.instanceCount=i.length;let n=new Ie(e,new we({transparent:!0,depthWrite:!1,blending:Nn,side:tn,uniforms:{tCirc:_n.tCirc,c:{value:new Ft("#ff9d45").multiplyScalar(.13)}},vertexShader:"attribute vec3 ip;varying float t;varying vec3 n,v;"+Yu+"void main(){"+$u+"t=-position.y/7.3;vec4 q=viewMatrix*vec4(position+ip,1.);n=normalMatrix*normal;v=-q.xyz;gl_Position=vPow<.01?vec4(2.,2.,2.,1.):projectionMatrix*q;}",fragmentShader:"varying float t,vPow;varying vec3 n,v;uniform vec3 c;void main(){float e=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c*vPow*pow(clamp(e,0.,1.),2.2)*pow(clamp(1.-t,0.,1.),1.3)*smoothstep(0.,.03,t),1.);}"}));return n.frustumCulled=!1,n.layers.set(1),n}function z1(i){let t=new Zn;t.setAttribute("position",new re([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),t.setIndex([0,2,1,0,3,2]),Lo(t,"ip",i.flatMap(n=>n.p),3),Lo(t,"ic",i.flatMap(n=>new Ft(n.c).multiplyScalar(n.k).toArray()),3),Lo(t,"is",i.flatMap(n=>[n.w,n.l]),2),Lo(t,"aZ",i.map(n=>n.circ),1),t.instanceCount=i.length;let e=new Ie(t,new we({transparent:!0,depthWrite:!1,side:tn,blending:Nn,uniforms:{tN3:{value:yr},tCirc:_n.tCirc,uT:_n.uClk},vertexShader:"attribute vec3 ip,ic;attribute vec2 is;varying vec2 q;varying vec3 c,w;"+Yu+"void main(){"+$u+"vec2 C=cameraPosition.xz,P=mix(C,ip.xz,cameraPosition.y/(cameraPosition.y+ip.y)),d=normalize(P-C),s=vec2(-d.y,d.x);P+=s*position.x*is.x+d*position.z*is.y;q=position.xz;c=ic*vPow;w=vec3(P.x,.035,P.y);gl_Position=vPow<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`varying vec2 q;varying vec3 c,w;uniform float uT;${Ws}
      void main(){float pud=1.-smoothstep(.36,.6,fbm(w*vec3(.33,1.,.33)+20.));float wob=(vn(w*4.+vec3(0.,uT*1.4,0.))-.5)*.5;float f=exp(-pow(abs(q.x+wob)*2.2,2.))*pow(max(1.-abs(q.y),0.),1.6);gl_FragColor=vec4(c*f*mix(.25,1.,pud)*(.6+.8*vn(w*6.)),1.);}`}));return e.frustumCulled=!1,e.layers.set(1),e}var _s,qu,Do,Ta,Aa,P1,gp,I1,xp,_n,Iw,Lw,vp,mp,yp,Yu,$u,Dw,dc,Xu,yn,L1,zw,Nw,R1,Fw,Uw,C1,Vi,Ow,_i,Lo,br=Gn(()=>{on();x1();fc();Ji();_s=Xt?{time:"day",sprayColor:[.56,.44,.29],dustColor:[.56,.44,.29],smokeColor:[.13,.11,.095]}:{time:"night",sprayColor:[.3,.36,.44],dustColor:[.1,.085,.07],smokeColor:[.03,.034,.042]},qu=(i,t,e)=>{let n=new Rn(new Uint8Array([i,t,e,255]),1,1);return n.needsUpdate=!0,n},Do=64,Ta=27,Aa=37,P1=38,gp=39,I1=new Uint8Array(Do*4).fill(127),xp=new Rn(I1,Do,1);xp.needsUpdate=!0;_n={uClk:{value:0},tCirc:{value:xp},tLamp:{value:qu(127,127,0)},uLB:{value:new Ve(0,0,1,1)},uDay:{value:0},uBeam:{value:new Ve(0,1,0,0)},uTw:{value:new ee(2,0)},tDyn:{value:qu(0,0,0)},tDynD:{value:qu(0,0,0)},uDB:{value:new Ve(0,0,1,1)},uXr:{value:new Ve(0,0,50,0)},tWalk:{value:qu(0,0,0)}},Iw=`
uniform sampler2D tLamp,tDyn,tDynD;uniform vec4 uLB,uDB,uBeam;uniform vec2 uTw;uniform float uDay,uClk;
float outside(vec2 p){return max(max(abs(p.x)-206.,-206.-p.y),p.y-146.);}`,Lw=i=>`{
  vec3 wn=normalize(vWN);vec2 pw=texture(tLamp,(vWP.xz-uLB.xy)*uLB.zw).rg*2.;float amb=mix(mix(.34,1.,min(pw.g,1.)),1.,uDay);
  amb*=1.-.68*smoothstep(0.,45.,outside(vWP.xz))*(1.-uDay);
  reflectedLight.directDiffuse*=amb;reflectedLight.indirectDiffuse*=amb;reflectedLight.directSpecular*=amb;
  vec3 eye=normalize(cameraPosition-vWP);
  vec3 vq=(vWP+wn*.4-vec3(${In.min.map(t=>t.toFixed(1)).join()}))/vec3(${In.size.map(t=>t.toFixed(1)).join()});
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
  }}`,vp=`
uniform vec4 uXr;uniform sampler2D tWalk;`,mp=(i="1.6",t="uXr.z")=>`float xGhost=1.;if(uXr.w>0.&&vWP.y>${i}){vec3 xr=vWP-cameraPosition;vec2 xg=vWP.xz+xr.xz*((.8-vWP.y)/xr.y);float xm=distance(vWP.xz,uTw)<11.?15.:${t},xk=texture2D(tWalk,xg/640.+.5).r*(1.-smoothstep(xm*.72,xm,distance(xg,uXr.xy)))*uXr.w;
  float xn=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));if(xk>.45+xn*.12){if(fract((gl_FragCoord.x+gl_FragCoord.y)/11.)>${Xt?".07":".1"})discard;xGhost=${Xt?".62":".3"};}}`,yp={true:mp(),high:mp("9."),near:mp("1.6","12.")},Yu=`
attribute float aZ;uniform sampler2D tCirc;varying float vPow;`,$u=`
vPow=texelFetch(tCirc,ivec2(int(aZ+.5),0),0).r*2.;`;Dw=/tGround|tl\(/;dc={xray:!0},Xu={xray:"high"},yn=(i,t,e)=>_p(new dr({vertexColors:!0,...i}),t,e),L1=`float side=1.-abs(normalize(vWN).y);float n=fbm(vWP*.9);float st=fbm(vec3(vWP.x*2.6,vWP.y*.16,vWP.z*2.6));
  diffuseColor.rgb*=mix(.55,1.18,n);diffuseColor.rgb*=mix(1.,smoothstep(.2,.62,st)*.65+.42,side);diffuseColor.rgb*=mix(.6,1.,smoothstep(0.,2.2,vWP.y));
  float pl=smoothstep(.6,.66,fbm(vWP*.45+11.));vec2 bu=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)*2.6,vWP.y*6.);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);
  float br=step(bf.x,.45)*step(bf.y,.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.10,.07)*(.55+.6*h31(vec3(floor(bu),1.)))*(.45+.55*br),pl*side*.85);`,zw=i=>L1+`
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
  }`,Nw=i=>`totalEmissiveRadiance+=diffuseColor.rgb*${i}+vec3(.35,.5,.7)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.)*${i};`,R1="roughnessFactor*=.55+.6*fbm(vWP*1.3);",Fw=(i,t)=>{let e=new Yn({vertexColors:!0});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,_n),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`+Yu).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=(modelMatrix*vec4(position,1.)).xyz;`+$u),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying float vPow;uniform vec2 uTw;`+vp).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+yp.high+"if(xGhost<1.)discard;").replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=max(vPow*${i.toFixed(2)},.03);`)},e.customProgramCacheKey=()=>"gameglow"+i,e},Uw=()=>({wall:yn({roughness:.92},{color:L1},dc),facade:yn({roughness:.9},{color:zw(.15),emit:"totalEmissiveRadiance+=fEm*vPow;"},{xray:!0,power:!0}),ground:yn({roughness:.62},{color:"float n=fbm(vWP*vec3(.5,1.,.5));diffuseColor.rgb*=mix(.4,1.35,n)*(.82+.36*vn(vWP*7.))*mix(.7,1.2,vn(vWP*.11+3.));float ck=abs(fbm(vWP*.33+5.)-.5);diffuseColor.rgb*=mix(.5,1.,smoothstep(.0,.012,ck));",rough:"roughnessFactor=mix(.34,.85,smoothstep(.3,.72,fbm(vWP*vec3(.33,1.,.33)+20.)));"}),metal:yn({roughness:.42,metalness:.35},{color:"float n=fbm(vWP*2.2);diffuseColor.rgb*=mix(.5,1.2,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.075,.035),smoothstep(.62,.74,fbm(vWP*3.1+4.))*.6);",rough:R1},Xu),soft:yn({roughness:.75},{color:"diffuseColor.rgb*=mix(.55,1.2,fbm(vWP*3.));",rough:R1}),leaf:yn({roughness:.6,flatShading:!0},{color:"diffuseColor.rgb*=mix(.35,1.5,fbm(vWP*4.));"},{xray:"near"}),tower:yn({roughness:.8},{color:"diffuseColor.rgb*=mix(.7,1.1,fbm(vec3(vWP.x*1.6,vWP.y*.3,vWP.z*1.6)));",emit:"totalEmissiveRadiance+=vPow*diffuseColor.rgb*vec3(1.,.82,.58)*mix(.62,.30,smoothstep(10.,38.,vWP.y))*(.55+.45*abs(normal.z));"},{xray:!0,power:!0}),cloth:yn({roughness:.7,side:tn},{color:"diffuseColor.rgb*=mix(.5,1.1,fbm(vWP*2.));"},dc),glass:yn({roughness:.12,metalness:.3},{}),water:yn({roughness:.16,metalness:.2},{color:"diffuseColor.rgb*=.6+.7*fbm(vWP*vec3(.5,1.,1.4)+vec3(uClk*.12,0.,uClk*.05));",rough:"roughnessFactor=mix(.12,.4,fbm(vWP*vec3(.8,1.,2.)+vec3(0.,uClk*.5,uClk*.16)));"}),uMetal:yn({roughness:.42,metalness:.2},{color:"diffuseColor.rgb*=mix(.65,1.15,fbm(vWP*2.2));",emit:Nw(".26")}),horde:_p(new Fs({vertexColors:!0}),{color:"diffuseColor.rgb*=mix(.5,1.15,fbm(vWP*5.))*mix(.3,1.,smoothstep(0.,1.5,vWP.y));"},{dusk:!1}),glow:Fw(1.7),eyes:new Yn({color:new Ft(3,3,3)})}),C1={side:tn},Vi=T1,Ow=()=>({wall:yn({roughness:.95},Vi.wall,dc),facade:yn({roughness:.92},Vi.facade,dc),ground:yn({roughness:.97},Vi.ground),metal:yn({roughness:.6,metalness:.15},Vi.metal,Xu),soft:yn({roughness:.88},Vi.soft),leaf:yn({roughness:.75,...C1},Vi.leaf,{xray:"near"}),tower:yn({roughness:.85},Vi.tower,dc),cloth:yn({roughness:.85,...C1},Vi.cloth,Xu),glass:yn({roughness:.18,metalness:.3},Vi.glass),water:yn({roughness:.3,metalness:.1},Vi.water),uMetal:yn({roughness:.55,metalness:.1},Vi.uMetal,{thin:2}),horde:_p(new Fs({vertexColors:!0}),Vi.horde,{thin:1}),glow:yn({roughness:.6},Vi.glow,Xu),eyes:new Yn({color:"#000000"})}),_i=Xt?Ow():Uw();Lo=(i,t,e,n)=>i.setAttribute(t,new $n(new Float32Array(e),n))});function Zu(i,t,e,n){let s=new dr({vertexColors:!0,roughness:1,metalness:1}),r={value:new Ft(e)};return s.onBeforeCompile=(a,o)=>{i.onBeforeCompile(a,o),a.uniforms.uT=Ku,a.uniforms.uGlow=r,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aS;varying vec4 vS;varying vec3 vOP;flat varying vec4 vPar;`).replace("vWP=(modelMatrix*wq).xyz;vWN=wn;","").replace("#include <skinning_vertex>",`#include <skinning_vertex>
vWP=(modelMatrix*vec4(transformed,1.)).xyz;vWN=mat3(modelMatrix)*objectNormal;vOP=position;vS=aS;{`+O1+"vPar=par;}");let l=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vS;varying vec3 vOP;flat varying vec4 vPar;uniform float uT;uniform vec3 uGlow;`);for(let[c,h]of Object.entries(t))l=l.replace(new RegExp(`#include <${c}>[^#]*`),`#include <${c}>
${h}
`);a.fragmentShader=l},s.customProgramCacheKey=()=>n,s.userData.glow=r.value,s}function U1(i,t){if(!t)return i;let e=i.length,n=Math.sign(Vw(i)),s=i.map(([r,a],o)=>{let[l,c]=i[(o+1)%e],h=Math.hypot(l-r,c-a),u=-(c-a)/h*n,f=(l-r)/h*n;return[u,f,u*r+f*a+t]});return i.map((r,a)=>{let[o,l,c]=s[(a+e-1)%e],[h,u,f]=s[a],d=o*u-l*h;return Math.abs(d)<1e-6?[i[a][0]+h*t,i[a][1]+u*t]:[(c*u-l*f)/d,(o*f-c*h)/d]})}function Ww(i,t,e){let n=i.map(()=>new Float64Array(10)),s=i.map(()=>new Set),r=ue(),a=ue(),o=ue();t.forEach((f,d)=>{r.subVectors(i[f[1]],i[f[0]]),a.subVectors(i[f[2]],i[f[0]]),o.crossVectors(r,a);let x=o.length()||1e-9;o.divideScalar(x);let p=-o.dot(i[f[0]]),m=[o.x*o.x,o.x*o.y,o.x*o.z,o.x*p,o.y*o.y,o.y*o.z,o.y*p,o.z*o.z,o.z*p,p*p];for(let v of f){s[v].add(d);for(let b=0;b<10;b++)n[v][b]+=m[b]*x}});let l=t.length,c=(f,d)=>f[0]*d.x*d.x+2*f[1]*d.x*d.y+2*f[2]*d.x*d.z+2*f[3]*d.x+f[4]*d.y*d.y+2*f[5]*d.y*d.z+2*f[6]*d.y+f[7]*d.z*d.z+2*f[8]*d.z+f[9],h=(f,d,x)=>{for(let p of s[f]){let m=t[p];if(m.includes(d))continue;let[v,b,E]=m.map(M=>i[M]),[T,I,A]=m.map(M=>M===f?x:i[M]);o.crossVectors(r.subVectors(b,v),a.subVectors(E,v));let y=ue().crossVectors(r.subVectors(I,T),a.subVectors(A,T));if(o.dot(y)<.25*o.length()*y.length()||y.length()<1e-7)return!0}return!1},u=f=>{let d=new Set;for(let x of s[f])for(let p of t[x])p!==f&&d.add(p);return d};for(let f=0;l>e&&f<60;f++){let d=[],x=new Set,p=new Set,m=0;t.forEach(b=>{if(b)for(let E=0;E<3;E++){let T=Math.min(b[E],b[(E+1)%3]),I=Math.max(b[E],b[(E+1)%3]),A=T*1e6+I;if(x.has(A))continue;x.add(A);let y=n[T].map((U,g)=>U+n[I][g]),M=i[T].distanceToSquared(i[I]),z=null;for(let U of[i[T].clone().lerp(i[I],.5),i[T].clone(),i[I].clone()]){let g=c(y,U)+M*M*.002;(!z||g<z[0])&&(z=[g,T,I,U])}d.push(z)}}),d.sort((b,E)=>b[0]-E[0]);let v=Math.max(20,d.length*.12);for(let[,b,E,T]of d){if(l<=e||m>v)break;if(p.has(b)||p.has(E))continue;let I=u(b),A=u(E),y=0;for(let M of I)A.has(M)&&y++;if(!(y!==2||h(b,E,T)||h(E,b,T))){i[b]=T;for(let M=0;M<10;M++)n[b][M]+=n[E][M];for(let M of s[E]){let z=t[M];if(z.includes(b)){for(let U of z)s[U]?.delete(M);t[M]=null,l--}else z[z.indexOf(E)]=b,s[b].add(M)}s[E]=new Set;for(let M of I)p.add(M);for(let M of A)p.add(M);p.add(b),m++}}if(!m)break}return t.filter(Boolean)}function bs(i){let t=new zn,e={},n=i.bones.map(l=>{let c=new fo;return c.name=l.name,c.position.copy(l.at),l.parent>=0&&c.position.sub(i.bones[l.parent].at),e[l.name]=c,c});i.bones.forEach((l,c)=>(l.parent>=0?n[l.parent]:t).add(n[c]));for(let[l,c]of Object.entries(i.rest))e[l].rotation.set(...c,"YXZ");let s=new po(i.par?[...n,null]:n,i.par?[...i.inv,new oe]:i.inv),r=new oe,a=(l,c)=>{let h=new El(l,c);return h.bind(s,r),h.boundingSphere=l.boundingSphere.clone(),h.boundingSphere.radius*=1.35,t.add(h),h};if(i.par){let l=t.userData.par=new Float32Array([0,0,1,0]);s.update=function(){po.prototype.update.call(this),this.boneMatrices.set(l,i.par*16)}}let o=a(i.g,i.mat);if(o.castShadow=o.receiveShadow=!0,i.fg){let l=a(i.fg,Ju);l.layers.set(1),l.renderOrder=2,t.userData.fx=l}return n.forEach(l=>{l.userData.p0=l.position.clone(),l.userData.r0=l.rotation.clone()}),Object.assign(t.userData,{parts:e,body:o,tris:i.tris,fxTris:i.fxTris}),t}var Ku,O1,ue,pc,mc,B1,Bw,Hw,Mp,jr,Ju,Gw,Vw,bi,Wi,wp=Gn(()=>{on();vr();br();fc();Ku={value:0},O1="vec4 par=vec4(0.,0.,1.,0.);if(skinIndex.w>.5){int pj=int(skinIndex.w+.5)*4,pw=textureSize(boneTexture,0).x;par=texelFetch(boneTexture,ivec2(pj%pw,pj/pw),0);}",ue=(i,t,e)=>new Q(i,t,e),pc=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),mc=(i,t,e)=>i+(t-i)*e;B1="float rimF=pow(clamp(1.-abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);",Bw={color_fragment:"float gA=vS.w*vPar.z;float nA=fbm(vOP*2.2+3.),nB=fbm(vOP*.7+7.);diffuseColor.rgb*=mix(1.,mix(.62,1.22,nA)*mix(.8,1.15,nB),step(gA,.01));float rainS=smoothstep(.45,.62,fbm(vec3(vOP.x*3.4,vOP.y*.35,vOP.z*3.4)))*(1.-abs(normalize(vWN).y));diffuseColor.rgb*=1.-.35*rainS;float chA=smoothstep(.1,.5,vPar.x*1.3-nA*.9+.12);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.013,.012,.011)*(.4+1.4*nA),chA);",roughnessmap_fragment:"roughnessFactor=clamp(vS.x*(.6+.75*fbm(vOP*1.3)),.05,1.);",metalnessmap_fragment:"metalnessFactor=vS.y;",emissivemap_fragment:B1+"if(gA>.01){totalEmissiveRadiance+=diffuseColor.rgb*gA;diffuseColor.rgb*=.1;}else totalEmissiveRadiance+=diffuseColor.rgb*vS.z+vec3(.35,.5,.7)*rimF*vS.z*.8*(1.-.7*chA);if(vPar.y>.01)totalEmissiveRadiance+=vec3(1.1,.23,.03)*vPar.y*vPar.y*chA*(1.-smoothstep(0.,.013,abs(fbm(vOP*1.9+5.)-.5)))*smoothstep(.42,.62,fbm(vOP*1.1+vec3(0.,uT*.3,uT*.2)));if(vPar.w>.01)totalEmissiveRadiance+=vPar.w*(diffuseColor.rgb*2.2+vec3(1.,.82,.55)*(.12+.8*rimF));"},Hw={color_fragment:"float nA=fbm(vOP*1.7),nB=fbm(vOP*5.);diffuseColor.rgb*=mix(.55,1.3,nA)*mix(.75,1.2,nB);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.17,.045,.04),smoothstep(.54,.68,fbm(vOP*1.5+9.))*BLO);float gA=smoothstep(.42,.58,vS.w+(nB-.5)*.55);float vein=(1.-smoothstep(.0,.035,abs(fbm(vOP*2.1+5.)-.5)))*smoothstep(.06,.4,vS.w);",normal_fragment_maps:"if(vS.y<.01){vec3 q=vOP*BF,e=vec3(.12,0.,0.);float h0=fbm(q);vec3 gB=vec3(fbm(q+e.xyy),fbm(q+e.yxy),fbm(q+e.yyx))-h0;gB=(viewMatrix*vec4(gB,0.)).xyz;normal=normalize(normal-(gB-normal*dot(gB,normal))*BA*smoothstep(1.,.4,vS.w));}",roughnessmap_fragment:"roughnessFactor=clamp(vS.x*(.55+.8*nB),.05,1.);",metalnessmap_fragment:"metalnessFactor=vS.y;",emissivemap_fragment:B1+"float heat=fbm(vOP*HF+vec3(0.,-uT*.9,uT*.2));vec3 gl=mix(uGlow*.35,uGlow*1.15+vec3(.25)*uGlow.g,smoothstep(.3,.62,heat+(vS.w-.86)*COOL));float face=mix(1.,pow(clamp(dot(normal,normalize(vViewPosition)),0.,1.),1.6)*1.1+.08,MEM);face*=mix(1.,.3+.7*smoothstep(.015,.09,abs(fbm(vOP*4.5+2.)-.5)),MEM);totalEmissiveRadiance+=gl*GAIN*face*max(gA,vein*.7)+(diffuseColor.rgb*vS.z+vec3(.35,.5,.7)*rimF*vS.z)*(1.-gA);diffuseColor.rgb*=1.-.85*gA;"},Mp=(i,t,e,n="0.",s="1.3",r="0.",a=".45")=>Object.fromEntries(Object.entries(Hw).map(([o,l])=>[o,l.replaceAll("GAIN",i).replaceAll("BF",t).replaceAll("BA",e).replaceAll("MEM",n).replaceAll("HF",s).replaceAll("BLO",r).replaceAll("COOL",a)])),jr={hard:Zu(_i.uMetal,Bw,"#ffffff","kit-hard"),brute:Zu(_i.uMetal,Mp("0.","3.","3.","0.","1.3",".55"),"#000000","kit-flesh0"),spitter:Zu(_i.uMetal,Mp(".8","5.","2.","1.","4."),"#78ff12","kit-flesh1"),boss:Zu(_i.uMetal,Mp("1.75","1.1","4.","0.",".8","0.","1.5"),"#ff5a14","kit-flesh2")},Ju=new we({transparent:!0,depthWrite:!1,side:tn,blending:Ni,blendSrc:Ti,blendDst:Fi,uniforms:{tN3:{value:yr},uT:Ku},vertexShader:`attribute vec3 aF;varying vec3 vF,vC,vN,vV,vWP;
    #include <common>
    #include <skinning_pars_vertex>
    void main(){vec3 transformed=position,objectNormal=normal;
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <skinning_vertex>
    vWP=(modelMatrix*vec4(transformed,1.)).xyz;vec4 q=viewMatrix*vec4(vWP,1.);vF=aF;${O1}if(aF.z<1.5||(aF.z>2.5&&aF.z<3.5)||aF.z>5.6)q.xyz*=1.-.4/max(length(q.xyz),1.);
    if(aF.z>4.99&&aF.z<5.5){float sz=length(objectNormal);if(sz>.001)sz=max(sz,-q.z*(aF.z-5.)*.1/projectionMatrix[1][1]);q.xyz*=1.-.6/max(length(q.xyz),1.);q.xy+=aF.xy*sz;}vC=color;if(aF.z>.5)vC*=par.z;vN=normalMatrix*objectNormal;vV=-q.xyz;gl_Position=par.z<.04&&aF.z>.5?vec4(2.,2.,2.,1.):projectionMatrix*q;}`,vertexColors:!0,fragmentShader:`varying vec3 vF,vC,vN,vV,vWP;uniform float uT;${Ws}
    void main(){vec2 q=vF.xy;float k=vF.z;
      if(k<.5){vec2 a=max(abs(q)-.45,0.)/.55;float s=max(1.-dot(a,a),0.);gl_FragColor=vec4(0.,0.,0.,s*s*vC.r);return;}
      float wetN=mix(.55,1.25,1.-smoothstep(.36,.6,fbm(vWP*vec3(.33,1.,.33)+20.)))*(.75+.5*vn(vWP*5.));
      if(k<1.5){float r=max(1.-dot(q,q),0.);gl_FragColor=vec4(vC*r*r*r*wetN,0.);return;}
      if(k<2.5){float e=abs(dot(normalize(vN),normalize(vV)));gl_FragColor=vec4(vC*e*e*pow(max(1.-q.y,0.),1.6)*smoothstep(0.,.05,q.y),0.);return;}
      if(k<3.5){float w=mix(.16,1.,q.y),r=q.x/w;float f=max(1.-r*r,0.);gl_FragColor=vec4(vC*f*f*smoothstep(0.,.14,q.y)*pow(max(1.-q.y,0.),1.5)*wetN,0.);return;}
      if(k<4.5){float r=length(q);if(r>1.)discard;float a=atan(q.y,q.x);float s=.5+.5*sin(a*5.+uT*21.);gl_FragColor=vec4(vC*(.5+.5*s)*smoothstep(.12,.7,r),(.10+.16*s)*smoothstep(.1,.3,r));return;}
      if(k<5.5){float r=length(q);if(r>1.)discard;gl_FragColor=vec4(vC*(pow(1.-r,3.)+.9*exp(-r*r*60.)),0.);return;}
      gl_FragColor=vec4(vC*wetN,0.);}`}),Gw={metal:[.42,.3,.15,0],paint:[.5,.12,.17,0],dark:[.5,.3,.1,0],rubber:[.72,0,.07,0],cloth:[.8,0,.15,0],glass:[.1,.4,.05,0],conc:[.85,0,.05,0],glow:[1,0,0,1.9],glowS:[1,0,0,1],eye:[1,0,2.6,0],hide:[.5,0,.05,0],bone:[.6,0,.08,0]},Vw=i=>i.reduce((t,[e,n],s)=>{let[r,a]=i[(s+1)%i.length];return t+e*a-r*n},0)/2;bi=(i,t,e,n,s=0)=>s?[[i+s,e],[t-s,e],[t,e+s],[t,n-s],[t-s,n],[i+s,n],[i,n-s],[i,e+s]]:[[i,e],[t,e],[t,n],[i,n]];Wi=class extends ys{constructor(){super(),this.bones=[{name:"root",parent:-1,at:ue(0,0,0)}],this.cur=0,this.a={p:[],n:[],c:[],s:[],i:[],w:[]},this.f={p:[],n:[],c:[],k:[],i:[],w:[]}}bone(t,e,n,s,r){return this.bones.push({name:t,parent:this.idx(e),at:ue(n,s,r).applyMatrix4(this.top)}),this.cur=this.bones.length-1,this}idx(t){let e=this.bones.findIndex(n=>n.name===t);if(e<0)throw new Error("no part "+t);return e}on(t){return this.cur=this.idx(t),this}vert(t,e,n,s,r,a){let o=this.a;o.p.push(t.x,t.y,t.z),o.n.push(e.x,e.y,e.z),o.c.push(n.r,n.g,n.b),o.s.push(...s),o.i.push(...r??[this.cur,0,0,0]),o.w.push(...a??[1,0,0,0])}emit(t,e){let n=this.top,s=new ce().getNormalMatrix(n),r=Gw[t],a=new Ft,o=ue();for(let[l,c,h,u,f]of e){let d=[l,c,h].map(x=>x.clone().applyMatrix4(n));o.subVectors(d[1],d[0]).cross(ue().subVectors(d[2],d[0])),!(o.lengthSq()<1e-12)&&(o.normalize(),a.set(u),d.forEach((x,p)=>this.vert(x,f?f[p].clone().applyMatrix3(s).normalize():o,a,r)))}return this}loft(t,e,n,s={}){let r=n.map(p=>p.map(m=>ue(...m))),a=r[0].length,o=[],l=r.map(p=>p.reduce((m,v)=>m.add(v),ue()).divideScalar(a)),c=p=>Array.isArray(e)?e[Math.min(p,e.length-1)]:e;for(let p=0;p+1<r.length;p++)for(let m=0;m<a;m++){let v=(m+1)%a,b=[r[p][m],r[p][v],r[p+1][v],r[p+1][m]],E=s.smooth?[[p,m],[p,v],[p+1,v],[p+1,m]].map(([I,A])=>r[I][A].clone().sub(l[I]).normalize()):null,T=c(p);o.push([b[0],b[1],b[2],T,E&&[E[0],E[1],E[2]]],[b[0],b[2],b[3],T,E&&[E[0],E[2],E[3]]])}let h=(p,m,v)=>{let b=r[p],E=ue().subVectors(b[1],b[0]).normalize(),T=ue();for(let y=0;y<a;y++)T.add(ue().crossVectors(ue().subVectors(b[y],l[p]),ue().subVectors(b[(y+1)%a],l[p])));T.normalize();let I=ue().crossVectors(T,E),A=b.map(y=>new ee(y.clone().sub(l[p]).dot(E),y.clone().sub(l[p]).dot(I)));for(let[y,M,z]of kl.triangulateShape(A,[]))o.push(v?[b[y],b[z],b[M],m]:[b[y],b[M],b[z],m])},u=o.length;h(r.length-1,s.cap||"#000",!1);let f=o.length;h(0,s.base||"#000",!0);let d=0;for(let[p,m,v]of o)d+=p.dot(ue().crossVectors(m,v));if(d<0)for(let p of o)[p[1],p[2]]=[p[2],p[1]],p[4]&&([p[4][1],p[4][2]]=[p[4][2],p[4][1]]);let x=o.filter((p,m)=>m<u||(m<f?s.cap!==!1:!!s.base));for(let p=u;p<o.length;p++)p<f&&!s.cap&&(o[p][3]=c(99));return this.emit(t,x)}plan(t,e,n,s,r){return this.loft(t,e,s.map(([a,o,l=0])=>U1(n,o).map(([c,h])=>[c,a,h+l])),r)}side(t,e,n,s,r,a=0,o={}){let l=a?[[s,a],[s+a,0],[r-a,0],[r,a]]:[[s,0],[r,0]];return this.loft(t,e,l.map(([c,h])=>U1(n,h).map(([u,f])=>[c,f,u])),{base:Array.isArray(e)?e[0]:e,...o})}cbox(t,e,n,s,r,a,o,l,c=.05,h={}){return this.plan(t,e,bi(n-a/2,n+a/2,r-l/2,r+l/2,h.cut),c?[[s,0],[s+o-c,0],[s+o,c]]:[[s,0],[s+o,0]],h)}lathe(t,e,n,s,r={}){let a=(l,c,h)=>{let u=(h+(r.off??0))/s*Math.PI*2;return ue(Math.cos(u)*l,c,Math.sin(u)*l)},o=[];for(let l=0;l+1<n.length;l++){let[c,h]=n[l],[u,f]=n[l+1],d=Array.isArray(e)?e[Math.min(l,e.length-1)]:e,x=c-u,p=f-h;for(let m=0;m<s;m++){let v=a(c,h,m),b=a(c,h,m+1),E=a(u,f,m+1),T=a(u,f,m),I=a(p,x,m),A=a(p,x,m+1),y=r.flat?null:1;u>1e-4?o.push([v,E,b,d,y&&[I,A,A]],[v,T,E,d,y&&[I,I,A]]):o.push([v,T,b,d,y&&[I,I,A]]),c<1e-4&&o.splice(-2,2,[v,T,E,d,y&&[I,I,A]])}}return this.emit(t,o)}tube(t,e,n,s,r,a=r,o=6,l=!1,c){let h=ue(...n),u=ue(...s).sub(h),f=u.length(),d=new Xn().setFromUnitVectors(ue(0,1,0),u.normalize());return this.stack.push(this.top.clone().multiply(new oe().compose(h,d,ue(1,1,1)))),this.lathe(t,c?[e,c]:e,l?[[r,0],[a,f],[0,f]]:[[r,0],[a,f]],o),this.pop()}sculpt(t,{cell:e,tris:n=1e9,k:s=.15,cut:r=[],ck:a=.1,lump:o=0,lumpF:l=3,paint:c,soft:h=.12}){let u=t.map(([O,Y,q,Z,rt,J={}])=>({bone:this.idx(O),a:ue(...Y),d:ue(...q).sub(ue(...Y)),ra:Z,rb:rt,k:J.k??s,sq:J.sq})),f=r.map(([O,Y,q,Z])=>({a:ue(...O),d:ue(...Y).sub(ue(...O)),ra:q,rb:Z})),d=ue(),x=(O,Y)=>{d.copy(Y).sub(O.a),O.sq&&(d.x/=O.sq[0],d.y/=O.sq[1],d.z/=O.sq[2]);let q=O.d.lengthSq(),Z=q?pc(d.dot(O.d)/q):0,rt=d.x-O.d.x*Z,J=d.y-O.d.y*Z,ot=d.z-O.d.z*Z;return(Math.sqrt(rt*rt+J*J+ot*ot)-mc(O.ra,O.rb,Z))*(O.sq?Math.min(...O.sq):1)},p=(O,Y,q)=>{let Z=Math.max(q-Math.abs(O-Y),0)/q;return Math.min(O,Y)-Z*Z*q*.25},m=O=>{let Y=1e9;for(let q of f)Y=p(Y,x(q,O),a);return Y},v=O=>{let Y=1e9;for(let q of u)Y=p(Y,x(q,O),q.k);return o&&(Y+=o*Math.sin(O.x*l+1)*Math.sin(O.y*l*1.1+2)*Math.sin(O.z*l*.9)),f.length&&(Y=-p(-Y,m(O),a)),Y},b=ue(1e9,1e9,1e9),E=ue(-1e9,-1e9,-1e9);for(let O of u)for(let[Y,q]of[[O.a,O.ra],[O.a.clone().add(O.sq?O.d.clone().multiply(ue(...O.sq)):O.d),O.rb]]){let Z=q*Math.max(1,...O.sq??[1])+e*1.5;b.min(Y.clone().addScalar(-Z)),E.max(Y.clone().addScalar(Z))}let T=ue().subVectors(E,b).divideScalar(e).ceil(),[I,A,y]=[T.x+1,T.y+1,T.z+1],M=new Float32Array(I*A*y),z=(O,Y,q)=>(q*A+Y)*I+O,U=ue();for(let O=0;O<y;O++)for(let Y=0;Y<A;Y++)for(let q=0;q<I;q++)M[z(q,Y,O)]=v(U.set(b.x+q*e,b.y+Y*e,b.z+O*e));let g=O=>{let Y=e*.3,q=ue();for(let Z of["x","y","z"]){let rt=O[Z];O[Z]=rt+Y;let J=v(O);O[Z]=rt-Y,q[Z]=J-v(O),O[Z]=rt}return q.normalize()},_=new Map,R=[],C=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],G=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],X=(O,Y,q)=>{let Z=z(O,Y,q);if(_.has(Z))return _.get(Z);let rt=ue(),J=0;for(let[ot,xt]of G){let st=C[ot],bt=C[xt],mt=M[z(O+st[0],Y+st[1],q+st[2])],Et=M[z(O+bt[0],Y+bt[1],q+bt[2])];if(mt<0==Et<0)continue;let pt=mt/(mt-Et);rt.x+=mc(st[0],bt[0],pt),rt.y+=mc(st[1],bt[1],pt),rt.z+=mc(st[2],bt[2],pt),J++}return rt.divideScalar(J),R.push(ue(b.x+(O+rt.x)*e,b.y+(Y+rt.y)*e,b.z+(q+rt.z)*e)),_.set(Z,R.length-1),R.length-1},D=O=>{let Y=g(O);O.addScaledVector(Y,-pc(v(O),-e*.5,e*.5)),Y=g(O);let q=0;for(let pt of[1,2.2,4])q+=pc(1-v(U.copy(O).addScaledVector(Y,pt*e))/(pt*e))/pt;let Z=pc(1-q*.62,.12)*mc(.45,1,pc(Y.y*.5+.62)),rt=new Map,J=1e9,ot=u.map(pt=>[pt.bone,x(pt,O)]);for(let[,pt]of ot)J=Math.min(J,pt);for(let[pt,zt]of ot)rt.set(pt,Math.max(rt.get(pt)??0,Math.exp(-(zt-J)/h)));let xt=[...rt].sort((pt,zt)=>zt[1]-pt[1]).slice(0,4),st=xt.reduce((pt,zt)=>pt+zt[1],0);for(;xt.length<4;)xt.push([0,0]);let[bt,mt]=c(O,Y,this.bones[xt[0][0]].name,f.length?m(O):1e9),Et=new Ft(bt).multiplyScalar(mt[3]>.5?1:Z);return{P:O,N:Y,C:Et,s:mt,bi:xt.map(pt=>pt[0]),bw:xt.map(pt=>pt[1]/st)}},S=this.top,w=new ce().getNormalMatrix(S),P=O=>{this.vert(O.P.clone().applyMatrix4(S),O.N.clone().applyMatrix3(w).normalize(),O.C,O.s,O.bi,O.bw)},k=[],B=(O,Y,q)=>k.push([O,Y,q]),H=(O,Y,q,Z,rt)=>{O&&([q,rt]=[rt,q]);let J=(ot,xt)=>R[ot].distanceToSquared(R[xt]);J(Y,Z)<J(q,rt)?(B(Y,q,Z),B(Y,Z,rt)):(B(Y,q,rt),B(q,Z,rt))};for(let O=1;O<y-1;O++)for(let Y=1;Y<A-1;Y++)for(let q=1;q<I-1;q++){let Z=M[z(q,Y,O)]<0;M[z(q+1,Y,O)]<0!==Z&&H(!Z,X(q,Y-1,O-1),X(q,Y,O-1),X(q,Y,O),X(q,Y-1,O)),M[z(q,Y+1,O)]<0!==Z&&H(Z,X(q-1,Y,O-1),X(q,Y,O-1),X(q,Y,O),X(q-1,Y,O)),M[z(q,Y,O+1)]<0!==Z&&H(!Z,X(q-1,Y-1,O),X(q,Y-1,O),X(q,Y,O),X(q-1,Y,O))}k=Ww(R,k,n);let F=new Map,$=O=>(F.has(O)||F.set(O,D(R[O].clone())),F.get(O));for(let O of k)for(let Y of O)P($(Y));return this.sculpted=this.a.p.length/3,this}fxTri(t,e,n,s,r){let a=this.top,o=Array.isArray(s)?{r:s[0],g:s[0],b:s[0]}:s;t.forEach((l,c)=>{let h=ue(...l).applyMatrix4(a),u=this.f;u.p.push(h.x,h.y,h.z);let f=r?r[c]:[0,1,0];u.n.push(...f),u.c.push(o.r,o.g,o.b),u.k.push(...e[c],n),u.i.push(this.cur,0,0,0),u.w.push(1,0,0,0)})}decal(t,e,n,s,r,a,o,l){let c=t===0?[n]:new Ft(e).multiplyScalar(n),h=[[-1,-1],[-1,1],[1,1],[1,-1]],u=f=>[s+h[f][0]*o,r,a+h[f][1]*l];for(let f of[[0,1,2],[0,2,3]])this.fxTri(f.map(u),f.map(d=>h[d]),t,c);return this}halo(t,e,n,s,r,a,o=0){let l=new Ft(t).multiplyScalar(e),c=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let h of[[0,1,2],[0,2,3]])this.fxTri(h.map(()=>[n,s,r]),h.map(u=>c[u]),5+o*20,l,h.map(()=>[a,0,0]));return this}shadow(t,e,n,s,r=.62,a=.045){return this.decal(0,null,r,t,a,e,n,s)}pool(t,e,n,s,r,a,o=.06){return this.decal(1,t,e,n,o,s,r,a)}throwLight(t,e,n,s,r,a,o=.065){let l=new Ft(t).multiplyScalar(e),c=[[-1,0],[-1,1],[1,1],[1,0]];for(let h of[[0,1,2],[0,2,3]])this.fxTri(h.map(u=>[n+c[u][0]*r,o,s+c[u][1]*a]),h.map(u=>c[u]),3,l);return this}shaft(t,e,n,s,r,a,o=14){let l=ue(...n),c=ue(...s).sub(l),h=c.length(),u=new Xn().setFromUnitVectors(ue(0,0,1),c.normalize()),f=new Ft(t).multiplyScalar(e),d=(p,m)=>{let v=p/o*Math.PI*2,b=m?a:r;return ue(Math.cos(v)*b,Math.sin(v)*b,m*h).applyQuaternion(u).add(l).toArray()},x=p=>{let m=p/o*Math.PI*2;return ue(Math.cos(m),Math.sin(m),0).applyQuaternion(u).toArray()};for(let p=0;p<o;p++)this.fxTri([d(p,0),d(p+1,0),d(p+1,1)],[[0,0],[0,0],[0,1]],2,f,[x(p),x(p+1),x(p+1)]),this.fxTri([d(p,0),d(p+1,1),d(p,1)],[[0,0],[0,1],[0,1]],2,f,[x(p),x(p+1),x(p)]);return this}scaled(t,e,n,s,r,a,o,l=0,c=0,h=0){return this.stack.push(this.top.clone().multiply(new oe().compose(ue(t,e,n),new Xn().setFromEuler(new li(c,l,h,"YXZ")),ue(s,r,a)))),o(this),this.pop()}occlude(t=.2,e=.75){let n=this.a.p,s=this.a.n,r=this.a.c,a=new Set,o=(x,p,m)=>Math.floor(x/t)*73856093^Math.floor(p/t)*19349663^Math.floor(m/t)*83492791,l=ue(),c=ue(),h=ue();for(let x=0;x<n.length;x+=9){l.fromArray(n,x),c.fromArray(n,x+3).sub(l),h.fromArray(n,x+6).sub(l);let p=Math.min(60,Math.ceil(Math.max(c.length(),h.length(),c.distanceTo(h))/t*1.3)+1);for(let m=0;m<=p;m++)for(let v=0;v<=p-m;v++){let b=m/p,E=v/p;a.add(o(l.x+c.x*b+h.x*E,l.y+c.y*b+h.y*E,l.z+c.z*b+h.z*E))}}let u=Array.from({length:22},(x,p)=>{let m=1-(p+.5)/11,v=Math.sqrt(1-m*m),b=p*2.39996;return ue(Math.cos(b)*v,m,Math.sin(b)*v)}),f=new Map,d=ue();for(let x=this.sculpted?this.sculpted*3:0;x<n.length;x+=3){let p=[n[x],n[x+1],n[x+2],s[x],s[x+1],s[x+2]].map(v=>Math.round(v*50)).join(),m=f.get(p);if(m===void 0){d.fromArray(s,x),l.fromArray(n,x).addScaledVector(d,t*1.45);let v=0,b=0;for(let E of u){let T=E.dot(d);if(!(T<.1)){b+=T;for(let I=0;I<5;I++){let A=t*1.2*I,y=l.y+E.y*A;if(y<0){v+=T*.5;break}if(a.has(o(l.x+E.x*A,y,l.z+E.z*A))){v+=T*(1-I*.16);break}}}}m=1-e*v/b,f.set(p,m)}this.a.s[x/3*4+3]<.01&&(r[x]*=m,r[x+1]*=m,r[x+2]*=m)}return this}done(t=jr.hard,e={}){let n=new Qe,s=(l,c,h)=>n.setAttribute(l,new re(c,h)),r=this.a;s("position",r.p,3),s("normal",r.n,3),s("color",r.c,3),s("aS",r.s,4),n.setAttribute("skinIndex",new ho(r.i,4)),s("skinWeight",r.w,4),n.computeBoundingSphere();let a=t===jr.hard?this.bones.length:0;if(a){let l=n.attributes.skinIndex.array;for(let c=3;c<l.length;c+=4)l[c]=a;for(let c=3;c<this.f.i.length;c+=4)this.f.i[c]=a}let o=null;if(this.f.p.length){o=new Qe;let l=this.f;for(let[c,h,u]of[["position",l.p,3],["normal",l.n,3],["color",l.c,3],["aF",l.k,3],["skinWeight",l.w,4]])o.setAttribute(c,new re(h,u));o.setAttribute("skinIndex",new ho(l.i,4)),o.computeBoundingSphere()}return{g:n,fg:o,mat:t,rest:e,par:a,bones:this.bones,inv:this.bones.map(l=>new oe().makeTranslation(-l.at.x,-l.at.y,-l.at.z)),tris:r.p.length/9,fxTris:this.f.p.length/9}}}});var Qu={};Mv(Qu,{SQUAD:()=>Ra,TEAM:()=>wr,anvil:()=>Ap,barricade:()=>zp,boss:()=>kp,brute:()=>Lp,owl:()=>Pp,rain:()=>Rp,relay:()=>Np,respawnMark:()=>Fp,spitter:()=>Dp,tickModels:()=>Ep,wick:()=>Cp});function qw(i){let t=new Wi;t.shadow(0,0,3.1,4.3,.8),t.throwLight(at.warm,.34,-1.55,3.3,2.6,9),t.throwLight(at.warm,.34,1.55,3.3,2.6,9),t.pool(at.tail,.07,0,-4.1,2.6,1.3);for(let r of $e){t.side("rubber",at.rubber,[[-3.15,.5],[-2.8,.08],[2.45,.08],[3.25,.62],[3.3,.95],[2.95,1.2],[-3.05,1.2],[-3.3,.9]],Math.min(r*1.3,r*2.06),Math.max(r*1.3,r*2.06),.05);for(let a of[2.7,-2.68]){t.bone("link"+(a>0?"F":"R")+(r<0?"L":"R"),"root",r*1.68,.7,a);for(let o=0;o<7;o++)t.push(r*1.68,.7,a,0,o/7*pn*2).cbox("dark",at.steel,0,.53,0,.8,.13,.2,0).pop()}t.on("root")}t.bone("hull","root",0,.55,0);for(let r of $e)[[-2.42,1.5],[-.86,1.5],[.7,1.5],[2.22,1.42]].forEach(([a,o],l)=>{let c=r<0&&l===2;t.push(r*2.2,c?.5:.42,a,0,c?.05:0,r*(c?.2:.07)).plan("paint",l%2?at.olive2:at.olive,bi(-.05,.05,-o/2,o/2),[[0,0],[.8,0],[.86,.02]]).pop()}),t.plan("paint",at.olive2,[[r*1.25,-2.95],[r*2.2,-2.95],[r*2.2,2.4],[r*1.98,2.86],[r*1.25,2.86]],[[1.18,0],[1.27,0],[1.3,.04]]),t.cbox("dark",at.gun,r*1.68,1.28,2.62,.46,.3,.4,.06),t.cbox("glow",at.warm,r*1.68,1.36,2.83,.3,.15,.04,0),t.halo(at.warm,.7,r*1.68,1.43,2.94,.5,.003),t.cbox("glow",at.tail,r*1.85,1.3,-2.94,.26,.1,.05,0),t.cbox("paint",at.olive2,r*1.8,1.28,-2.1,.62,.3,1.35,.05);t.side("paint",[at.deep,at.olive,at.deep],[[-3.05,.45],[2.5,.45],[3.42,.98],[3.3,1.16],[1.75,1.62],[-2.7,1.62],[-3.25,1.35]],-1.32,1.32,.1),t.cbox("paint",at.olive,1.86,1.28,.55,.5,.22,1.5,.04);for(let r=-2;r<=2;r++)t.push(r*.37,1.42,2.42,0,.285).cbox("dark",at.gun,0,0,0,.3,.12,.42,.03).pop();for(let r of $e)t.push(r*.92,1.06,3.38,0,1.2).cbox("dark",at.steel,0,-.05,0,.14,.16,.22,0).pop();t.push(-.72,1.62,1.28).lathe("paint",[at.deep,at.olive2],[[.34,0],[.34,.08],[0,.1]],9).pop(),t.cbox("dark",at.black,.62,1.6,1.25,.95,.03,.62,0);for(let r=0;r<4;r++)t.push(.62,1.63,1.02+r*.155,0,-.5).cbox("dark",at.steel,0,0,0,.9,.02,.09,0).pop();t.tube("dark",at.gun,[-1.5,1.34,2.5],[-1.62,1.34,-1.4],.045,.045,4),t.cbox("dark",at.black,0,1.45,-3.02,1.9,.16,.3,0);let e=-.85;t.bone("turret","hull",0,1.62,e),t.push(0,0,e),t.push(0,1.58,0).lathe("dark",at.black,[[1.35,0],[1.35,.16]],14).pop();let n=[[-.72,1.72],[-1.52,.62],[-1.6,-1.15],[-1.12,-1.85],[1.12,-1.85],[1.6,-1.15],[1.52,.62],[.72,1.72]];t.plan("paint",[at.olive2,at.olive,at.olive],n,[[1.7,.3],[1.98,0],[2.38,.22],[2.44,.3]],{cap:at.olive});let s=[[-.98,.82],[-1.2,.4],[-1.22,-1],[-.82,-1.5],[.82,-1.5],[1.22,-1],[1.2,.4],[.98,.82]];t.plan("paint",i,s,[[2.43,0],[2.49,.03]]),t.plan("paint",at.olive2,[[-.8,.72],[.8,.72],[.5,1.3],[-.5,1.3]],[[2.42,0],[2.56,.05]]),t.push(-.5,2.44,-1).lathe("dark",[at.gun,at.olive2,at.deep],[[.36,0],[.34,.18],[.25,.24],[0,.24]],9).pop(),t.cbox("paint",at.olive2,0,2.46,-.12,2.1,.05,.1,0),t.cbox("dark",at.gun,1.16,2.2,.42,.36,.42,.5,.05),t.push(1.16,2.6,.5,0,pn/2+.1).lathe("dark",[at.gun,at.steel],[[.13,-.2],[.17,.1],[.14,.13]],7).pop(),t.push(1.16,2.6,.5,0,pn/2+.1).lathe("glow",at.warm,[[.14,.11],[0,.12]],7).pop();for(let r of $e)t.push(r*1.55,2,.35,-r*.55,0,0).cbox("dark",at.gun,0,0,0,.2,.26,.5,.04).pop();t.cbox("dark",at.deep,0,1.92,-2.12,2,.34,.5,.04),t.tube("cloth",at.canvas,[-.92,2.36,-2.1],[.5,2.36,-2.1],.2,.2,7),t.cbox("cloth",at.olive2,.8,2.24,-2.12,.4,.26,.42,.06),t.tube("dark",at.gun,[-1.2,2.35,-1.55],[-1.36,4.3,-2.1],.022,.01,3),t.bone("gun","turret",0,2.04,1.1),t.cbox("dark",at.gun,0,1.76,1.55,1.66,.56,.62,.1);for(let r of $e)t.bone(r<0?"barrelL":"barrelR","gun",r*.45,2.05,1.7),t.push(r*.45,2.05,1.75,0,pn/2).lathe("metal",[at.olive,at.olive,at.steel,at.steel,at.steel,at.gun,at.steel,at.black],[[.25,0],[.23,1.45],[.15,1.5],[.13,4.1],[.23,4.14],[.23,4.75],[.17,4.8],[0,4.7]],7).pop();return t.pop(),t.occlude(.2).done()}function Ap(i=wr.me){let t=bs(qs("anvil"+i,()=>qw(i))),e=t.userData,n=e.parts;return e.muzzles=$e.map(s=>{let r=new Ke;return r.position.set(0,0,4.9),(s<0?n.barrelL:n.barrelR).add(r),r}),e.fire=(s,r)=>{let a=s?n.barrelR:n.barrelL;a.position.z=a.userData.p0.z-.65*Mr(r,0,.05,.5),n.turret.position.z=n.turret.userData.p0.z-.05*Mr(r,0,.05,.3)},e.links=["linkFL","linkRL","linkFR","linkRR"].map(s=>n[s]),t}function Xw(i){let t=new Wi;t.shadow(0,0,1.9,5,.8),t.throwLight(at.warm,.32,-.8,4.2,2.1,9),t.throwLight(at.warm,.32,.8,4.2,2.1,9),t.pool(at.amber,.13,0,-4.6,2.6,1.7),t.bone("hull","root",0,.75,0),t.cbox("dark",at.gun,0,.8,-.2,.95,.3,8,.04),t.side("paint",[at.deep,at.olive,at.deep],[[2.25,.82],[4.2,.82],[4.4,1.2],[4.32,1.72],[3.62,2.5],[2.5,2.58],[2.25,2.4]],-1.16,1.16,.1),t.loft("glass",at.glass,[[[-.98,1.8,4.28],[.98,1.8,4.28],[.86,2.43,3.71],[-.86,2.43,3.71]],[[-.98,1.84,4.32],[.98,1.84,4.32],[.86,2.47,3.75],[-.86,2.47,3.75]]]);for(let o of $e)t.plan("glass",at.glass,[[o*1.1,2.75],[o*1.18,2.75],[o*1.18,3.65],[o*1.1,3.65]],[[1.75,0],[2.3,0]]),t.cbox("dark",at.gun,o*1.34,1.85,3.75,.16,.42,.1,0),t.cbox("glow",at.warm,o*.82,1.08,4.4,.26,.16,.08,0),t.halo(at.warm,.7,o*.82,1.16,4.52,.5,.003),t.cbox("dark",at.gun,o*1,.62,4.3,.42,.28,.42,.05);t.cbox("dark",at.gun,0,.7,4.42,2.2,.3,.2,.05),t.plan("paint",i,bi(-.8,.8,2.62,3.42,.1),[[2.52,0],[2.6,.03]]),t.cbox("dark",at.deep,0,2.5,2.44,1.5,.14,.16,.03),t.cbox("dark",at.deep,0,1.08,.55,1.9,.14,3.1,.03),t.push(-.32,1.22,.95).lathe("rubber",[at.rubber,at.rubber,at.steel],[[.6,0],[.6,.24],[.4,.33],[0,.24]],11).pop();for(let o of $e)t.tube("dark",at.gun,[o*.98,1.1,1.95],[o*.98,2.75,1.9],.1,.09,6,!0,at.black);t.push(-1,.72,.15,0,pn/2).lathe("metal",[at.olive2,at.gun],[[.32,0],[.32,1.7],[0,1.72]],9).pop(),t.push(-1,.72,.15,0,pn/2).lathe("metal",at.gun,[[0,0],[.32,0]],9).pop(),t.cbox("paint",at.olive2,1,.72,1,.52,.62,1.6,.05),t.cbox("cloth",at.canvas,.72,1.22,-.3,.55,.34,.8,.07),t.cbox("paint",at.olive,.78,1.22,1.25,.55,.3,.6,.05);for(let o of $e)t.plan("paint",at.olive2,[[o*.72,-3.75],[o*1.36,-3.55],[o*1.36,-.85],[o*.72,-.65]],[[1.3,0],[1.38,0],[1.42,.04]]),t.cbox("glow",at.tail,o*1.08,1.12,-4.12,.2,.1,.05,0),t.push(o*1.05,.3,-4,0,0,o*.12).cbox("dark",at.steel,0,0,0,.16,1,.18,0).pop(),t.cbox("dark",at.gun,o*1.12,.2,-4,.4,.1,.4,.03);t.push(0,1.05,-2.3).lathe("dark",[at.black,at.gun],[[.95,0],[.95,.22],[.7,.3]],12).pop(),[3.05,-1.45,-2.95].forEach((o,l)=>$e.forEach(c=>{t.bone("wheel"+l+(c<0?"L":"R"),"root",c*1,.63,o);let h=c*(l?.82:.95);t.push(h,.63,o,0,0,-c*pn/2).lathe("rubber",[at.rubber,at.rubber,at.gun],[[.63,0],[.63,.34],[.46,.42],[0,.34]],10).cbox("dark",at.steel,0,.34,0,.16,.07,.8,0).pop()})),t.bone("launcher","hull",0,1.35,-2.3),t.cbox("dark",at.deep,0,1.32,-2.75,1.5,.5,1.5,.08);for(let o of $e)t.side("dark",at.gun,[[-3.75,1.4],[-2.2,1.4],[-2.9,2.3],[-3.6,2.3]],Math.min(o*.8,o*.98),Math.max(o*.8,o*.98));for(let o of $e)t.tube("metal",at.steel,[o*.55,1.75,-2.25],[o*.55,3,-1.35],.09,.07,5);t.bone("box","launcher",0,1.8,-3.3);let e=-4.05,n=-.35,s=1.32,r=1.55;t.side("paint",at.olive2,[[e,r],[n-.1,r],[n-.1,r+1.42],[e,r+1.42]],-s,s,.07);for(let o of $e)t.cbox("paint",at.olive,o*(s+.02),r+.5,-2.6,.1,.4,2.2,.03);t.plan("paint",i,bi(-1.08,1.08,-3.75,-1.95,.16),[[r+1.39,0],[r+1.45,.03]]);for(let o of $e)t.cbox("dark",at.gun,o*.98,r+1.4,-1.2,.12,.09,1.1,.02);t.cbox("dark",at.black,0,r+.1,n-.16,2.42,1.22,.1,0),t.cbox("dark",at.gun,0,r-.06,n-.62,2.78,1.56,.2,.05);let a=[];[5,4,5].forEach((o,l)=>{for(let c=0;c<o;c++)a.push([(c-(o-1)/2)*.49,r+.29+l*.42])});for(let[o,l]of a)t.push(o,l,n-.1,0,pn/2).lathe("dark",[at.steel,at.black],[[.235,.1],[.175,.13],[0,-.02]],6,{off:.5}).pop();t.cbox("dark",at.black,0,r+.12,e-.06,2.2,1.15,.1,0);for(let o of $e)t.cbox("dark",at.gun,o*1.05,r+1.4,e+.16,.26,.07,.26,0),t.push(o*1.05,r+1.46,e+.16).lathe("glow",at.amber,[[.1,0],[.09,.13],[0,.17]],6).pop(),t.halo(at.amber,.7,o*1.05,r+1.55,e+.16,.45,.003);return t.occlude(.2).done(jr.hard,{box:[-.5,0,0]})}function Rp(i=wr.me){let t=bs(qs("rain"+i,()=>Xw(i))),e=t.userData,n=e.parts;return e.wheels=Object.keys(n).filter(s=>s.startsWith("wheel")).map(s=>n[s]),e.roll=(s,r=0)=>e.wheels.forEach((a,o)=>a.rotation.set(s/.63,o<2?r:0,0,"YXZ")),e.fire=s=>{n.box.rotation.x=-.5-.05*Mr(s,0,.06,.4)},e.muzzle=new Ke,e.muzzle.position.set(0,.45,3.1),n.box.add(e.muzzle),e.breech=new Ke,e.breech.position.set(0,.45,-1.1),n.box.add(e.breech),t}function Yw(i){let t=new Wi;return Ra.forEach(([e,n],s)=>{let r=s===4,a="m"+s;t.push(e,0,n,0,0,0,H1),t.bone(a,"root",0,0,0),t.shadow(0,0,.85,.85,.6),t.pool(at.lantern,.13,0,-.3,1.7,1.7),t.bone(a+"body",a,0,0,0);for(let o of $e){let l=o<0?"L":"R";t.bone(a+"thigh"+l,a+"body",o*.13,.9,0),t.loft("cloth",at.deep,[bi(o*.13-.1,o*.13+.1,-.12,.12),bi(o*.14-.08,o*.14+.08,-.09,.1)].map((c,h)=>c.map(([u,f])=>[u,h?.46:.96,f])),{cap:!1}),t.bone(a+"shin"+l,a+"thigh"+l,o*.14,.48,0),t.loft("cloth",at.deep,[bi(o*.14-.08,o*.14+.08,-.09,.09),bi(o*.15-.06,o*.15+.06,-.07,.07)].map((c,h)=>c.map(([u,f])=>[u,h?.1:.5,f])),{cap:!1}),t.cbox("rubber",at.black,o*.15,0,.05,.15,.13,.32,0)}t.bone(a+"torso",a+"body",0,.92,0),t.loft("cloth",at.olive2,[bi(-.19,.19,-.13,.13),bi(-.24,.24,-.15,.16)].map((o,l)=>o.map(([c,h])=>[c,l?1.2:.86,h])),{cap:!1}),t.plan("cloth",[at.olive2,i],bi(-.42,.42,-.33,.25,.15),[[.98,-.04],[1.28,.05],[1.53,.21]],{cap:at.olive2}),t.cbox("cloth",at.canvas,0,.98,-.36,.42,.44,.24,.06),t.push(0,0,.02).lathe("dark",[at.skin,at.gun,at.olive2],[[.11,1.5],[.21,1.67],[.19,1.82],[0,1.91]],6).pop(),t.tube("dark",at.gun,[0,1.36,-.4],[0,1.78,-.5],.02,.02,3),t.cbox("glowS",at.lantern,0,1.58,-.56,.13,.17,.13,0),t.cbox("dark",at.black,0,1.75,-.56,.16,.04,.16,0),t.halo(at.lantern,1.1,0,1.66,-.56,.36,.0045),r&&t.tube("dark",at.steel,[-.18,1.4,-.42],[-.3,3,-.6],.016,.01,3),t.bone(a+"arms",a+"torso",0,1.36,.05);for(let o of $e){let l=o<0?[-.02,1.22,.62]:[.14,1.18,.3],c=[o*.36,1.1,.2];t.tube("cloth",at.olive2,[o*.3,1.4,.02],c,.09,.075,4),t.tube("cloth",at.olive2,c,l,.075,.055,4)}t.cbox("dark",at.gun,.1,1.2,.42,.075,.13,.85,0),t.tube("dark",at.black,[.1,1.28,.8],[.1,1.28,1.3],.03,.025,3),t.pop()}),t.occlude(.13,.8).done()}function Cp(i=wr.me){let t=bs(qs("wick"+i,()=>Yw(i))),e=t.userData,n=e.parts;return e.soldiers=Ra.map((s,r)=>({root:n["m"+r],body:n[`m${r}body`],torso:n[`m${r}torso`],arms:n[`m${r}arms`],legs:["L","R"].map(a=>[n[`m${r}thigh${a}`],n[`m${r}shin${a}`]]),kneels:!!Ra[r][2]})),e.pose=(s,r="aim",a=-1)=>e.soldiers.forEach((o,l)=>{if(a>=0&&a!==l)return;let c=r==="aim"&&o.kneels,h=r==="walk",u=s*7.5+l*1.9,f=Math.sin(u);o.body.position.y=c?-.42*H1:h?.04*Math.abs(f):0,o.legs.forEach(([d,x],p)=>{let m=p?-1:1;c?(d.rotation.x=p?.15:-1.45,x.rotation.x=p?1.35:1.45):h?(d.rotation.x=-.62*f*m,x.rotation.x=.75*Math.max(0,Math.cos(u)*m)):(d.rotation.x=p?.2:-.22,x.rotation.x=.1)}),o.torso.rotation.set(h?.2:c?.1:.13,h?.12*f:0,0),o.arms.rotation.x=h?.45:r==="stand"?.5:-.02}),e.pose(0,"aim"),t}function Zw(i){let t=new Wi;t.bone("ground","root",0,0,0),t.shadow(0,0,4.4,2.6,.5),t.pool("#fff0d0",.34,0,2.2,4.4,4.4),t.bone("body","root",0,0,0);let e=(n,s,r,a,o=.32)=>{let l=a-r,c=r+l*.5;return[[-s*.55,r,n],[s*.55,r,n],[s,c-l*o*.5,n],[s,c+l*o*.35,n],[s*.5,a,n],[-s*.5,a,n],[-s,c+l*o*.35,n],[-s,c-l*o*.5,n]]};t.loft("paint",[at.olive2,at.olive,at.olive,at.olive2,at.olive2,at.gun],[e(3.15,.16,-.42,-.12),e(2.7,.42,-.62,.12),e(1.5,.66,-.75,.66),e(-.3,.74,-.7,.78),e(-1.7,.5,-.42,.6),e(-2.5,.2,0,.42),e(-6.4,.09,.22,.4)]),t.loft("glass",at.glass,[[[-.24,.12,2.72],[.24,.12,2.72],[.45,.24,2.3],[.33,.72,1.5],[-.33,.72,1.5],[-.45,.24,2.3]],[[-.18,.22,2.6],[.18,.22,2.6],[.36,.36,2.2],[.25,.84,1.42],[-.25,.84,1.42],[-.36,.36,2.2]]]),t.plan("paint",i,[[-.3,.95],[.3,.95],[.36,-.9],[.12,-1.9],[-.12,-1.9],[-.36,-.9]],[[.74,0],[.84,.05]]),t.cbox("dark",at.black,0,.83,.55,.36,.1,.5,.02);for(let n of $e){let s=n*$w;t.loft("paint",at.olive2,[[-.55,.1,-.25,.1],[.55,.1,.55,.1]].map((r,a)=>{let o=a?n*.95:n*.5;return[[o,.05,.8-a*.25],[o,.38,.6-a*.2],[o,.38,-.75+a*.2],[o,.05,-.9+a*.25]]}),{cap:!1}),t.push(s,0,0),t.bone(n<0?"ductL":"ductR","body",0,0,0),t.lathe("paint",[at.olive2,at.olive,i,at.deep,at.black],[[hi-.14,-.34],[hi,.02],[hi-.05,.36],[hi-.27,.46],[hi-.36,.3],[hi-.3,-.34]],22);for(let r=0;r<3;r++){let a=r*2*pn/3+(n>0?.5:-.5)+pn/2;t.tube("dark",at.gun,[0,-.12,0],[Math.cos(a)*(hi-.3),-.12,Math.sin(a)*(hi-.3)],.06,.05,4)}t.lathe("dark",[at.gun,at.gun],[[.26,-.3],[.3,.1]],8),t.cbox("glow",n<0?"#ff2414":"#eaf2ff",n*(hi+.02),.02,0,.1,.14,.24,0),t.halo(n<0?"#ff2414":"#eaf2ff",.6,n*(hi+.1),.09,0,.4,.003),t.pop(),t.bone(n<0?"rotorL":"rotorR",n<0?"ductL":"ductR",s,.16,0),t.push(s,.16,0);for(let r=0;r<4;r++){let a=r*pn/2;t.push(0,0,0,a),t.loft("dark",at.gun,[[[.2,.09,-.1],[.2,.13,-.1],[.2,0,.14],[.2,-.04,.14]],[[hi-.4,.05,-.17],[hi-.4,.08,-.17],[hi-.4,0,.16],[hi-.4,-.03,.16]]]),t.pop()}t.lathe("dark",[at.steel,i],[[.3,-.02],[.24,.2],[0,.3]],8),t.decal(4,"#5c6b78",.1,0,.1,0,hi-.32,hi-.32),t.pop(),t.on("body"),t.push(n*.1,.3,-6.05,0,0,-n*.75).loft("paint",at.olive,[[[-.03,0,.45],[.03,0,.45],[.03,0,-.4],[-.03,0,-.4]],[[-.03,1.25,-.25],[.03,1.25,-.25],[.03,1.25,-.75],[-.03,1.25,-.75]]]).pop(),t.push(n*.82,-.62,-.55,0,pn/2).lathe("dark",[at.gun,at.olive2,at.black],[[0,0],[.2,.1],[.22,1.5],[0,1.45]],7).pop()}t.cbox("dark",at.black,0,-.86,1.15,.4,.16,.4,0),t.push(0,-.84,1.15,0,pn).lathe("glow","#fff0d0",[[.17,0],[.15,.08],[0,.1]],8).pop(),t.bone("gun","body",0,-.62,2.1),t.push(0,-.95,2.1).lathe("dark",[at.black,at.gun,at.gun],[[0,0],[.2,.04],[.26,.2],[.2,.36]],8).pop();for(let n of $e)t.tube("metal",at.steel,[n*.09,-.8,2.2],[n*.09,-.8,3.9],.055,.045,5,!0,at.black);return t.bone("beam","root",0,-.8,1.15),t.shaft("#fff0d0",.085,[0,-.8,1.15],[0,-1.8,1.15],.14,1,18),t.occlude(.2).done()}function Pp(i=wr.me){let t=bs(qs("owl"+i,()=>Zw(i))),e=t.userData,n=e.parts;return e.rotors=[n.rotorL,n.rotorR],e.spin=s=>{n.rotorL.rotation.y=s*24,n.rotorR.rotation.y=-s*24},e.setAltitude=s=>{n.ground.position.y=-s,n.beam.scale.set(3.4,s-.8,3.4)},e.setAltitude(12),e.fx.frustumCulled=!1,e.lean=(s,r)=>{n.body.rotation.set(s,0,r)},e.muzzle=new Ke,e.muzzle.position.set(0,-.18,1.9),n.gun.add(e.muzzle),t}function Ip(i){let t=i.userData,e=t.parts;return{P:e,leg:(r,a,o)=>{e["thigh"+r].rotation.x+=a,e["shin"+r].rotation.x+=o},arm:(r,a,o,l=0)=>{e["arm"+r].rotation.x+=a,e["fore"+r].rotation.x+=o,e["arm"+r].rotation.z+=(r==="L"?-1:1)*l}}}function Jw(){let i=new Wi,t="#a19e93",e="#2c3038";i.shadow(0,.15,1.7,1.35,.78),i.bone("hips","root",0,1.02,-.2).bone("spine","hips",0,1.2,-.15).bone("head","spine",0,1.95,.5);for(let s of $e){let r=s<0?"L":"R",a=s<0?1:1.12;i.bone("arm"+r,"spine",s*.8,1.98,.15).bone("fore"+r,"arm"+r,s*1.12*a,1.2,.38).bone("thigh"+r,"hips",s*.3,1,-.2).bone("shin"+r,"thigh"+r,s*.4,.55,-.02)}let n=[["hips",[-.18,1.02,-.24],[.18,1.02,-.24],.3,.3],["spine",[0,1.2,-.1],[0,1.5,.05],.4,.42,{sq:[1.15,1,1]}],["spine",[-.36,2,-.16],[.36,2.02,-.16],.47,.47],["spine",[0,2.3,-.3],[0,1.75,-.42],.3,.28],["head",[0,1.92,.5],[0,1.88,.8],.26,.21],["head",[0,1.88,.92],[0,1.72,1.04],.2,.15,{k:.07}]];for(let s of $e){let r=s<0?"L":"R",a=s<0?1:1.12;n.push(["spine",[s*.3,1.74,.3],[s*.5,1.8,.24],.26,.26],["spine",[s*.25,2.28,.14],[s*.7,2.18,.08],.22,.26],["arm"+r,[s*.84,2.05,.1],[s*.86,2.02,.12],.37,.37],["arm"+r,[s*.92,1.75,.22],[s*1.04,1.4,.34],.26,.22],["fore"+r,[s*1.08*a,1.24,.38],[s*1.14*a,.92,.5],.2,.33*a],["fore"+r,[s*1.14*a,.92,.5],[s*1.14*a,.55,.62],.33*a,.25*a],["fore"+r,[s*1.12*a,.38,.72],[s*1.08*a,.34,.82],.28*a,.26*a]);for(let o=0;o<3;o++)n.push(["fore"+r,[s*(.9+o*.2)*a,.32,.98],[s*(.9+o*.2)*a,.16,.92],.13,.12,{k:.05}]);n.push(["thigh"+r,[s*.28,1,-.22],[s*.42,.58,.02],.27,.19],["shin"+r,[s*.42,.52,0],[s*.44,.16,-.16],.18,.13],["shin"+r,[s*.44,.1,-.14],[s*.5,.08,.22],.13,.11])}i.sculpt(n,{cell:.115,tris:540,k:.1,soft:.06,paint:(s,r,a)=>{let o=/hips|thigh|shin/.test(a)&&s.y>.26&&s.y<1.25,l=a.startsWith("fore")&&s.y<.5;return[o?e:l?"#6f5a54":s.z<-.3&&Math.abs(s.x)<.28?"#6f6964":t,o?[.8,0,.04,0]:[.42,0,.09,0]]}}),i.on("head");for(let s of $e)i.cbox("eye","#ff9a3c",s*.085,1.915,1.1,.04,.03,.04,0),i.push(s*.07,1.7,1.17).lathe("bone","#b5a88c",[[.03,0],[0,.1]],4).pop();return i.cbox("hide","#140b0c",0,1.68,1.1,.24,.07,.1,0),i.done(jr.brute)}function Lp(){let i=bs(qs("brute",Jw)),t=i.userData,{P:e,leg:n,arm:s}=Ip(i);return t.pose=(r,a="walk")=>{if(Tp(e),a==="walk"){let o=r*4.2,l=Math.sin(o),c=Math.cos(o);n("L",-.5*l,.55*Math.max(0,c)),n("R",.5*l,.55*Math.max(0,-c)),s("L",.42*l,-.12-.15*c),s("R",-.42*l,-.12+.15*c),e.hips.position.y+=.05*Math.abs(c)-.03,e.spine.rotation.set(.06+.04*Math.cos(2*o),.14*l,.07*l),e.head.rotation.set(-.08,-.12*l,0)}if(a==="attack"){let o=r%1.3,l=Mr(o,0,.5,.68),c=Mr(o,.6,.7,1.25);e.spine.rotation.x=-.45*l+.4*c,s("L",-2.5*l-.55*c,-.5*l,.15*l),s("R",-2.5*l-.55*c,-.5*l,.15*l),e.head.rotation.x=-.3*c,n("L",-.25,.3),n("R",.3,.15)}if(a==="die"){let o=Qr(r/.9);e.hips.position.y-=.58*o,e.hips.rotation.x=1.25*o,e.hips.position.z+=.4*o,n("L",.2*o,.5*o),n("R",-.1*o,.2*o),s("L",-1.1*o,-.2*o,.5*o),s("R",-.4*o,.2*o,.7*o),e.head.rotation.set(-.4*o,.5*o,0)}},t.pose(0),i}function jw(){let i=new Wi,t="#6e5f62",e=[[.03,1.4,.2,.3],[-.13,1.18,.24,.27],[.16,1.1,.2,.22],[-.02,1,.3,.17],[0,2.02,.27,.2],[.06,1.9,.3,.17],[-.17,1.86,-.2,.17],[.16,1.64,-.24,.14]];i.shadow(0,0,.95,.85,.6),i.pool("#6cff10",.07,0,.4,2.3,2.3),i.bone("hips","root",0,1.04,0).bone("spine","hips",0,1.1,-.05).bone("head","spine",0,1.95,-.02);let n=[["hips",[-.1,1.02,-.05],[.1,1.02,-.05],.13,.13],["spine",[0,1.1,-.08],[0,1.85,-.12],.13,.15],["spine",[-.3,1.84,-.08],[.3,1.84,-.08],.1,.1],["head",[0,1.95,-.05],[0,2.3,.06],.09,.1,{k:.06}],["head",[0,2.36,.06],[0,2.4,.26],.13,.09,{k:.05}],["head",[0,2.26,.12],[0,2.24,.3],.07,.055,{k:.03}]];e.forEach(([r,a,o,l],c)=>n.push([c===4||c===5?"head":"spine",[r,a,o],[r,a-l*.25,o],l,l*1.05,{k:.07}])),i.sculpt(n,{cell:.075,tris:350,k:.09,soft:.06,paint:(r,a)=>{let o=0;for(let[l,c,h,u]of e){let f=Math.hypot(r.x-l,r.y-c+u*.12,r.z-h)/u;o=Math.max(o,1-Math.abs(f-1)*3.2)}return o=Math.max(0,o)*Kw(.95,.5,a.y),[o>.35?"#2f3018":t,[o>.35?.2:.48,0,.06,Math.min(.72,o)]]}});let s=(r,a,o,l,c)=>{i.on(r),i.tube("hide",t,a,o,l,c,5)};for(let r of $e){let a=r<0?"L":"R";i.bone("arm"+a,"spine",r*.34,1.84,-.08),i.bone("fore"+a,"arm"+a,r*.56,1.34,0),s("arm"+a,[r*.32,1.86,-.08],[r*.57,1.32,0],.085,.055),s("fore"+a,[r*.56,1.38,-.02],[r*.64,.78,.3],.062,.042),i.tube("hide","#3a3032",[r*.64,.82,.28],[r*.66,.5,.46],.07,.01,4),i.bone("thigh"+a,"hips",r*.12,1.04,-.04),i.bone("shin"+a,"thigh"+a,r*.22,.56,.12),s("thigh"+a,[r*.11,1.06,-.05],[r*.22,.52,.13],.1,.065),s("shin"+a,[r*.22,.58,.12],[r*.22,.06,-.08],.068,.045),i.cbox("hide","#3a3032",r*.2,0,.04,.12,.08,.3,0)}i.on("head");for(let r of $e)i.cbox("eye","#ffb45a",r*.06,2.42,.33,.035,.03,.03,0);return i.on("spine"),i.halo("#6cff10",.13,0,1.5,.3,1,.006),i.done(jr.spitter)}function Dp(){let i=bs(qs("spitter",jw)),t=i.userData,{P:e,leg:n,arm:s}=Ip(i);return t.muzzle=new Ke,t.muzzle.position.set(0,.5,.3),e.head.add(t.muzzle),t.pose=(r,a="walk")=>{if(Tp(e),a==="walk"){let o=r*5,l=Math.sin(o),c=Math.cos(o);n("L",-.6*l,.8*Math.max(0,c)),n("R",.6*l,.8*Math.max(0,-c)),s("L",.35*l-.2,-.3),s("R",-.35*l-.2,-.3),e.hips.position.y+=.04*Math.abs(c),e.spine.rotation.set(-.12,.16*l,.08*c),e.head.rotation.set(.1,0,.1*l)}if(a==="attack"){let o=r%1.5,l=Mr(o,0,.7,.85),c=Mr(o,.78,.88,1.4);e.spine.rotation.x=-.45*l+.5*c,e.head.rotation.x=-.5*l+.35*c,e.spine.scale.setScalar(1+.12*l),s("L",.5*l-.9*c,-.4,.7*l),s("R",.5*l-.9*c,-.4,.7*l),n("L",-.35,.4),n("R",.3,.2)}else e.spine.scale.setScalar(1);if(a==="die"){let o=Qr(r/.8);e.hips.position.y-=.78*o,e.hips.rotation.x=-1.4*o,n("L",-.3*o,.8*o),n("R",.15*o,.2*o),s("L",-.6*o,0,.9*o),s("R",.1*o,0,.7*o),e.head.rotation.x=-.3*o,e.spine.scale.setScalar(1-.22*o)}},t.pose(0),i}function Qw(){let i=new Wi,t=Jn(11),e="#1d1c1f",n="#2b2a2d";i.shadow(0,-.3,5.4,6,.85),i.bone("floor","root",0,0,6),i.pool("#ff5a14",.55,0,6,5.4,5.4),i.bone("hips","root",0,3.2,-3).bone("spine","hips",0,3.4,-2.6).bone("chest","spine",0,4.4,-.8).bone("head","chest",0,6.4,1.3).bone("jaw","head",0,6.05,2.1);for(let o of $e){let l=o<0?"L":"R";i.bone("arm"+l,"chest",o*2.5,5.6,1).bone("fore"+l,"arm"+l,o*3.6,3.1,2).bone("hand"+l,"fore"+l,o*3.8,1,3).bone("thigh"+l,"hips",o*1.6,3.1,-3).bone("shin"+l,"thigh"+l,o*2.4,1.6,-2.2)}let s=[["hips",[-.9,3.3,-3.3],[.9,3.3,-3.3],1.45,1.45],["spine",[0,3.9,-2.6],[0,4.9,-1.2],1.7,2.1,{sq:[1.3,1,1]}],["chest",[0,4.9,-.4],[0,4.5,1.9],2.1,1.75,{sq:[1.25,1,1]}],["chest",[-1.1,6.2,-1.1],[1.2,6.5,-.5],1.85,1.7],["head",[0,6.5,.8],[0,6.75,1.9],1.1,.8],["head",[0,6.75,2.1],[0,6.35,3.2],.76,.42,{k:.3}],["jaw",[0,5.95,2.3],[0,5.55,3.15],.42,.26,{k:.15}]];for(let o of $e){let l=o<0?"L":"R",c=o<0?1.08:1;s.push(["arm"+l,[o*2.5,5.85,.6],[o*3.5,3.3,1.9],1.4*c,.95*c],["fore"+l,[o*3.6,3.1,2],[o*3.8,1.3,2.9],.92*c,1.12*c],["hand"+l,[o*3.8,.8,3],[o*3.7,.6,4.1],.95*c,.62*c],["thigh"+l,[o*1.6,3.1,-3],[o*2.4,1.7,-2.2],1.2,.8],["shin"+l,[o*2.4,1.6,-2.2],[o*2.3,.55,-3],.75,.55],["shin"+l,[o*2.3,.45,-3],[o*2.45,.38,-1.9],.5,.42])}let r=[[[0,6.05,2.5],[0,5,3.35],.5,.85],[[0,5,3.35],[0,3.1,3.7],.85,.4]];i.sculpt(s,{cell:.27,tris:2050,k:.5,ck:.3,cut:r,lump:.16,lumpF:1.35,soft:.3,paint:(o,l,c,h)=>{let u=/arm|fore|hand|hips|thigh|shin/.test(c),f=Math.max(0,1-Math.max(0,h)/(c==="chest"?1.5:.8));return u?[l.y>.5?n:e,[.46,0,.16,0]]:[l.y>.5&&h>1?n:e,[.34,0,.16,f>.85?1:f*.5]]}}),i.on("chest"),[-.78,-.27,.24,.74].forEach((o,l)=>{let c=[o*.8,5.85,3],h=[o*1.12,4.75,3.86-Math.abs(o)*.3],u=[o*.95,3.25,3.5-Math.abs(o)*.2];i.tube("bone","#17100f",c,h,.15,.12,4),l===2?i.tube("bone","#17100f",u,[o*1.5,3.95,4.05],.13,.03,4):i.tube("bone","#17100f",h,u,.12,.15,4)}),i.on("head");for(let o of $e)for(let l=0;l<2;l++)i.push(o*(.16+l*.08),6.1,3.35-l*.4,0,pn).lathe("bone","#6d6152",[[.08,0],[0,.34]],4).pop();i.on("jaw");for(let o of $e)for(let l=0;l<2;l++)i.push(o*(.14+l*.08),5.72,3.2-l*.4).lathe("bone","#6d6152",[[.07,0],[0,.34]],4).pop();[["chest",-.9,7,-.9,-.35,-.5,4.6],["chest",.8,7.1,-.7,.3,-.35,5.2],["chest",0,7.2,-.1,-.05,.1,4.2],["chest",1.6,6.8,.1,.6,.05,3.9],["chest",-1.7,6.8,.2,-.62,.1,4.4],["chest",-.2,6.5,-1.9,-.1,-.9,4.3],["chest",1.2,6.3,-1.7,.45,-.85,3.8],["chest",-1.4,6.2,-1.6,-.6,-.75,3.6],["armL",-2.8,6.8,.7,-.95,.1,3.7],["armR",2.8,6.8,.6,.9,.2,4.1],["armR",3.2,6.4,1.2,1.15,.55,2.9],["spine",.4,5.4,-3,.2,-1.05,3.4],["spine",-.7,5.2,-3,-.35,-1.2,3]].forEach(([o,l,c,h,u,f,d],x)=>{i.on(o);let p=[l+u*d*.62,c+d*.86,h+f*d*.62],m=[l-u*.9,c-1.1,h-f*.9],v=t()*6.28,b=1.15+t()*.5,E=[p[0]+Math.cos(v)*b,p[1]+(x%3?.15:-.7),p[2]+Math.sin(v)*b];i.tube("dark",x%4?"#3b4043":"#4d4038",m,p,.15,.1,4),i.tube("dark","#3b4043",p,E,.09,.07,4),i.push(...E,-v+pn/2,0,0).cbox("dark","#30363a",0,-.12,.35,.5,.22,1.15,0).pop()});for(let[o,l,c]of[[[-2.6,9.3,.4],[-1.6,7.6,-.2],[-.2,10.4,0]],[[1.6,10.6,-1.6],[2.2,8,-1],[4.6,9.4,1]]]){i.on("chest");let h=u=>o.map((f,d)=>f*(1-u)**2+2*l[d]*u*(1-u)+c[d]*u*u);for(let u=0;u<4;u++)i.tube("dark","#101214",h(u/4),h((u+1)/4),.05,.05,3)}return i.done(jr.boss)}function kp(){let i=bs(qs("boss",Qw)),t=i.userData,{P:e,leg:n,arm:s}=Ip(i),r=jr.boss.userData.glow,a=new Ft("#ff5a14");return t.heat=o=>{r.copy(a).multiplyScalar(o);let l=Math.max(.001,Math.min(1.25,o));e.floor.scale.set(l,1,l)},t.muzzle=new Ke,t.muzzle.position.set(0,-.5,2.1),e.head.add(t.muzzle),t.pose=(o,l="walk")=>{if(Tp(e),t.heat(l==="die"?1-Qr((o-.5)/2.5):1),l==="walk"){let c=o*1.9,h=Math.sin(c),u=Math.cos(c);s("L",-.3*h,-.3*Math.max(0,u)),s("R",.3*h,-.3*Math.max(0,-u)),e.handL.rotation.x=.3*h,e.handR.rotation.x=-.3*h,n("R",-.32*h,.4*Math.max(0,u)),n("L",.32*h,.4*Math.max(0,-u)),e.hips.position.y+=.12*Math.cos(2*c),e.spine.rotation.set(.02*Math.sin(2*c),.05*h,.05*u),e.chest.rotation.set(0,.05*h,-.04*u),e.head.rotation.set(.05*Math.cos(2*c),-.12*h,0),e.jaw.rotation.x=.12+.08*Math.sin(o*2.3)}if(l==="attack"){let c=o%3.2,h=Mr(c,0,1.3,1.75),u=Mr(c,1.6,1.8,3);e.spine.rotation.x=-.5*h+.12*u,e.chest.rotation.x=-.14*h+.1*u,e.hips.position.y+=.7*h-.3*u,e.hips.position.z+=1*h,e.head.rotation.x=.35*h,e.jaw.rotation.x=.5*h+.25*u,s("L",-1.6*h+.1*u,-.6*h,.3*h),s("R",-1.6*h+.1*u,-.6*h,.3*h),n("L",-.25*h,.3*h),n("R",-.1*h,.15*h),t.heat(1+.8*h)}if(l==="die"){let c=Qr(o/1.6),h=Qr((o-.7)/1.6);e.hips.position.y-=1.9*h,e.spine.rotation.x=.3*c,e.chest.rotation.set(.22*c,0,.16*h),s("L",-.75*c,.7*c,.45*h),s("R",.55*c,-.9*c,.3*h),e.head.rotation.set(.35*c,.3*h,0),e.jaw.rotation.x=.5*c,n("L",-.9*h,1.3*h),n("R",-.7*h,1.1*h)}},t.pose(0),i}function t3(i,t){let e=new Wi,n=Jn(71),s=i/2,r=t===2?i*.24:t===1?1.5:0,a=t===1?-i*.1:0,o=(d,x=.5)=>r&&Math.abs(d-a)<r+x-.5,l=["#6a5f49","#5b5140","#72664e"],c=(d,x,p,m=0,v=0)=>e.scaled(d,x,p,.92,.95,.56,b=>b.lathe("cloth",n.pick(l),[[.44,0],[.5,.12],[.38,.27],[0,.31]],6),m+n.range(-.1,.1),v),h=(d,x,p,m,v,b=0)=>{e.push(d,b,x,p,m,v).side("conc","#6e6e69",[[-.36,0],[.36,0],[.34,.22],[.15,.42],[.11,1],[-.11,1],[-.15,.42],[-.34,.22]],-1.15,1.15,.03),e.cbox("paint","#a34a20",0,.62,.13,.5,.16,.05,0),e.cbox("paint","#8d8a80",.5,.62,.13,.5,.16,.05,0),e.cbox("paint","#8d8a80",-.5,.62,.13,.5,.16,.05,0),e.pop()},u=Math.floor(i/2.55);for(let d=0;d<u;d++){let x=(d-(u-1)/2)*2.55,p=o(x,1.2);if(t===2&&p){d%2&&h(x*1.1,-1.6-n()*1.5,n.range(-1,1),pn/2*.98,0,.35);continue}if(t===1&&p){h(x+.2,.1,.75,.25,0);continue}h(x,1.25,t?n.range(-.16,.16):n.range(-.03,.03),0,0)}for(let d=0;d<4;d++)for(let x=-s+.6+d%2*.42;x<s-.4;x+=.86){let p=Math.abs(x)>s*.52?4:Math.abs(x)>s*.2?3:2;if(!(d>=p||x>s*.22&&x<s*.22+4.6)){if(o(x,d*.5)){(t===1?n()<.5:n()<.35)&&c(x+n.range(-1,1),0,n.range(-2.6,2.4),n()*3);continue}t===1&&d===p-1&&n()<.45||(c(x,d*.27,.1+n.range(-.05,.05)),d===0&&c(x+.3,0,-.5))}}let f=s*.22+2.35+(t===2?1.6:0);e.push(f,0,t===2?-1.3:-.1,pn/2+(t?.3:.06)+(t===2?.6:0),t===1?.06:0,t?-.12:0),e.side("paint",["#30353a","#4d5a62","#30353a"],[[-2.15,.38],[2.1,.38],[2.2,.7],[2.05,.95],[.95,1.06],[-1.75,1.08],[-2.2,.95]],-.92,.92,.08),e.plan("glass",at.glass,bi(-.8,.8,-1.6,.85),[[1.05,0],[1.42,.2]]),e.plan("paint","#4d5a62",bi(-.62,.62,-1.42,.5,.1),[[1.4,0],[1.5,.04]]),e.cbox("dark","#5a3322",0,1,1.45,1.3,.06,.9,0);for(let d of $e)for(let x of[-1.35,1.35])e.push(d*.7,.33,x,0,0,-d*pn/2).lathe("rubber",[at.rubber,at.steel],[[.34,0],[.34,.22],[0,.2]],8).pop();for(let d of $e)e.cbox("dark",at.steel,d*.68,.62,2.12,.34,.16,.08,0),e.cbox("dark","#4a1410",d*.72,.68,-2.14,.3,.14,.08,0);e.pop();for(let d of[-s*.62,-s*.02,s*.6]){if(t===2&&Math.abs(d)<s*.3)continue;let x=t?n.range(-.8,.8):0;e.push(d+x,.62,3.1+x*.4,n.range(0,1.5),t?n.range(-.5,.5):0);for(let[p,m]of[[[-.7,-.6,-.4],[.7,.6,.4]],[[.7,-.6,-.4],[-.7,.6,.4]],[[0,-.5,.8],[0,.6,-.8]]])e.tube("metal","#54483f",p,m,.09,.09,4,!0);e.pop()}for(let d=-s+.4;d<s-.5;d+=.28*.5){if(o(d,.9))continue;let x=T=>{let I=T/.75*pn*2,A=t?.15*Math.sin(T*2):0;return[T+.1*Math.sin(I*2),1.34+A+Math.cos(I)*.36,1.3+Math.sin(I)*.36]},p=x(d),m=x(d+.14),v=.016,b=p.map((T,I)=>new Q(...p)),E=[new Q(...p),new Q(...m),new Q(m[0],m[1]+v,m[2]+v),new Q(p[0],p[1]+v,p[2]+v)];e.emit("metal",[[E[0],E[1],E[2],"#8b9498"],[E[0],E[2],E[3],"#8b9498"],[E[0],E[2],E[1],"#8b9498"],[E[0],E[3],E[2],"#8b9498"]])}if(t<2)for(let[d,x]of[[-s*.36,-1.35],[-s*.36+.75,-1.5]])e.push(d,t?.3:0,x,.4,t&&d<-s*.33?pn/2:0).lathe("metal",["#5a3a2a","#6b4530","#5a3a2a","#2a2422"],[[.3,0],[.3,.42],[.32,.45],[.3,.88],[0,.86]],9).pop();for(let d of $e){let x=t===2||t===1&&d<0,p=t===2?d<0?1.35:.5:t===1&&d<0?.22:0;e.push(d*(s-.1),0,-.55,0,t===2&&d<0?-p:0,t===2&&d<0?0:d*p),e.cbox("conc","#5c5b57",0,0,0,.7,.3,.7,.05),e.tube("dark",at.gun,[0,.3,0],[0,5.5,0],.1,.075,6),e.cbox("dark",at.gun,0,5.4,0,1.5,.1,.1,0);for(let m of $e)e.push(m*.45,5.45,.06,0,.5).cbox("dark",at.gun,0,0,0,.66,.46,.24,.05),e.cbox(x?"glass":"glow",x?at.glass:ju,0,.05,.13,.54,.34,.03,0),e.pop();x||(e.halo(ju,.8,0,5.65,.35,1.3,.007),e.shaft(ju,.07,[0,5.6,.3],[-d*i*.16,.2,17],.5,5,16)),e.pop(),x||e.throwLight(ju,.13,d*s*.6,3,s*.75,24)}if(e.shadow(0,.4,s+.6,2.4,t===2?.3:.55),t===2)for(let d=0;d<26;d++){let x=n.range(-s*.8,s*.8);e.push(x,0,n.range(-3,3.2),n()*3,n.range(-.3,.3)).cbox(n()<.6?"conc":"dark",n.pick(["#5f5e5a","#4a4844","#3a3431"]),0,0,0,n.range(.15,.55),n.range(.08,.28),n.range(.15,.5),0).pop()}return e.occlude(.25,.7).done()}function zp(i=18){let t=new zn,e={},n=t.userData;return n.parts={},n.setState=s=>{let r=e3[s];e[s]??=(()=>{let a=bs(qs(`bar${i}/${r}`,()=>t3(i,r)));return t.add(a),a})();for(let a in e)e[a].visible=a===s;n.state=s,n.body=e[s].userData.body,n.tris=e[s].userData.tris,n.fxTris=e[s].userData.fxTris},n.setState("ok"),t}function s3(){let i=new Wi,t="#5d6260",e="#4a4f4e";i.shadow(0,0,1.2,.9,.6),i.cbox("conc","#66645f",0,0,0,1.5,.18,.85,.03),i.cbox("paint",[t,e],0,.18,0,1.25,1.4,.58,.05),i.plan("paint",e,bi(-.7,.7,-.36,.4),[[1.56,0],[1.62,0],[1.7,.12]],{cap:t});for(let n of $e){i.cbox("paint","#6b706d",n*.3,.3,.3,.54,1.16,.03,0);for(let s=0;s<3;s++)i.cbox("dark",at.black,n*.3,1.12+s*.08,.32,.34,.03,.02,0)}i.cbox("metal",at.steel,.07,.8,.33,.05,.22,.05,0),i.cbox("paint","#a5742a",-.3,.62,.32,.2,.2,.012,0),i.push(.95,0,-.05).lathe("dark",[at.gun,at.gun,at.gun],[[.17,0],[.17,.3],[.07,.38],[.055,4.7]],7).pop(),i.tube("dark",at.gun,[.95,.5,-.05],[.6,.5,-.05],.05,.05,5),i.push(.95,4.7,-.05).lathe("dark",at.gun,[[.05,0],[.2,.06],[.2,.1]],8).pop(),i.push(.95,5.2,-.05).lathe("dark",[at.gun,at.deep],[[.27,0],[.08,.16],[0,.18]],8).pop();for(let n=0;n<4;n++){let s=n*pn/2+.4;i.tube("dark",at.gun,[.95+Math.cos(s)*.2,4.78,-.05+Math.sin(s)*.2],[.95+Math.cos(s)*.2,5.22,-.05+Math.sin(s)*.2],.015,.015,3)}for(let[n,s]of[["lit",n3],["dark",i3]])i.bone(n,"root",.95,5,-.05),i.push(.95,4.8,-.05).lathe("glow",s,[[.13,0],[.16,.2],[.11,.4],[0,.42]],7).pop(),i.cbox("glow",s,.3,1.36,.325,.12,.05,.02,0),i.halo(s,n==="lit"?.9:.75,.95,5,-.05,1.2,.011),i.pool(s,.17,.7,.2,4,4,.2);return i.occlude(.14).done()}function Np(){let i=bs(qs("relay",s3)),t=i.userData,e=t.parts,n=!0;return t.setLit=s=>{n=s,e.lit.scale.setScalar(s?1:1e-4),e.dark.scale.setScalar(s?1e-4:1)},t.tick=s=>{n||e.dark.scale.setScalar(Math.max(1e-4,Qr((Math.sin(s*pn*1.25)+.55)*2)))},t.setLit(!0),i}function Fp(i=15.5,t=.2){return bs(qs(`mark${i}/${t}`,()=>{let n=new Wi,s=(o,l)=>[Math.sin(o)*l,t+.03,Math.cos(o)*l],r=o=>new Ft("#ffc070").multiplyScalar(o),a=(o,l,c,h,u,f=1)=>{for(let d=0;d<f;d++){let x=o+(l-o)*d/f,p=o+(l-o)*(d+1)/f;n.fxTri([s(x,c),s(p,c),s(p,h)],[[0,0],[0,0],[0,0]],6,u),n.fxTri([s(x,c),s(p,h),s(x,h)],[[0,0],[0,0],[0,0]],6,u)}};for(let o=0;o<30;o++){let l=o/30*pn*2,c=pn/30,h=.74;a(l-c,l+c,i,i+.16,r(.55),2);let u=c*h;a(l-u,l-u+.012,i+.5,i+2.6,r(.34)),a(l+u-.012,l+u,i+.5,i+2.6,r(.34)),a(l-u,l+u,i+2.6,i+2.72,r(.34)),n.fxTri([s(l-u*.4,i+1.3),s(l+u*.4,i+1.3),s(l,i+1.95)],[[0,0],[0,0],[0,0]],6,r(.22)),n.push(...s(l,i-.3),l).cbox("dark",at.gun,0,-.03,0,.34,.1,.2,0).cbox("glowS","#ffc070",0,.07,0,.2,.02,.09,0).pop()}return n.done()}))}var wr,Ep,at,$e,pn,Sp,qs,Qr,Mr,Tp,Ra,H1,$w,hi,Kw,ju,e3,n3,i3,ko=Gn(()=>{on();vr();wp();wr={me:"#ff7a1a",mate:"#19c3e6",other:"#d9dde0"},Ep=i=>{Ku.value=i},at={olive:"#4c5446",olive2:"#3c433a",deep:"#262b28",gun:"#2b3033",steel:"#596063",black:"#0d0f10",rubber:"#121314",canvas:"#5b5342",glass:"#0c1419",warm:"#ffe2b0",lantern:"#ff9836",tail:"#ff2a16",amber:"#ffa11f",skin:"#a07a60",wood:"#4a3a2a"},$e=[-1,1],pn=Math.PI,Sp=new Map,qs=(i,t)=>(Sp.has(i)||Sp.set(i,t()),Sp.get(i)),Qr=i=>{let t=Math.min(1,Math.max(0,i));return t*t*(3-2*t)},Mr=(i,t,e,n)=>Qr((i-t)/(e-t))*(1-Qr((i-e)/(n-e))),Tp=i=>{for(let t of Object.values(i))t.position.copy(t.userData.p0),t.rotation.copy(t.userData.r0)};Ra=[[-1.05,1.5,1],[1.15,1.35,1],[-2.2,.1,0],[2.3,-.1,0],[-.75,-1.25,0],[1,-1.5,0]],H1=1.22;$w=2.6,hi=2.2;Kw=(i,t,e)=>i+(t-i)*Math.max(0,e);ju="#e4eeff";e3={ok:0,hurt:1,broken:2};n3="#ff8f24",i3="#ff2a14"});on();var So=[[-140,5],[-62,6],[0,9],[70,6],[142,5]],rc=[[-145,5],[-70,6],[0,9],[72,6]],wa=204,$i=184,Ug=[117,141],Og=[{x:-62,z0:117,z1:144,half:6},{x:70,z0:117,z1:144,half:6}],Ai={x:2,z:0,r:13},Vs=(i,t,e,n,s,r)=>({x:i,z:t,d:[e,n],half:s,side:r}),ac=[Vs(-62,-184,0,-1,6,"N"),Vs(0,-184,0,-1,9,"N"),Vs(70,-184,0,-1,6,"N"),Vs(184,-70,1,0,6,"E"),Vs(184,0,1,0,9,"E"),Vs(184,72,1,0,6,"E"),Vs(70,144,0,1,6,"S"),Vs(-62,144,0,1,6,"S"),Vs(-184,72,-1,0,6,"W"),Vs(-184,-70,-1,0,6,"W")].map((i,t)=>({id:t+1,...i})),gw=[[-62,-70],[0,-70],[70,-70],[70,0],[70,72],[0,72],[-62,72],[-62,0]],Bg=[[-140,-196,0],[142,-196,0],[-196,-145,1],[196,-145,1],[-196,0,1]],Hg=(i,t,e)=>{let n=[],s=t;for(let[r,a]of i)n.push([s,r-a]),s=r+a;return n.push([s,e]),n},nc=Hg(So,-wa,wa),ic=[...Hg(rc,-wa,wa).slice(0,4),[78,116]],np=[1,1],ip=[4,3],sp=(i,t)=>(i===2||i===3)&&(t===2||t===3),Yr=[],sc=[];for(let i=0;i<5;i++)for(let t=0;t<6;t++){if(sp(t,i)){t===2&&i===2&&Yr.push({id:Yr.length,block:[2,2],ring:2,rect:[nc[2][0],ic[2][0],nc[3][1],ic[3][1]],relay:[20,14]}),sc[i*6+t]=sp(t,i)&&!(t===2&&i===2)?sc[14]:Yr.length-1;continue}let[e,n]=nc[t],[s,r]=ic[i],a=t===0||t===5||i===0||i===4?0:1,o=[t<=2?n-1.7:e+1.7,i<=2?r-1.7:s+1.7];sc[i*6+t]=Yr.length,Yr.push({id:Yr.length,block:[t,i],ring:a,rect:[e,s,n,r],relay:o})}var xw=Yr.findIndex(i=>i.ring===2),Ng=(i,t)=>{let e=0;for(;e<t.length&&i>=t[e][0];)e++;return e};function oc(i,t){return Math.abs(i)>wa||t<-wa||t>144?255:sc[Ng(t,rc)*6+Ng(i,So)]}function Gg(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Fg=i=>Math.ceil(i/3)*3,zu=i=>Math.floor(i/3)*3,Vg=3.2,lc=[],Wg=[],Nu=null,$r=null;{let i=Gg(909),t=(e,n,s,r,a,o,l="house")=>lc.push({id:lc.length,x0:e,x1:n,z0:s,z1:r,floors:a,h:a*Vg,zone:oc((e+n)/2,(s+r)/2),block:o,kind:l});nc.forEach(([e,n],s)=>ic.forEach(([r,a],o)=>{let l=Fg(e+3.5),c=zu(n-3.5),h=Fg(r+3.5),u=zu(a-3.5),f=c-l,d=u-h,x=sp(s,o),p=[s,o];if(s===ip[0]&&o===ip[1]){$r={x0:e,x1:n,z0:r,z1:a,zone:sc[o*6+s]};return}if(s===np[0]&&o===np[1]){t(l,c,h,h+21,6,p,"hospital"),t(l,l+21,h+21,u,4,p,"hospital"),Nu={x:c-14,z:u-13,r:10};return}let m=f>36?2:1,v=d>36?2:1,b=zu((f-(m-1)*6)/m),E=zu((d-(v-1)*6)/v);for(let T=0;T<m;T++)for(let I=0;I<v;I++){let A=T?c-b:l,y=I?u-E:h,M=A+b/2,z=y+E/2,U=[i(),i(),i(),i(),i()];if(x&&Math.hypot(M-Ai.x,z-Ai.z)<47)continue;if(!x&&U[0]<.07){Wg.push({x0:A,x1:A+b,z0:y,z1:y+E,zone:oc(M,z)});continue}let g=Math.hypot(M,z)<110;t(A,A+b-(U[1]<.4?3:0),y,y+E-(U[2]<.4?3:0),g?4+Math.floor(U[3]*5):U[4]<.1?9:3+Math.floor(U[3]*3),p)}}))}var Ma=(i,t,e,n={})=>({id:i,x:t,z:e,r:8,zone:oc(t,e),air:!1,always:!1,...n}),vw=[Ma(0,28,24,{always:!0}),Ma(1,-10.7,-92),Ma(2,92,10.7),Ma(3,10.7,91),Ma(4,-104,-10.7),Ma(5,-24,-26,{air:!0,always:!0,r:10}),Ma(6,Nu.x,Nu.z,{air:!0,r:10})],rp=[];{let i=Gg(417),t=(n,s,r)=>!s.some(([a,o])=>Math.abs(n-a)<o+r),e=(n,s,r,a,o)=>rp.push({id:rp.length,type:n,x:s,z:r,ry:a,s:o,r:n==="lamp"?.4:.6*o,solid:!1});for(let[n,s]of So)for(let r=-178,a=0;r<112;r+=27,a++)if(t(r,rc,3)){let o=a%2?1:-1;e("lamp",n+o*(s+.8),r,-o*Math.PI/2,1)}for(let[n,s]of rc)for(let r=-178,a=0;r<182;r+=27,a++)if(t(r,So,3)){let o=a%2?1:-1;e("lamp",r,n+o*(s+.8),o>0?Math.PI:0,1)}for(let n=-178;n<182;n+=22)t(n,So,2)&&e("lamp",n,115,Math.PI,1);for(let n=0;n<18;n++){let s=n/18*6.283;Math.abs(Math.cos(s))<=.94&&Math.abs(Math.sin(s))<=.94&&e("tree",Ai.x+Math.cos(s)*27,Ai.z+Math.sin(s)*27,0,1)}for(let n=0;n<30;n++)e("tree",$r.x0+5+i()*($r.x1-$r.x0-10),$r.z0+5+i()*($r.z1-$r.z0-10),0,1+i()*.6)}var qg={n:160,cell:4,x0:-320,z0:-320},xn=qg.n,Zr=(i,t)=>t*xn+i,Xg=(i,t)=>{let e=Math.floor((i+320)/4),n=Math.floor((t+320)/4);return e<0||n<0||e>=xn||n>=xn?-1:Zr(e,n)},Yg=i=>i%xn*4-318,$g=i=>Math.floor(i/xn)*4-318,Zg=(i,t,e)=>{for(let n of lc)if(i>n.x0-e&&i<n.x1+e&&t>n.z0-e&&t<n.z1+e)return!0;return!1},yw=4;function op(i,t){for(let e=0;e<ac.length;e++){let n=ac[e],s=(i-n.x)*n.d[0]+(t-n.z)*n.d[1],r=Math.abs((i-n.x)*n.d[1])+Math.abs((t-n.z)*n.d[0]);if(s>0&&r<=n.half+yw)return e}return-1}function Kg(i,t,e){if(Math.abs(i)<=$i-e&&t>=-$i+e&&t<=Ug[0]-e)return!0;for(let n of Og)if(Math.abs(i-n.x)<=n.half+.5-e&&t>=n.z0-2*e-1&&t<=n.z1-e)return!0;for(let[n,s,r]of Bg){let a=r?i:t,o=r?t-s:i-n,l=Math.sign(r?n:s),c=a*l;if(Math.abs(o)<=8-e&&c>=$i-2*e-1&&c<=192-e)return!0}return!1}function Jg(i,t){return op(i,t)<0&&!Kg(i,t,0)?!1:Math.hypot(i-Ai.x,t-Ai.z)>=Ai.r&&!Zg(i,t,0)}var Zi={...qg,walk:new Uint8Array(xn*xn),zone:new Uint8Array(xn*xn).fill(255),solid:new Uint8Array(xn*xn),outside:new Uint8Array(xn*xn),gate:new Uint8Array(xn*xn).fill(255),nav:new Uint8Array(xn*xn)},jg=Array.from({length:xn*xn},()=>null);for(let i of lc)for(let t=Math.floor((i.z0+316)/4);t<=Math.floor((i.z1+324)/4);t++)for(let e=Math.floor((i.x0+316)/4);e<=Math.floor((i.x1+324)/4);e++)(jg[Zr(e,t)]??=[]).push(i);function Qg(i,t,e){if(!Kg(i,t,e)||Math.hypot(i-Ai.x,t-Ai.z)<Ai.r+e)return!1;let n=jg[Xg(i,t)];if(n){for(let s of n)if(i>s.x0-e&&i<s.x1+e&&t>s.z0-e&&t<s.z1+e)return!1}return!0}var t1=ac.map(()=>({wall:[],front:[],approach:[],spawn:[]})),ap=[84,136];for(let i=0;i<xn*xn;i++){let t=Yg(i),e=$g(i),n=op(t,e);if(Zi.walk[i]=Jg(t,e)?1:0,Zi.zone[i]=oc(t,e),Zi.solid[i]=Zg(t,e,0)||Math.hypot(t-Ai.x,e-Ai.z)<Ai.r?1:0,Zi.nav[i]=Qg(t,e,2.5)?1:0,n>=0&&Zi.walk[i]){let s=ac[n],r=(t-s.x)*s.d[0]+(e-s.z)*s.d[1],a=t1[n];if(r>ap[1]){Zi.walk[i]=0;continue}Zi.outside[i]=1,a.approach.push(i),r<4?(a.wall.push(i),Zi.gate[i]=n):r<8&&a.front.push(i),r>=ap[0]&&a.spawn.push(i)}}var e1=[];{let i=(n,s,r)=>{let a=null;for(let o=0;o<=xn;o++){let l=o<xn&&Zi.walk[n(o)]&&!Zi.walk[s(o)]&&!Zi.solid[s(o)];l&&a===null&&(a=o),!l&&a!==null&&(e1.push(r(a*4-320,o*4-320)),a=null)}},t=(-$i+320)/4,e=($i+320)/4-1;i(n=>Zr(n,t),n=>Zr(n,t-1),(n,s)=>[n,-$i,s,-$i]),i(n=>Zr(t,n),n=>Zr(t-1,n),(n,s)=>[-$i,n,-$i,s]),i(n=>Zr(e,n),n=>Zr(e+1,n),(n,s)=>[$i,n,$i,s])}var _t={RV:So,RH:rc,EDGE:wa,LINE:$i,CANAL:Ug,BRIDGES:Og,TOWER:Ai,GATES:ac,MID:gw,BLOCKED:Bg,BX:nc,BZ:ic,HOSPITAL:np,PARK:ip,FLOOR_H:Vg,CORE_ZONE:xw,SPAWN_DEPTH:ap,zones:Yr,buildings:lc,lots:Wg,helipad:Nu,park:$r,depots:vw,props:rp,fences:e1,grid:Zi,gateCells:t1,walkable:Jg,unitFree:Qg,zoneAt:oc,approachAt:op,cellOf:Xg,cellX:Yg,cellZ:$g};var Bn={muster:40,wave:64,lull:22,waves:8,hush:26,bossMax:300,burn:.02,offerAfter:[3,6],offerTime:20},ye={cap:15.5,walker:1.2,runner:3,dark:1.25,beam:.4,beamPeriod:20,beamLinger:2.5,beamRange:270,lure:.72,gnaw:1,tower:.38,bite:2,biteMax:70,scent:3,turn:1.6,ebb:.35,lullToll:2,glare:1.5,share:.4},Kn={hp:1200,repair:6,rebuild:11,repairRange:17,sealAt:.3,clearR:9,clearN:16,low:.35,lull:3,lullClearN:60},vn={crowd:80,crowdCore:165,relayCrowd:16,relayR:9,fall:7,recover:10,calm:.25,relight:6,relightR:7,relightMax:20,hold:10,lullFall:.25,lull:3,lullMax:60},Uu=6e3,xs={time:8,ring:20,swapR:32},lp={behind:22,gap:8},cp={after:6,rate:.05},ae={anvil:{hp:420,speed:7,run:1.6,turn:1.5,aimTurn:2.4,r:2.4,y:0,block:3.3,repair:1,relay:1,load:{ammo:24,belt:100,spare:5,charges:4},main:{w:"cannon",period:4,range:220,pierce:60,half:1.5,n:6.4,r:6,burst:4,foe:380,least:3},side:{w:"mg",period:.5,range:24,r:3,n:.55,foe:7,use:4,change:4},ability:{w:"canister",cd:18,range:50,half:.36,n:34,foe:170},crush:{w:"crush",speed:2,period:.5,r:2.5,n:1.2,foe:6}},rain:{hp:170,speed:9,run:1.6,turn:2.6,aimTurn:3,r:2.2,y:0,block:0,repair:1,relay:1,load:{ammo:12,spare:2},main:{w:"rocket",period:9,range:350,min:60,count:4,every:.2,spread:4,scatter:.035,r:12,n:5.6,foe:82,flight:1.2,velocity:110,swap:20,least:5},ability:{w:"rocket",cd:40,every:.1,wide:1.15}},wick:{hp:200,speed:6.5,run:1.6,turn:9,aimTurn:9,r:1.4,y:0,block:0,repair:2.6,relay:2,load:{ammo:1920,charges:3},main:{w:"rifle",period:.5,range:70,r:3,n:1.35,foe:31,men:6,mag:32,use:2,change:2.5,stagger:1},sidearm:{w:"pistol",range:45,n:.14},ability:{w:"gatling",cd:22,time:6,range:70,half:.21,slow:.3,period:.2,r:4,n:1.9,foe:14}},owl:{hp:150,speed:17,run:1.4,turn:4,aimTurn:5,r:2,y:15,block:0,repair:0,relay:0,load:{ammo:300,charges:2},main:{w:"gun",period:.3,range:120,r:4,n:.95,foe:12,heat:.05,use:1.25},cool:.09,reset:.25,ability:{w:"strike",cd:20,len:60,count:8,r:5.5,n:30,foe:60}}},xr=["anvil","rain","wick","owl"],cc={anvil:6,rain:4,wick:30,owl:6},Eo=["anvil","wick","owl"],Fu=["wick","wick","rain"],To=[Eo,Eo,Eo,Eo,Eo,Eo,Fu,Fu,Fu,Fu],Sa={last:5,refill:12,again:.3,turn:.65,holster:.4},Kr={speed:1,time:6,bays:3,mend:.03,rack:3,leave:12,again:.5},Jr={anvil:[[{id:"plate",hp:1.5,side:1.6,foe:1.1},{id:"loader",period:.79}],[{id:"canister",cd:.62},{id:"autogun",side:2.4}]],rain:[[{id:"cluster",r:1.25,n:1.22,foe:1.22},{id:"feed",period:.75}],[{id:"twin",an:1.6,ar:1.2},{id:"scout",cd:.62,scatter:.5}]],wick:[[{id:"sapper",repair:2,relay:2,n:1.08,foe:1.35},{id:"marksman",n:1.4,foe:1.5}],[{id:"drum",time:1.4,an:1.25},{id:"grenade",n:1.28}]],owl:[[{id:"coolant",heat:.7},{id:"calibre",n:1.3,foe:1.3}],[{id:"racks",cd:.62},{id:"armor",hp:1.45,n:1.2}]]},Hi={brute:{hp:950,speed:1.7,r:2,gate:34,unit:60,tower:55,period:1.6},spitter:{hp:380,speed:1.6,r:1.4,gate:16,unit:60,tower:30,period:3.4,range:46,splash:4,flight:1,air:1,airLure:.6},boss:{hp:66e3,speed:2.35,r:6,gate:1e9,unit:110,tower:760,period:2.2,reach:12,dimTime:1.5,pack:14,packN:45,gloom:.6,shell:.43,hurl:{period:3,range:58,unit:75,splash:5,flight:1.1}}},Tn={flow:1.08,lead:86,surge:52,hot:[2,3,3,3,3,3,4,4],rate:[19,17.5,19,24,28.5,27,21.5,24],trickle:[3.9,4.4,4.9,5.3,5.8,6.3,6.7,6.9],runners:[0,.25,.08,.35,.12,.45,.2,.4],brutes:[0,0,2,3,3,5,6,7],spitters:[0,0,2,3,5,5,6,7],boss:{rate:8.5,trickle:2.1,hot:3,runners:.2,every:45},swell:[.8,.85],spent:.6,mood:[1.1,.36,1.5],pendingMax:400},Gi={think:[14,5],error:[7,1],nerve:[1.6,1],rally:[.47,.64],go:.28,low:.15,top:.4,eve:[.4,.8],skillNormal:.5,skillExpert:1},Ou={foe:.09,repair:.04,relight:15};Bu();br();on();vr();Bu();vr();function N1(i,t,e,n,s,r){i.box("wall",t.roof,0,r,0,n-.3,.1,s-.3);for(let o of[-1,1])i.box("wall",t.trim,0,r,o*(s/2-.15),n+.2,.85,.34),i.box("wall",t.trim,o*(n/2-.15),r,0,.34,.85,s+.2);let a=2+Math.floor(n*s/60);for(let o=0;o<a;o++){let l=e.range(-n/2+1.8,n/2-1.8),c=e.range(-s/2+1.8,s/2-1.8),h=e();if(h<.3){i.add("metal","cyl",e.pick([t.tank,t.metal]),l,r+.7,c,1.9,1.9,1.9),i.add("metal","cone",t.dark,l,r+2.6,c,2.1,.6,2.1);for(let[u,f]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])i.box("metal",t.dark,l+u,r,c+f,.12,.8,.12)}else if(h<.6)i.box("metal",t.metal,l,r+.1,c,1.7,1,1.2,e()*.3),i.add("metal","cyl",t.dark,l,r+1.1,c,.9,.08,.9);else if(h<.75)i.box("wall",t.walls[1],l,r,c,2.8,2.5,2.6),i.box("wall",t.trim,l,r+2.5,c,3.1,.16,2.9),i.box("metal",t.dark,l,r,c+1.32,.9,1.9,.06);else if(h<.88)i.box("metal",t.solar,l,r+.5,c,2.6,.08,1.5,0,.45);else{i.box("metal",t.dark,l,r,c,.08,3.4,.08);for(let u=0;u<4;u++)i.box("metal",t.dark,l,r+1.8+u*.4,c,1.3-u*.2,.04,.04)}}}function F1(i,t,e,n,s,r,a){i.push(e,0,n,s),i.add("metal","cyl6",t.dark,0,0,0,.5,.5,.5),i.add("metal","cyl6",t.dark,0,0,0,.17,7.2,.17),i.bar("metal",t.dark,[0,7.1,0],[0,7.5,2.1],.07),i.box("metal",t.dark,0,7.42,2.3,.42,.16,1),i.box(r?"glow":"glass",r?t.lamp:t.glass,0,7.34,2.3,.32,.09,.8),i.pop(),r&&a.push([e+Math.sin(s)*2.3,7.3,n+Math.cos(s)*2.3])}function bp(i,t,e,n,s,r){i.add("soft","taper",t.trunk,n,0,s,.5*r,2.6*r,.5*r);for(let a=0;a<9;a++){let o=e()*6.28,l=e.range(0,1.2)*r;i.add("leaf","rock",e.pick(t.leaf),n+Math.cos(o)*l,(2.7+e()*1.9)*r,s+Math.sin(o)*l,e.range(1.3,2.1)*r,e.range(1.1,1.6)*r,e.range(1.3,2.1)*r,e()*3)}}br();ko();Ji();on();vr();Ji();br();var Up={tank(i,t,e,n,s){let r=t.pick(Re.tanks),a=t()<.4?2:1;i.push(e,n,s,t()*3),i.box("metal",Re.dark,0,0,0,a*1.7,.5,1.5);for(let o=0;o<a;o++){let l=(o-(a-1)/2)*1.7;i.add("soft","cyl",r,l,.5,0,1.45,1.55,1.45),i.add("soft","cone",r,l,2.05,0,1.45,.3,1.45),i.add("soft","cyl6",Re.dark,l,2.25,0,.45,.14,.45)}i.pop()},ac(i,t,e,n,s){i.push(e,n,s,t.pick([0,0,1.57]));for(let r=0,a=1+Math.floor(t()*2.4);r<a;r++)i.box("metal","#c2bca9",(r-(a-1)/2)*1.35,.12,0,1.15,.85,.8),i.add("metal","cyl",Re.dark,(r-(a-1)/2)*1.35,.97,0,.62,.03,.62);i.pop()},hut(i,t,e,n,s,r){i.box("wall",r,e,n,s,2.7,2.4,2.6),i.box("wall",Re.trim,e,n+2.4,s,3,.14,2.9),i.box("metal",t.pick([Re.shutter,"#6d3f28","#4a5f66"]),e,n,s+1.32,.9,1.9,.06),t()<.5&&Up.dish(i,t,e+.6,n+2.5,s)},solar(i,t,e,n,s){for(let r=0,a=1+Math.floor(t()*2.5);r<a;r++)i.box("metal",Re.solar,e,n+.45,s+(r-(a-1)/2)*1.5,2.3,.07,1.15,0,.42),i.box("metal",Re.metal,e,n+.42,s+(r-(a-1)/2)*1.5,2.4,.05,1.22,0,.42)},dish(i,t,e,n,s){i.box("metal",Re.dark,e,n,s,.08,.7,.08),i.push(e,n+.85,s,2.2+t()*.8,.9),i.add("metal","cyl","#cfc8b6",0,0,0,1.15,.07,1.15),i.box("metal",Re.dark,0,.05,0,.05,.5,.05),i.pop()},wash(i,t,e,n,s){let a=t.pick([0,1.57,.3]);i.push(e,n,s,a);for(let l of[-1,1])i.box("metal",Re.dark,l*3.6/2,0,0,.08,1.9,.08);i.box("metal",Re.dark,0,1.82,0,3.6,.03,.03);let o=-3.6/2+.35;for(;o<3.6/2-.5;){let l=t.range(.45,.95);i.box("cloth",t.pick(Re.cloth),o+l/2,1.8-t.range(.8,1.3),0,l,t.range(.8,1.2),.03,0,t.range(-.12,.12)),o+=l+.12}i.pop()},shade(i,t,e,n,s){let r=t.pick(Re.awning),a=3.4,o=2.6,l=8,c=t.pick([0,0,1.57]),h=t.range(-.08,.08),u=t()<.4;i.push(e,n,s,c);for(let f of[-1,1])for(let d of[-1,1])i.box("soft",Re.wood,f*a/2*.94,0,d*o/2*.94,.09,2.05,.09);for(let f=0;f<l;f++)i.box("cloth",u||f%2?r:Re.white,(f-l/2+.5)*a/l,2.05,0,a/l,.05,o,0,h);i.box("soft",t.pick(Re.cloth),0,0,0,2,.06,1.5),i.pop()},junk(i,t,e,n,s){for(let r=0,a=2+Math.floor(t()*4);r<a;r++){let o=t.range(.4,.85);i.box("soft",t.pick([Re.crate,Re.wood,"#7d7565","#5f6f70","#8b5a3a"]),e+t.range(-.9,.9),n,s+t.range(-.9,.9),o*1.2,o*t.range(.6,1.1),o,t()*3)}},mat(i,t,e,n,s){i.box("soft",t.pick(Re.cloth),e,n,s,t.range(1.6,2.6),.04,t.range(1,1.7),t()*.5)},mast(i,t,e,n,s){i.box("metal",Re.dark,e,n,s,.07,3.6,.07);for(let r=0;r<4;r++)i.box("metal",Re.dark,e,n+2+r*.4,s,1.4-r*.2,.04,.04)}},r3=["tank","tank","tank","ac","ac","ac","ac","hut","solar","dish","dish","wash","shade","junk","junk","mat","mast"];function V1(i,t,e,n,s,r,a=1){if(t()<(a?.1:.24)){let d=Math.max(3,Math.round(e/1.05)),x=t.pick(["#7f8f94","#8d8a80","#94694c","#6f8288"]);for(let p=0;p<d;p++)i.box("metal",t()<.16?t.pick(["#a05a38","#b0a995","#5f7a84"]):x,(p-(d-1)/2)*e/d,s+.1+p%2*.05,0,e/d*.96,.07,n+.5,0,.012*(p%3-1));a&&Up.tank(i,t,e*.25,s+.2,n*.2);return}i.box("wall",t.pick(Re.roofs),0,s,0,e-.3,.1,n-.3);let o=t()<.6?Re.trim:r,l=t.range(.55,1);for(let d of[-1,1])i.box("wall",o,0,s,d*(n/2-.15),e+.12,l,.32),i.box("wall",o,d*(e/2-.15),s,0,.32,l,n+.12);let c=Math.max(1,Math.floor((e-2.4)/3.7)),h=Math.max(1,Math.floor((n-2.4)/3.7)),u=[];for(let d=0;d<c;d++)for(let x=0;x<h;x++)u.push([(d-(c-1)/2)*(e-2.4)/c,(x-(h-1)/2)*(n-2.4)/h]);for(let d=u.length-1;d>0;d--){let x=Math.floor(t()*(d+1));[u[d],u[x]]=[u[x],u[d]]}let f=Math.max(1,Math.round(u.length*(a?t.range(.38,.6):.2)));for(let d=0;d<f;d++)Up[d===0&&a&&e>9&&n>9?"hut":t.pick(r3)](i,t,u[d][0]+t.range(-.35,.35),s+.1,u[d][1]+t.range(-.35,.35),r)}function W1(i,t,e,n,s,r){for(let[a,o,l]of[[e,n/2,0],[n,e/2,Math.PI/2],[n,e/2,-Math.PI/2]]){i.push(0,0,0,l);let c=Math.round(a/3);for(let h=1;h<s;h++)for(let u=0;u<c;u++){let f=(u+.5)*3-a/2,d=t(),x=h*3.2;if(d<.13){i.box("wall",Re.trim,f,x+.35,o+.5,2.5,.14,1.05);let p=t()<.45;if(p)i.box("wall",r,f,x+.49,o+.98,2.5,.72,.1);else{i.box("metal",Re.dark,f,x+1.24,o+.98,2.5,.06,.06);for(let m=0;m<=8;m++)i.box("metal",Re.dark,f-1.22+m*.305,x+.49,o+.98,.035,.78,.035)}for(let m of[-1,1])i.box(p?"wall":"metal",p?r:Re.dark,f+m*1.22,x+.49,o+.5,.07,p?.72:.8,1);t()<.55&&i.box("cloth",t.pick(Re.cloth),f+t.range(-.6,.6),x+.45,o+1.06,t.range(.7,1.1),.85,.04)}else d<.22?i.box("metal","#c6c0ad",f+(t()<.5?-.55:.5),x+.12,o+.22,.85,.55,.42):d<.26&&i.box("cloth",t.pick(Re.cloth),f,x+.2,o+.07,1.1,.9,.04)}i.pop()}}function tf(i,t,e,n,s=1){let r=t.range(6.2,8.6)*s,a=t.range(0,.9),o=t()*6.283,l=.1,c=e,h=n;for(let E=0;E<5;E++){let T=(E+1)/5,I=e+Math.cos(o)*a*T*T,A=n+Math.sin(o)*a*T*T;i.add("soft","cyl6",E%2?"#8a6f50":"#735a3f",(c+I)/2,l+r*E/5,(h+A)/2,.42-T*.14,r/5+.05,.42-T*.14,E),c=I,h=A}let u=i.parts.leaf??={p:[],n:[],c:[]},f=new Ft,d=new Q,x=new Q,p=new Q,m=(...E)=>{x.set(E[3]-E[0],E[4]-E[1],E[5]-E[2]),p.set(E[6]-E[0],E[7]-E[1],E[8]-E[2]),d.crossVectors(x,p).normalize(),d.y<0&&d.negate(),u.p.push(...E);for(let T=0;T<3;T++)u.n.push(d.x,d.y,d.z),u.c.push(f.r,f.g,f.b)},v=l+r,b=11;for(let E=0;E<b;E++){let T=E/b*6.283+t.range(-.2,.2),I=t.range(2.5,3.4)*s,A=E>8&&t()<.6,y=A?-.2:t.range(.35,.95),M=Math.cos(T),z=Math.sin(T),U=_=>[c+M*I*_,v+y*I*.55*_-(A?1.6:1.15)*I*.42*_*_,h+z*I*_];f.set(A?"#8d7440":t.pick(Re.leaf)).multiplyScalar(t.range(.85,1.25));let g=7;for(let _=0;_<g;_++){let R=.08+_/g*.92,C=U(R),G=U(Math.min(1,R+.16)),X=.78*s*Math.sin(Math.min(1,R*1.15+.16)*2.7)+.06;for(let D of[-1,1])m(...C,...G,C[0]+(G[0]-C[0])*1.5-z*X*D,C[1]-.24*s,C[2]+(G[2]-C[2])*1.5+M*X*D)}}}function q1(i,t,e,n,s){for(let r=0;r<4;r++)i.add("leaf","rock",t.pick(["#6a7040","#77753f","#59633a"]),e+t.range(-.6,.6)*s,.4*s,n+t.range(-.6,.6)*s,t.range(.9,1.5)*s,t.range(.7,1.1)*s,t.range(.9,1.5)*s,t()*3)}function X1(i,t){let e=Jn(7171),n=[],{BX:s,BZ:r,GATES:a,TOWER:o}=_t,l=[],c=(u,f,d)=>!l.some(x=>Math.hypot(x[0]-u,x[1]-f)<x[2]+d);for(let u of t)l.push([u.foot?.[0]??u.p[0],u.foot?.[1]??u.p[2],1.3]);for(let u of _t.zones)l.push([...u.relay,4.5]);let h=(u,f,d)=>{c(u,f,1)&&(tf(i,e,u,f,d),l.push([u,f,1.1]))};s.forEach(([u,f],d)=>r.forEach(([x,p],m)=>{let v=d===_t.PARK[0]&&m===_t.PARK[1],b=_t.zoneAt((u+f)/2,(x+p)/2)===_t.CORE_ZONE;for(let[E,T,I,A,y]of[[1,u,f,p,0],[1,u,f,x,Math.PI],[0,x,p,f,Math.PI/2],[0,x,p,u,-Math.PI/2]]){let M=y===0||y===Math.PI/2?-1:1;if(!(Math.abs(A)>196)){for(let z=T+9+e()*8;z<I-7;z+=e.range(19,30))h(E?z:A+M*1.1,E?A+M*1.1:z,.92);if(e()<(b?.9:v?.3:.52)){let z=3+Math.floor(e()*5),U=T+6+e()*Math.max(0,I-T-12-z*3.1);for(let g=0;g<z;g++){let _=U+g*3.1,R=E?_:A+M*1.75,C=E?A+M*1.75:_;_>I-6||!c(R,C,1.5)||a.some(G=>Math.hypot(R-G.x,C-G.z)<24)||Math.hypot(R-o.x,C-o.z)<32||Math.abs(R)>181||C<-181||(n.push({x:R,z:C,ry:y+e.range(-.06,.06),c:Math.floor(e()*5)}),l.push([R,C,1.7]))}}for(let z=T+4;z<I-4;z+=e.range(9,22)){let U=E?z:A+M*e.range(.8,2.6),g=E?A+M*e.range(.8,2.6):z;if(!c(U,g,1))continue;l.push([U,g,1]);let _=e();if(i.push(U,.19,g,e()*3),_<.4)for(let R=0,C=2+Math.floor(e()*4);R<C;R++)i.box("soft",e.pick([Re.crate,"#8f6a42","#b08a58"]),R<3?(R-1)*.95:-.4,R<3?0:.7,e.range(-.15,.15),.85,.7,.75,e.range(-.2,.2));else if(_<.62)for(let R=0;R<3;R++)i.add("metal","cyl",e.pick(["#3f6679","#7a4426","#8a8a7c","#a8402c"]),(R-1)*.72,0,R%2*.3,.62,.92,.62);else if(_<.8)for(let R=0;R<6;R++)i.add("soft","ball1",e.pick(Re.sand),e.range(-.9,.9),.18+(R>3?.3:0),e.range(-.4,.4),.9,.42,.55,e()*3);else for(let R=0;R<4;R++)i.box("wall",e.pick(["#a99a80","#96866c","#a8694a"]),e.range(-1,1),0,e.range(-.6,.6),e.range(.3,.8),e.range(.15,.4),e.range(.3,.6),e()*3,e.range(-.3,.3));i.pop()}}}if(b)for(let E=u+9;E<f-8;E+=5.2)for(let T=x+9;T<p-8;T+=6.4)Math.hypot(E-o.x,T-o.z)<46||(d+m)%2||!c(E,T,1.8)||e()<.12||(n.push({x:E,z:T,ry:e.range(-.05,.05),c:Math.floor(e()*5)}),l.push([E,T,1.8]))}));for(let u of a)for(let f of[-1,1]){let d=u.half+2.4,x=u.x-u.d[0]*9+Math.abs(u.d[1])*f*d,p=u.z-u.d[1]*9+Math.abs(u.d[0])*f*d;if(!(!_t.walkable(x,p)||u.side==="S")){i.push(x,.19,p,u.d[0]?Math.PI/2:0);for(let m=0;m<3;m++)for(let v=0;v<5-(m===2);v++)i.add("soft","ball1",e.pick(Re.sand),(v-2+(m%2?.45:0))*.78,.2+m*.32,e.range(-.05,.05),.92,.44,.56,e.range(-.12,.12));i.box("soft",Re.crate,.2,0,-u.d[1]*1.3||1.2,1.1,.6,.7,.2),i.pop()}}for(let u of _t.zones){let[f,d]=u.relay;i.box("soft",Re.dark,f-1,.19,d-.5,.09,7.4,.09);for(let x=0;x<4;x++)i.box("cloth","#e0862c",f-.72+x*.5,6.05-x*.05,d-.5+Math.sin(x*1.4)*.12,.52,1.35-x*.12,.03,Math.cos(x*1.4)*.35)}return n}var Op=[[-34,-238,1],[31,-266,1.25],[101,-236,.9],[236,-38,1.1],[246,36,.9],[232,100,.8],[-238,40,1.1],[-252,-108,1.2],[-104,176,1],[22,196,1.2],[112,182,.85]];function Y1(i){let t=Jn(5);for(let[e,n,s]of Op){i.push(e,0,n,t()*3,0,0,s),i.box("soft","#171412",0,.3,0,1.9,.6,4.3),i.add("soft","hull","#1d1815",0,.9,-.2,1.7,.6,2.4);for(let r=0;r<7;r++)i.box("soft",t.pick(["#231d18","#3a2f26"]),t.range(-2.6,2.6),0,t.range(-3,3),t.range(.4,1.2),t.range(.1,.5),t.range(.4,1),t()*3);i.pop()}}var G1=["#b8382a","#2c6598","#3b7d4a","#c8912f","#c9c0a8"];function $1(i,t){let e=new ys,n=Jn(99),s="#ffffff",r=8,a=2.7,o=2.1,l=a/r;for(let x of[-1,1])for(let p of[-1,1])e.box("soft",Re.wood,x*(a/2-.08),0,p*(o/2-.12),.08,p>0?2.1:2.55,.08);for(let x=0;x<r;x++){let p=(x-r/2+.5)*l;e.box(x%2?"dye":"cloth",x%2?s:Re.white,p,2.3,.05,l,.05,o+.35,0,.19),e.box(x%2?"dye":"cloth",x%2?s:Re.white,p,1.88,o/2+.21,l,.27,.04)}e.box("soft",Re.wood,0,0,.15,a-.3,.75,1.25);for(let x=0;x<4;x++)for(let p=0;p<2;p++){let m=(x-1.5)*.6,v=-.12+p*.6;e.box("soft","#9a7348",m,.75+(1-p)*.14,v,.56,.16,.54,0,.12),e.box("soft",n.pick(["#a8321f","#c06a1f","#5d7a2c","#c9a03a","#7d2f3f","#6f8a3a"]),m,.86+(1-p)*.14,v,.47,.1,.45,0,.12)}e.box("soft",Re.crate,a/2+.35,0,.5,.6,.5,.6,.3);let c=t.length,h=Object.keys(e.parts).map(x=>{let p=new hr(e.geometry(x),_i[x==="dye"?"cloth":x],c);return p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1,i.add(p),[x,p]}),u=new Ke,f=new Ft,d=x=>{let p=t[x];u.position.set(p.x,.19,p.z),u.rotation.set(p.flat?.05:0,p.ry+(p.flat?.35:0),p.flat?-.06:0),u.scale.set(p.flat?1.18:1,p.flat?.1:1,p.flat?1.15:1),u.updateMatrix();for(let[,m]of h)m.setMatrixAt(x,u.matrix),m.instanceMatrix.needsUpdate=!0};return t.forEach((x,p)=>{h.find(m=>m[0]==="dye")[1].setColorAt(p,f.set(G1[x.c%G1.length])),d(p)}),{list:t,crush(x,p,m){let v=null;for(let b=0;b<c;b++){let E=t[b];if(E.flat)continue;let T=E.x-x,I=E.z-p,A=m+1;T*T+I*I<A*A&&(E.flat=!0,d(b),v=E)}return v},reset(){t.forEach((x,p)=>{x.flat&&(x.flat=!1,d(p))})}}}function Z1(i){let t=pp,e=t/2,n=new Float32Array(t*t),s=new Float32Array(t*t),r=new Uint8Array(t*t*4),a=f=>Math.max(0,Math.min(t,Math.round(f+e)));for(let[f,d,x,p]of i)for(let m=a(x);m<a(p);m++)n.fill(1,m*t+a(f),m*t+a(d));let o=(f,d,x,p)=>{let m=1/(2*p+1);for(let v=0;v<t;v++){let b=0,E=T=>f[x===1?v*t+T:T*t+v];for(let T=0;T<p;T++)b+=E(T);for(let T=0;T<t;T++)T+p<t&&(b+=E(T+p)),T-p-1>=0&&(b-=E(T-p-1)),d[x===1?v*t+T:T*t+v]=b*m}};o(n,s,1,2),o(s,n,t,2),o(n,s,1,1),o(s,n,t,1);let l=(f,d)=>{let x=9;for(let[p,m]of d)x=Math.min(x,Math.abs(f-p)/m);return x},c=[],h=[];for(let f=0;f<t;f++)c.push(l(f+.5-e,_t.RV)),h.push(l(f+.5-e,_t.RH));for(let f=0;f<t;f++)for(let d=0;d<t;d++){let x=(f*t+d)*4,p=Math.min(c[d],h[f]),m=f-e;r[x]=Math.min(255,n[f*t+d]*255),r[x+1]=p<1.04&&(m<116||c[d]<1.04)?255:0,r[x+2]=Math.min(1,p)**2*255,r[x+3]=255}let u=new Rn(r,t,t);u.minFilter=Ui,u.magFilter=je,u.generateMipmaps=!0,u.anisotropy=4,u.needsUpdate=!0,ti.tGround.value=u}var Ee=Xt?Re:Ao.A.pal,ef=i=>Math.ceil(i/3)*3,gc=i=>Math.floor(i/3)*3;Object.assign(In,{min:[-264,0,-264],size:[528,20,528],cell:2});var xc=(i,t)=>{let e=_t.zoneAt(i,t);return e===255?P1:e},zo=(i,t,e)=>t.some(([n,s])=>Math.abs(i-n)<s+e),ji=(i,t)=>{let e=!1;for(let[n,s]of _t.BX)if(i>n&&i<s){e=!0;break}if(!e)return 0;for(let[n,s]of _t.BZ)if(t>n&&t<s)return .19;return 0};function Bp(i,t,e=0){let n=0;for(let s of _t.buildings)i>s.x0-e&&i<s.x1+e&&t>s.z0-e&&t<s.z1+e&&(n=Math.max(n,s.h+(s.floors>7?7:1)));return n}var K1=134;function a3(i,t,e){let n=0;for(let s of Object.keys(t.parts)){let{p:r,n:a,c:o}=t.parts[s],l=new Map,c=_i[s]??_i.soft,h=s==="glow"||s==="facade"||s==="tower";for(let u=0;u<r.length;u+=9){let f=(r[u]+r[u+3]+r[u+6])/3,d=(r[u+2]+r[u+5]+r[u+8])/3,x=Math.floor((f+402)/K1)*100+Math.floor((d+402)/K1),p=l.get(x);p||l.set(x,p=[]),p.push(u)}for(let u of l.values()){let f=u.length*3,d=new Float32Array(f*3),x=new Int8Array(f*4),p=new Uint16Array(f*4),m=h?new Uint8Array(f):null,v=0;for(let T of u){let I=h?e(s,(r[T]+r[T+3]+r[T+6])/3,(r[T+1]+r[T+4]+r[T+7])/3,(r[T+2]+r[T+5]+r[T+8])/3):0;for(let A=0;A<3;A++,v++){let y=T+A*3;for(let M=0;M<3;M++)d[v*3+M]=r[y+M],x[v*4+M]=Math.round(a[y+M]*127),p[v*4+M]=Math.min(1,o[y+M])*65535;p[v*4+3]=65535,m&&(m[v]=I)}}let b=new Qe;b.setAttribute("position",new fn(d,3)),b.setAttribute("normal",new fn(x,4,!0)),b.setAttribute("color",new fn(p,4,!0)),m&&b.setAttribute("aZ",new fn(m,1));let E=new Ie(b,c);E.castShadow=s!=="glow"&&s!=="ground"&&s!=="water",E.receiveShadow=!0,E.matrixAutoUpdate=!1,E.updateMatrix(),i.add(E),n+=u.length;for(let T of Object.values(b.attributes))T.onUpload(function(){this.array=null});b.computeBoundingSphere()}}return n}function J1(i,t){let e=new ys,n=Jn(30303),s=[],r=[],{RV:a,RH:o,BX:l,BZ:c,CANAL:h,EDGE:u,GATES:f,TOWER:d}=_t,x={sky:[]},p=Jn(4242),m=[];e.box("ground",Ee.asphalt,0,-.5,(h[0]-400)/2,800,.5,h[0]+400),e.box("ground",Ee.asphalt,0,-.5,(h[1]+400)/2,800,.5,400-h[1]),e.box("water",Xt?Ee.water:"#1c2c34",0,-3.2,(h[0]+h[1])/2,800,.4,h[1]-h[0]);let v=[];{let w=-400;for(let P of _t.BRIDGES)v.push([w,P.x-P.half]),w=P.x+P.half;v.push([w,400])}for(let w of h){e.box("wall",Ee.concrete,0,-3.2,w,800,3.4,.8);for(let[P,k]of v)e.box("wall",Ee.trim,(P+k)/2,.2,w,k-P,.75,.5)}for(let[w,P]of l)for(let[k,B]of c){let H=P-w,F=B-k,$=(w+P)/2,O=(k+B)/2,Y=_t.zoneAt($,O)===_t.CORE_ZONE;e.box("ground",Ee.curb,$,0,O,H,.17,F),e.box("ground",Y?Ee.paving:Ee.side,$,.02,O,H-.5,.17,F-.5)}for(let[w,P]of a)for(let k=-u-96;k<112;k+=6)if(!zo(k,o,5)&&(e.box("ground",Ee.lane,w,0,k,.18,.02,2.6),P>8))for(let B of[-1,1])e.box("ground",Ee.lane,w+B*4.5,0,k,.14,.02,2.6);for(let[w,P]of o)for(let k=-u-96;k<u+96;k+=6)if(!zo(k,a,5)&&(e.box("ground",Ee.lane,k,0,w,2.6,.02,.18),P>8))for(let B of[-1,1])e.box("ground",Ee.lane,k,0,w+B*4.5,2.6,.02,.14);for(let[w,P]of a)for(let[k,B]of o)for(let H of[-1,1]){for(let F=-P+1;F<P;F+=1.1)e.box("ground",Ee.lane,w+F,0,k+H*(B+2),.5,.022,2.4);for(let F=-B+1;F<B;F+=1.1)e.box("ground",Ee.lane,w+H*(P+2),0,k+F,2.4,.022,.5)}for(let{x:w,half:P}of _t.BRIDGES){let k=(h[0]+h[1])/2,B=h[1]-h[0];e.box("ground",Ee.asphalt,w,-.6,k,P*2+1,.65,B+2);for(let H=-9;H<=9;H+=6)e.box("ground",Ee.lane,w,.05,k+H,.18,.02,2.6);for(let H of[-1,1]){e.box("wall",Ee.trim,w+H*(P+.3),0,k,.6,1.1,B+3),e.box("wall",Ee.concrete,w,-3,k+H*5,P*2,2.5,1.6);for(let F of h)e.box("wall",Ee.trim,w+H*(P+.3),0,F,1.3,2.6,1.3),e.add("glow","ball",Ee.lamp,w+H*(P+.3),3,F,.8,.8,.8),s.push({p:[w+H*(P+.3),3,F],circ:xc(w+H*3,F)})}}function b(w,P,k,B,H,F={}){let $=H*3.2,O=P-w,Y=B-k;if(!(O<6||Y<6)){if(Xt){m.push([w,P,k,B]);let q=F.col??p.pick(Ee.plaster);if(e.push((w+P)/2,0,(k+B)/2),e.box("facade",q,0,0,0,O,$,Y),p()<.6&&e.box("wall",Ee.trim,0,3.12,0,O+.24,.16,Y+.24),V1(e,p,O,Y,$,q,!F.plain),F.plain||W1(e,p,O,Y,H,q),e.pop(),F.plain)return}if(e.push((w+P)/2,0,(k+B)/2),Xt||e.box("facade",F.col??n.pick(Ee.walls),0,0,0,O,$,Y),Xt||e.box("wall",Ee.trim,0,3.15,0,O+.5,.2,Y+.5),F.plain)e.box("wall",F.roof??Ee.roof,0,$,0,O,.4,Y);else{Xt||N1(e,Ee,n,O,Y,$),H>7&&(e.box("facade",Ee.walls[4],0,$,0,gc(O*.5),6.4,gc(Y*.5)),e.box("metal",Ee.dark,0,$+6.4,0,.2,9,.2),e.add("glow","ball","#ff3020",0,$+15.4,0,.7,.7,.7));for(let q=0;q<4;q++)if(n()<.6){let Z=q%2?1:-1,rt=q<2?O:Y,J=(Math.floor(n()*(rt/3-2))+1.5)*3-rt/2,ot=n.pick(Ee.awning),xt=8;e.push(q<2?J:Z*O/2,0,q<2?Z*Y/2:J,q<2?Z>0?0:Math.PI:Z*Math.PI/2);for(let st=0;st<xt;st++)e.box("cloth",st%2?ot:Ee.white,(st-xt/2+.5)*.66,2.7,.8,.66,.09,1.7,0,.32);e.pop()}if(n()<.3){let q=n()<.5?-1:1;e.box("metal",Ee.dark,q*O/2,4.5,Y/2+.7,.4,Math.min($-5,9),1.4),e.box("glow",n.pick(Ee.neon),q*O/2,4.8,Y/2+.7,.52,Math.min($-5.6,8.4),1)}}e.pop()}}for(let w of _t.buildings)b(w.x0,w.x1,w.z0,w.z1,w.floors,w.kind==="hospital"?{col:Xt?"#d9d0bc":"#9a978c"}:{});{let{x:w,z:P,r:k}=_t.helipad;e.add("ground","cyl","#55585a",w,.2,P,k*2,.06,k*2);for(let[B,H,F]of[[-3,1,8],[3,1,8],[0,6,1]])e.box("ground",Ee.lane,w+B,.27,P,H,.02,F)}{let w=_t.park;for(let P=0;P<30;P++){let k=n.range(w.x0+5,w.x1-5),B=n.range(w.z0+5,w.z1-5);Xt?P%3?tf(e,n,k,B,n.range(.9,1.2)):q1(e,n,k,B,n.range(1,1.7)):bp(e,Ee,n,k,B,n.range(1,1.6))}}for(let w of _t.lots)for(let P=0;P*3+3<w.x1-w.x0;P++)n()<.8&&r.push({x:w.x0+2+P*3,z:(w.z0+w.z1)/2+(P%2?5:-5),ry:P%2?0:Math.PI});let E=[[-400,-330],[-320,-270],[-260,-211],...l.map(([w,P])=>[w+5,P-5]),[211,260],[270,320],[330,400]],T=[[-400,-340],[-330,-275],[-265,-211],...c.slice(0,4).map(([w,P])=>[w+5,P-5]),[84,111],[152,205],[215,270],[280,340]];for(let[w,P]of E)for(let[k,B]of T){if(w>-u-1&&P<u+1&&k>-u-1&&B<116)continue;let H=Math.abs((w+P)/2)>u&&k>-200&&k<116;for(let F=ef(w);F<P-9;){let $=12+Math.floor(n()*6)*3;P-F-$<12&&($=gc(P)-F);let O=B-k>42&&n()<.7?ef(k+(B-k)*n.range(.35,.65)):0;for(let[Y,q]of O?[[ef(k),O-3],[O+3,gc(B)]]:[[ef(k),gc(B)]])if(n()<.9){let Z=Math.floor(n()*3)*3,rt=Xt?1+(n()<.3):k>140?1+Math.floor(n()*2):H?1+Math.floor(n()*3):2+Math.floor(n()*n()*7);b(F,F+$,Y+(n()<.5?Z:0),q,rt,{plain:!0,roof:n.pick(["#1c2024","#23262a","#171b1f","#282725"])})}F+=$+(n()<.35?6:3)}}e.push(d.x,.18,d.z),e.add("wall","cyl",Ee.concrete,0,0,0,d.r*2,.6,d.r*2),e.add("wall","cyl",Ee.trim,0,.6,0,20,.6,20),e.box("facade","#8a8170",0,0,0,12,9.6,12),e.pop(),e.push(d.x,9.8,d.z),e.box("wall",Ee.trim,0,0,0,13,.6,13);for(let w=0;w<7;w++){let P=7.6-w*.55;e.add("tower","cyl",w%2?"#a34632":"#b9b2a2",0,.6+w*4,0,P,4,P)}e.add("metal","cyl",Ee.dark,0,28.6,0,7,.4,7),e.add("metal","ring",Ee.dark,0,29.9,0,6.8,1,6.8),e.add("glow","cyl","#fff2d0",0,29,0,3,3.4,3);for(let w=0;w<8;w++){let P=w*Math.PI/4;e.box("metal",Ee.dark,Math.cos(P)*1.8,29,Math.sin(P)*1.8,.16,3.4,.16)}e.add("tower","cone","#a34632",0,32.4,0,5,2.6,5),e.pop();let I=[d.x,40.6,d.z];for(let w=0;w<18;w++){let P=w/18*6.283;Math.abs(Math.cos(P))>.94||Math.abs(Math.sin(P))>.94||(Xt?tf(e,n,d.x+Math.cos(P)*27,d.z+Math.sin(P)*27,1.1):bp(e,Ee,n,d.x+Math.cos(P)*27,d.z+Math.sin(P)*27,1))}let A=(w,P,k)=>{let B=[];F1(e,Ee,w,P,k,!0,B),s.push({p:B[0],circ:xc(w,P),foot:[w,P]})};for(let[w,P]of a)for(let k=-178,B=0;k<112;k+=27,B++)if(!zo(k,o,3)){let H=B%2?1:-1;A(w+H*(P+.8),k,-H*Math.PI/2)}for(let[w,P]of o)for(let k=-178,B=0;k<182;k+=27,B++)if(!zo(k,a,3)){let H=B%2?1:-1;A(k,w+H*(P+.8),H>0?Math.PI:0)}for(let w=-178;w<182;w+=22)zo(w,a,2)||A(w,115,Math.PI);for(let w=0;w<150&&r.length<100;w++){let P=n()<.5,[k,B]=n.pick(P?a:o),H=n.range(-176,P?106:176),F=n.pick([-1,1])*(B-1.2);if(zo(H,P?o:a,7)||f.some(Y=>Math.hypot((P?k:H)-Y.x,(P?H:k)-Y.z)<34))continue;let $=P?k+F:H,O=P?H:k+F;Math.hypot($-d.x,O-d.z)<30||r.some(Y=>Math.hypot(Y.x-$,Y.z-O)<6)||r.push({x:$,z:O,ry:(P?0:Math.PI/2)+n.range(-.1,.1)})}for(let[w,P,k]of _t.BLOCKED)for(let B=-3;B<=3;B++)for(let H=0;H<(Math.abs(B)<2?2:1);H++)e.box("metal",n.pick(["#7a3326","#2f5a66","#8a6a2c","#54585a"]),w+(k?0:B*2.7),H*2.6,P+(k?B*2.7:0),k?6.1:2.6,2.5,k?2.6:6.1,n.range(-.06,.06));for(let[w,P,k,B]of _t.fences){let H=P===B,F=Math.hypot(k-w,B-P),$=Math.max(1,Math.round(F/2.6));for(let O=0;O<$;O++){let Y=(O+.5)/$,q=w+(k-w)*Y,Z=P+(B-P)*Y,rt=n.range(-.04,.04),J=n.range(2.2,2.6);e.box("metal",n.pick(["#5a6468","#4b5357","#6a5a48","#54606a"]),q,0,Z,H?F/$-.08:.1,J,H?.1:F/$-.08,rt,rt),e.box("metal",Ee.dark,q+(H?F/$/2:0),0,Z+(H?0:F/$/2),.14,2.9,.14)}e.box("metal",Ee.dark,(w+k)/2,2,(P+B)/2,H?F:.08,.08,H?.08:F),e.box("wall",Ee.barrier[0],(w+k)/2,0,(P+B)/2,H?F:.7,.5,H?.7:F)}let y=(w,P)=>Math.abs(w)<u+1&&P>-u-1&&P<146,M=Xt?X1(e,s):null;Xt&&(Y1(e),Z1(m));let z=a3(i,e,(w,P,k,B)=>w==="tower"?Aa:Math.hypot(P-d.x,B-d.z)<8&&k>30?Aa:y(P,B)?xc(P,B):gp),U=s.map(({p:w,circ:P})=>({p:w,circ:P,c:"#ff9d45",k:w[1]>5?290:90,r:34,...w[1]>5?{to:[w[0],0,w[2]],ang:1.2,pen:.7}:{}}));f.forEach((w,P)=>{let[k,B]=w.d;for(let H of[-1,1]){let F=w.half+3.5,$=w.x-B*H*F+k*1.5,O=w.z+k*H*F+B*1.5;U.push({p:[$,6,O],circ:Ta+P,c:"#dfeaff",k:900,r:62,to:[$+k*20+B*H*6,0,O+B*20-k*H*6],ang:.8,pen:.65})}});for(let[w,P]of[[0,13],[0,-13],[14,0],[-14,0]])U.push({p:[d.x+w,14,d.z+P],circ:Aa,c:"#ffd9a0",k:420,r:60});let g=Xt?{power:new Float32Array(Do).fill(1),set(w,P){this.power[w]=P},flush(){}}:D1(U,_t.zoneAt),_=k1(s.filter(w=>w.p[1]>5));Xt||i.add(_);let R=z1([...s.map(({p:w,circ:P})=>({p:w,circ:P,c:"#ff9d45",k:.55,w:.9,l:3.6})),...s.filter(w=>w.p[2]>112).map(({p:w,circ:P})=>({p:[w[0],w[1]+3,w[2]],circ:P,c:"#ff9d45",k:.9,w:1.2,l:7})),{p:I,circ:Aa,c:"#fff0c8",k:1.1,w:3,l:12}]);Xt||i.add(R);{let P=new Uint8Array(409600).fill(0);for(let B=0;B<640;B++)for(let H=0;H<640;H++){let F=_t.cellOf(H-320,B-320);P[B*640+H]=_t.grid.walk[F]||Math.hypot(H-320-d.x,B-320-d.z)<d.r+2?255:0}for(let B of _t.buildings)for(let H=Math.max(0,Math.floor(B.z0+320));H<B.z1+320;H++)P.fill(0,H*640+Math.floor(B.x0+320),H*640+Math.floor(B.x1+320));let k=new Rn(P,640,640,gs);k.magFilter=k.minFilter=je,k.unpackAlignment=1,k.needsUpdate=!0,_n.tWalk.value=k}let C=f.map(w=>{let P=zp(w.half*2+8),k=P.userData;for(let B of["broken","hurt","ok"])k.setState(B);return P.position.set(w.x+w.d[0]*.7,0,w.z+w.d[1]*.7),P.rotation.y=Math.atan2(w.d[0],w.d[1]),i.add(P),P.traverse(B=>{B.castShadow=Xt&&!!B.isMesh&&!B.material.transparent}),P}),G=_t.zones.map(w=>{let P=Np();return P.position.set(w.relay[0],ji(...w.relay),w.relay[1]),i.add(P),P.traverse(k=>{k.castShadow=Xt&&!!k.isMesh&&!k.material.transparent}),P}),X=Fp(15.5,.2);X.position.set(d.x,0,d.z),X.traverse(w=>{w.castShadow=!1}),i.add(X);let D=o3(i,r,n);return{market:Xt?$1(i,M):null,power:g,gates:C,relays:G,mark:X,beacon:I,cones:_,wetLights:R,fleet:D,tris:z,lamps:s}}function o3(i,t,e){let n=new ys({cyl:"cyl6"}),s="#ffffff";n.box("metal",s,0,.42,0,1.85,.62,4.3),n.add("metal","hull",s,0,1.02,-.25,1.72,.66,2.6),n.add("glass","hull","#10161c",0,1.08,-.25,1.76,.5,2.5),n.box("soft","#1d1f21",0,.36,0,1.9,.2,4.4);for(let h of[-1,1])for(let u of[-1,1])n.add("soft","cyl","#141416",h*.72,.36,u*1.35,.72,.26,.72,0,0,-h*Math.PI/2);for(let h of[-1,1])n.box("glass","#b8b2a6",h*.65,.66,2.13,.36,.18,.08),n.box("glass","#7a1510",h*.65,.68,-2.13,.36,.16,.08);let r=t.length,a=Object.keys(n.parts).map(h=>{let u=new hr(n.geometry(h),_i[h],r);return u.receiveShadow=!0,u.castShadow=Xt,u.frustumCulled=!1,i.add(u),[h,u]}),o=new Ft,l=new Ke,c=h=>{let u=t[h];l.position.set(u.x,u.y,u.z),l.rotation.set(0,u.ry,u.tilt),l.scale.set(1,u.flat,1),l.updateMatrix();for(let[,f]of a)f.setMatrixAt(h,l.matrix),f.instanceMatrix.needsUpdate=!0};return t.forEach((h,u)=>{h.y=ji(h.x,h.z),h.tilt=0,h.flat=1,a.find(f=>f[0]==="metal")[1].setColorAt(u,o.set(e.pick(Ee.cars))),c(u)}),{list:t,shove(h,u,f){let d=!1;for(let x=0;x<r;x++){let p=t[x],m=p.x-h,v=p.z-u,b=f+1.5,E=m*m+v*v;if(E>b*b||p.flat<1)continue;let T=Math.sqrt(E)||.01,I=b-T,A=p.x+m/T*I,y=p.z+v/T*I;_t.unitFree(A,y,1.2)&&!p.stuck?(p.x=A,p.z=y,p.ry+=(m*Math.cos(p.ry)-v*Math.sin(p.ry)>0?1:-1)*I*.18,p.y=ji(A,y)):(p.stuck=!0,p.flat=.42,p.tilt=.07,d=!0),c(x)}return d},solid(h,u){for(let f of t){let d=h-f.x,x=u-f.z,p=Math.sin(f.ry),m=Math.cos(f.ry);if(Math.abs(d*m-x*p)<1.1&&Math.abs(d*p+x*m)<2.4)return!0}return!1}}}on();s1();r1();fp();l1();var No={high:{px:37e5,aa:4,bloom:!0,dust:1,shadow:4096},mid:{px:21e5,aa:2,bloom:!0,dust:.6,shadow:4096},low:{px:1e6,aa:0,bloom:!1,dust:.35,shadow:2048}},j1=30,vc=Math.tan(j1*Math.PI/360),Hp=55*Math.PI/180,l3=64*Math.PI/180;function Q1(i){let t=No[i],e=1,n=1,s=1,r=new tc({antialias:!1,powerPreference:"high-performance"});r.shadowMap.enabled=!0,r.shadowMap.type=Wr,r.domElement.id="view",document.body.prepend(r.domElement),r.info.autoReset=!1;let a=new ks,o=new Wn(j1,1,20,900);o.layers.enable(1);let l=new Gu(r,new an(4,4,{type:dn,samples:t.aa}));l.addPass(new Vu(a,o));let c=new Io(new ee(4,4),.2,.6,1.15),h=c.setSize.bind(c);c.setSize=(m,v)=>h(m/2,v/2),c.enabled=t.bloom,l.addPass(c);let u={ex:{value:1.5},vg:{value:.85},hurt:{value:0},day:{value:0},sat:{value:.92},tDiffuse:{value:null}},f=new Po(new we({uniforms:u,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float ex,vg,hurt,day,sat;varying vec2 vUv;float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec2 q=vUv-.5;vec3 c=texture2D(tDiffuse,vUv).rgb*ex;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c+=vec3(-.004,.002,.012)*(1.-l)*(1.-day);c*=1.-dot(q,q)*vg;c=mix(c,vec3(.42,.02,.01)*(l+.12),hurt*smoothstep(.12,.55,dot(q,q)*1.6));c=clamp(c,0.,1.);
      c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));c+=(hash(vUv*991.)-.5)*.022;gl_FragColor=vec4(c,1.);}`}));f.uniforms=f.material.uniforms=u,l.addPass(f);function d(){n=innerWidth,s=innerHeight;let m=Math.min(devicePixelRatio,Math.sqrt(t.px/(n*s)))*e;r.setPixelRatio(m),r.setSize(n,s),l.setPixelRatio(m),l.setSize(n,s),o.aspect=n/s,o.updateProjectionMatrix(),x.fit()}let x={x:0,z:0,d:200,zoom:1,map:0,wantMap:!1,base:190,shake:0,pitch:Hp,focus:new Q,radius:60,fit(){let m=10.4*Math.pow(s/1080,.4)*(t.dprHint??1);this.base=s/(2*vc*m),this.whole=Math.max(430/(2*vc),470/(2*vc*(n/s)))*.99},update(m,v,b,E){let T=E?1:1-Math.exp(-m*5.5);this.x+=(v-this.x)*T,this.z+=(b-this.z)*T;let I=E?1:1-Math.exp(-m*5);this.map+=((this.wantMap?1:0)-this.map)*I,this.map<.002&&(this.map=0);let A=this.map*this.map*(3-2*this.map),y=this.base*this.zoom,M=y*Math.pow(this.whole/y,A),z=Hp+(l3-Hp)*A,U=this.x*(1-A),g=this.z*(1-A)+-24*A;this.d+=(M-this.d)*(E?1:1-Math.exp(-m*10)),this.map>0&&(this.d=M),this.shake=Math.max(0,this.shake-m*2.2);let _=this.shake*this.shake*.9,R=performance.now()*.05;this.focus.set(U,0,g),o.position.set(U+Math.sin(R*1.3)*_,Math.sin(z)*this.d+Math.cos(R)*_,g+Math.cos(z)*this.d),o.lookAt(U,0,g),o.near=Math.max(8,this.d-170-200*A),o.far=this.d+420+500*A,o.updateProjectionMatrix(),o.updateMatrixWorld(),o.userData.px=2*vc/r.domElement.height,this.radius=this.d*vc*1.3}},p=new Q;return{renderer:r,scene:a,camera:o,composer:l,look:u,rig:x,resize:d,tiers:No,get W(){return n},get H(){return s},get tier(){return t},bloom:c,setScale(m){e=m,d()},get scale(){return e},setTier(m){t=No[m],c.enabled=t.bloom;for(let v of[l.renderTarget1,l.renderTarget2])v.samples=t.aa,v.dispose();d()},ground(m,v,b){p.set(m/n*2-1,1-v/s*2,.5).unproject(o).sub(o.position);let E=(.3-o.position.y)/Math.min(-.05,p.y);return b.x=o.position.x+p.x*E,b.z=o.position.z+p.z*E,b},render(){r.info.reset(),l.render()}}}function tx(i,t){let e=[],n=t*.6,s=0,r=3;return{steps:e,avg:()=>n,frame(a){if(!(a>250)){if(n+=(Math.min(a,100)-n)*.04,r>0){r-=a/1e3,s=0;return}if(s=n>t?s+a/1e3:0,s>2.5){s=0,r=3;let o=i();o&&e.push(o),n=t*.8}}}}}on();vr();br();Ji();var ex=256,ze=Jn(77),Fo=class{constructor(t,e){this.max=t,this.n=e,this.a=new Float32Array(t*e),this.a.fill(-1e6),this.b=new ga(this.a,e),this.b.setUsage(Bs),this.at=0,this.from=0,this.count=0}next(){let t=this.at*this.n;return this.at=(this.at+1)%this.max,this.count=Math.min(this.max,this.count+1),t}attr(t,e,n,s){t.setAttribute(e,new fa(this.b,n,s))}flush(){if(!this.count)return;let{b:t,n:e}=this;t.clearUpdateRanges(),this.count>=this.max?t.addUpdateRange(0,this.max*e):this.from+this.count<=this.max?t.addUpdateRange(this.from*e,this.count*e):(t.addUpdateRange(this.from*e,(this.max-this.from)*e),t.addUpdateRange(0,(this.from+this.count-this.max)*e)),t.needsUpdate=!0,this.from=this.at,this.count=0}};function Gp(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=t.createImageData(256,256),n=(o,l)=>{let c=Math.sin(o*127.1+l*311.7)*43758.5453;return c-Math.floor(c)},s=(o,l)=>{let c=Math.floor(o),h=Math.floor(l),u=o-c,f=l-h,d=u*u*(3-2*u),x=f*f*(3-2*f);return(n(c,h)*(1-d)+n(c+1,h)*d)*(1-x)+(n(c,h+1)*(1-d)+n(c+1,h+1)*d)*x},r=(o,l)=>s(o,l)*.5+s(o*2.1,l*2.1)*.27+s(o*4.3,l*4.3)*.15+s(o*8.7,l*8.7)*.08;for(let o=0;o<256;o++)for(let l=0;l<256;l++){let c=(l>>7)+(o>>7)*2,h=((l&127)-63.5)/63.5,u=((o&127)-63.5)/63.5,f=r(h*2+c*9,u*2),d=r(h*2+5,u*2+c*7),x=Math.hypot(h,u)+(f-.5)*.75,p=Math.min(1,Math.max(0,(.86-x)/.7)),m=(l+o*256)*4;e.data[m]=e.data[m+1]=e.data[m+2]=255,e.data[m+3]=255*p*p*(3-2*p)*Math.min(1,.45+1.1*r(h*3.4+d*2.4+c*5,u*3.4+f*2.4))*Math.min(1,Math.max(0,(1-Math.hypot(h,u))*6))}t.putImageData(e,0,0);let a=new da(i);return a.premultiplyAlpha=!1,a}var sf=0,Pi=1,Qi=2,Ca=3,c3=4,nx=5,rf=6,h3=7,sx=8,Pa=9,ix="float hi=max(max(c.r,c.g),max(c.b,.001)),pa=clamp(hi*2.6,.3,1.);",u3=Xt?"vec3 sm=mix(c,vec3(.115,.098,.082),smoothstep(0.,.30,u))*(.62+.62*smoothstep(-.7,.8,q.y-q.x*.4)+.35*(d-.5));gl_FragColor=vec4(sm*a,a*.92);return;":"gl_FragColor=vec4(mix(c,vec3(.030,.034,.042),smoothstep(0.,.45,u))*a,a*.85);return;",f3=[-1,-1,0,1,-1,0,1,1,0,-1,1,0],d3={transparent:!0,depthWrite:!1,blending:Ni,blendSrc:Ti,blendDst:Fi},nf=()=>{let i=new Zn;return i.setAttribute("position",new re(f3,3)),i.setIndex([0,1,2,0,2,3]),i};function rx(i,{dust:t=1}={}){let e={value:0},n={value:.001},s=new Fo(6e3,16),r=nf();s.attr(r,"a0",4,0),s.attr(r,"a1",4,4),s.attr(r,"a2",4,8),s.attr(r,"a3",4,12),r.instanceCount=s.max;let a=new Ie(r,new we({...d3,uniforms:{uT:e,uPx:n,map:{value:Gp()}},vertexShader:`attribute vec4 a0,a1,a2,a3;uniform float uT,uPx;varying vec2 q,uv2;varying vec3 c;varying float u,T;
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
      if(T<1.5){float d=texture2D(map,uv2).a;float a=d*smoothstep(0.,.12,u)*f*sqrt(f);${u3}}
      if(T<2.5){float k=max(1.-r,0.);k*=k;gl_FragColor=vec4(c*k*k*f*f,0.);return;}
      if(T<3.5){gl_FragColor=vec4(c*max(1.-q.x*q.x,0.)*f,0.);return;}
      if(T<4.5){float k=max(1.-r,0.);float n=texture2D(map,q*.23+.25).a;gl_FragColor=vec4(0.,0.,0.,k*(.35+n*.7)*min(1.,f*4.)*c.r);return;}
      if(T<5.5){float s=sqrt(r);float k=smoothstep(.72,.96,s)*(1.-smoothstep(.96,1.,s));${Xt?ix+"k*=f*f*pa*.8;gl_FragColor=vec4(c/hi*k,k*.8);return;":"gl_FragColor=vec4(c*k*f*f,0.);return;"}}
      if(T<6.5){float s=sqrt(r);if(s>1.)discard;gl_FragColor=vec4(c*(pow(1.-s,2.)+1.6*exp(-r*18.)),0.);return;}
      if(T<7.5){float s=sqrt(r),w=fwidth(s)*1.6,k=smoothstep(1.-w*2.,1.-w,s)*(1.-smoothstep(1.-w,1.,s)),in2=step(s,1.)*.10*step(s,u);${Xt?ix+"k=(k+in2*2.)*pa;gl_FragColor=vec4(c/hi*.9*k,k);return;":"gl_FragColor=vec4(c*(k+in2),0.);return;"}}${Xt?"if(T>8.5){float d=texture2D(map,uv2).a,a=d*smoothstep(0.,.18,u)*f*.62;gl_FragColor=vec4(c*(.66+.5*smoothstep(-.7,.8,q.y-q.x*.4))*a,a);return;}":""}
      float k=max(1.-r,0.);gl_FragColor=vec4(c*k*k*k*sin(min(u*8.,1.)*1.57)*f,0.);}`}));a.frustumCulled=!1,a.layers.set(1),a.renderOrder=6,i.add(a);let o=0;function l(J,ot,xt,st,bt,mt,Et,pt,zt,kt,Qt,Pe,Se,tt=0,Ae=0,he=0){let le=s.next(),Ct=s.a;Ct[le]=ot,Ct[le+1]=xt,Ct[le+2]=st,Ct[le+3]=o+he,Ct[le+4]=bt,Ct[le+5]=mt,Ct[le+6]=Et,Ct[le+7]=pt,Ct[le+8]=zt,Ct[le+9]=kt,Ct[le+10]=J,Ct[le+11]=tt,Ct[le+12]=Qt,Ct[le+13]=Pe,Ct[le+14]=Se,Ct[le+15]=Ae}let c=new Fo(700,12),h=nf();c.attr(h,"a0",4,0),c.attr(h,"a1",4,4),c.attr(h,"a2",4,8),h.instanceCount=c.max;let u=new Ie(h,new we({transparent:!0,depthWrite:!1,blending:Nn,uniforms:{uT:e,uPx:n},vertexShader:`attribute vec4 a0,a1,a2;uniform float uT,uPx;varying vec2 q;varying vec3 c;
      void main(){float t=uT-a0.w,D=distance(a0.xyz,a1.xyz),h=t*a1.w,L=min(a1.w*.035,D*.5);if(t<0.||h-L>D||a0.w<0.){gl_Position=vec4(2.,2.,2.,1.);return;}
      vec3 d=(a1.xyz-a0.xyz)/D;vec4 A=viewMatrix*vec4(a0.xyz+d*max(h-L,0.),1.),B=viewMatrix*vec4(a0.xyz+d*min(h,D),1.);vec2 e=B.xy-A.xy;e=length(e)>1e-4?normalize(e):vec2(0.,1.);vec4 m=mix(A,B,position.y*.5+.5);float w=max(a2.w,-m.z*uPx);m.xy+=vec2(-e.y,e.x)*position.x*w;q=position.xy;c=a2.rgb;gl_Position=projectionMatrix*m;}`,fragmentShader:"varying vec2 q;varying vec3 c;void main(){gl_FragColor=vec4(c*(1.-q.x*q.x)*(.35+.65*(q.y*.5+.5)),1.);}"}));u.frustumCulled=!1,u.layers.set(1),u.renderOrder=7,i.add(u);function f(J,ot,xt,st,bt,mt,Et,pt,zt,kt,Qt,Pe=0){let Se=c.next(),tt=c.a;tt[Se]=J,tt[Se+1]=ot,tt[Se+2]=xt,tt[Se+3]=o+Pe,tt[Se+4]=st,tt[Se+5]=bt,tt[Se+6]=mt,tt[Se+7]=Et,tt[Se+8]=zt,tt[Se+9]=kt,tt[Se+10]=Qt,tt[Se+11]=pt}let d=new ks,x=new ps(-1,1,1,-1,0,1),p=new an(ex,ex,{count:2,type:dn,depthBuffer:!1});for(let J of p.textures)J.generateMipmaps=!1;let m=16,v=new Fo(96,12),b=new Fo(m,12),E=[v,b].map(J=>{let ot=nf();J.attr(ot,"a0",4,0),J.attr(ot,"a1",4,4),J.attr(ot,"a2",4,8),ot.instanceCount=J.max;let xt=new Ie(ot,T());return xt.frustumCulled=!1,d.add(xt),ot});function T(){return new we({glslVersion:Kl,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ni,blendSrc:Ti,blendDst:Ti,uniforms:{uT:e,box:_n.uDB},vertexShader:"in vec4 a0,a1,a2;uniform float uT;uniform vec4 box;out vec2 q;out vec3 c;out float h,r;void main(){float t=uT-a2.x,u=t/a2.y;if(a2.x<0.||u<0.||u>1.||a0.w<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}r=a0.w;h=a0.y;float k=(1.-u);c=a1.rgb*mix(k*k*k,1.,a2.z)*min(1.,t*60.+.3);q=position.xy*r;gl_Position=vec4(((a0.xz+q-box.xy)*box.zw)*2.-1.,0.,1.);}",fragmentShader:"in vec2 q;in vec3 c;in float h,r;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;void main(){float d2=dot(q,q)+h*h,s=sqrt(d2)/length(vec2(r,h));float e=max(1.-dot(q,q)/(r*r),0.);float k=e*e/max(d2,3.);vec3 l=c*k;float w=dot(l,vec3(.4,.5,.1));o0=vec4(l,1.);o1=vec4(vec3(-q.x,h,-q.y)/sqrt(d2)*w,w);}"})}_n.tDyn.value=p.textures[0],_n.tDynD.value=p.textures[1],_n.uDB.value.set(In.min[0],In.min[2],1/In.size[0],1/In.size[2]);let I=1;function A(J,ot,xt,st,bt,mt,Et,pt,zt){let kt=v.next(),Qt=v.a;Qt[kt]=J,Qt[kt+1]=ot,Qt[kt+2]=xt,Qt[kt+3]=st,Qt[kt+4]=mt*bt,Qt[kt+5]=Et*bt,Qt[kt+6]=pt*bt,Qt[kt+7]=0,Qt[kt+8]=o,Qt[kt+9]=zt,Qt[kt+10]=0,Qt[kt+11]=0,I=Math.max(I,o+zt+.1)}let y=0;function M(J,ot,xt,st,bt,mt,Et,pt){if(y>=m)return;let zt=y++*12,kt=b.a;kt[zt]=J,kt[zt+1]=ot,kt[zt+2]=xt,kt[zt+3]=st,kt[zt+4]=mt*bt,kt[zt+5]=Et*bt,kt[zt+6]=pt*bt,kt[zt+8]=o-1,kt[zt+9]=1e9,kt[zt+10]=1}let z={uT:e,c:{value:new Q},box:{value:new Q(120,60,90)},k:{value:.2},len:{value:1.6},uPx:n},U=Math.round(7e3*t),g=new Float32Array(U*8);for(let J=0;J<U;J++){let ot=ze(),xt=ze(),st=ze(),bt=ze();g.set([ot,xt,st,bt,ot,xt,st,bt+2],J*8)}let _=new Qe;_.setAttribute("position",new fn(new Float32Array(U*6),3)),_.setAttribute("a",new fn(g,4));let R=new mo(_,new we({transparent:!0,depthWrite:!1,blending:Nn,uniforms:z,vertexShader:"attribute vec4 a;uniform vec3 c,box;uniform float uT,len;varying float o;void main(){float e=step(1.5,a.w),s=a.w-2.*e;float y=fract(a.y-uT*(.75+.35*s)*26./box.y);vec3 p=vec3(fract(a.x-c.x/(2.*box.x)-uT*.02)-.5,y,fract(a.z-c.z/(2.*box.z))-.5);p=vec3(c.x+p.x*2.*box.x,p.y*box.y,c.z+p.z*2.*box.z);p+=vec3(.16,1.,0.)*e*len*(.5+.8*s);o=mix(.35,1.,e)*(.5+.5*s);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"uniform float k;varying float o;void main(){gl_FragColor=vec4(vec3(.50,.62,.78)*k*o,1.);}"}));R.frustumCulled=!1,R.layers.set(1),R.renderOrder=8,Xt||i.add(R);let C=Math.round(1600*t),G=nf(),X=new Float32Array(C*4);for(let J=0;J<C*4;J++)X[J]=ze();G.setAttribute("a",new $n(X,4)),G.instanceCount=C;let D=new Ie(G,new we({transparent:!0,depthWrite:!1,blending:Nn,uniforms:z,vertexShader:"attribute vec4 a;uniform vec3 c,box;uniform float uT;varying vec2 q;varying float u;void main(){float t=uT*2.6+a.w,n=floor(t);u=fract(t);vec2 r=fract(a.xy+n*vec2(.754,.569));vec3 p=vec3(c.x+(fract(r.x-c.x/(2.*box.x))-.5)*2.*box.x,.06,c.z+(fract(r.y-c.z/(2.*box.z))-.5)*2.*box.z);q=position.xy;p.xz+=q*(.08+.34*u);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 q;varying float u;uniform float k;void main(){float s=length(q);gl_FragColor=vec4(vec3(.5,.62,.78)*k*2.2*(1.-u)*smoothstep(.45,.8,s)*(1.-smoothstep(.8,1.,s)),1.);}"}));D.frustumCulled=!1,D.layers.set(1),D.renderOrder=1,Xt||i.add(D);let S=new zn,w=250,P=new Ei(.5,13,w,48,1,!0).translate(0,-w/2,0),k={k:{value:1},c:{value:new Ft("#ffeec4").multiplyScalar(.3)}},B=new we({transparent:!0,depthWrite:!1,blending:Nn,side:tn,uniforms:k,vertexShader:`varying float t;varying vec3 n,v;void main(){t=-position.y/${w}.;vec4 q=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-q.xyz;gl_Position=projectionMatrix*q;}`,fragmentShader:"varying float t;varying vec3 n,v;uniform vec3 c;uniform float k;void main(){float e=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c*k*pow(clamp(e,0.,1.),2.2)*pow(clamp(1.-t,0.,1.),1.5)*smoothstep(0.,.03,t),1.);}"});Xt&&(k.tDust=ti.tDust,k.uDBox=ti.uDBox,k.c.value.set("#ffe9bd").multiplyScalar(.62),B.vertexShader=`varying float t;varying vec3 n,v,w;void main(){t=-position.y/${w}.;vec4 o=modelMatrix*vec4(position,1.),q=viewMatrix*o;w=o.xyz;n=normalMatrix*normal;v=-q.xyz;gl_Position=projectionMatrix*q;}`,B.fragmentShader="varying float t;varying vec3 n,v,w;uniform vec3 c;uniform float k;uniform sampler2D tDust;uniform vec4 uDBox;void main(){float e=abs(dot(normalize(n),normalize(v))),d=texture2D(tDust,(w.xz-uDBox.xy)*uDBox.zw).r;gl_FragColor=vec4(c*k*mix(.34,1.,d)*pow(clamp(e,0.,1.),2.)*pow(clamp(1.-t,0.,1.),1.2)*smoothstep(0.,.03,t),1.);}");for(let J of[1,-1]){let ot=new Ie(P,B);ot.quaternion.setFromUnitVectors(new Q(0,-1,0),new Q(0,-.13,J).normalize()),ot.layers.set(1),ot.frustumCulled=!1,ot.renderOrder=5,S.add(ot)}i.add(S);let H={d:200},F=(J,ot,xt,st,bt,mt=1)=>{let Et=H.d>420,pt=Math.max(3,Math.round(bt*t*(Et?.35:1))),zt=Et?1.9:1;l(Qi,J,ot+st,xt,0,0,0,.16,3.2*st*zt,5.5*st*zt,3*mt,2*mt,1*mt);for(let kt=0;kt<pt;kt++){let Qt=ze()*6.283,Pe=Math.sqrt(ze()),Se=(3+ze()*5)*st;l(sf,J+Math.cos(Qt)*Pe*st,ot+.5+ze()*st,xt+Math.sin(Qt)*Pe*st,Math.cos(Qt)*Se*Pe,(2+ze()*6)*st,Math.sin(Qt)*Se*Pe,.35+ze()*.4,.9*st*zt,(1.9+ze()*1.3)*st*zt,1,1,1,0,3.5)}for(let kt=0;kt<pt*.7;kt++){let Qt=ze()*6.283,Pe=ze()*st*1.4;l(Pi,J+Math.cos(Qt)*Pe,ot+1+ze()*st*1.5,xt+Math.sin(Qt)*Pe,Math.cos(Qt)*1.4+.8,(2+ze()*3.4)*st,Math.sin(Qt)*1.4,1.1+ze()*1.4,1.5*st*zt,(3+ze()*2)*st*zt,.3,.11,.035,0,1.3,.05+ze()*.1)}if(!Et)for(let kt=0;kt<pt*.8;kt++){let Qt=ze()*6.283,Pe=(6+ze()*16)*Math.sqrt(st);l(Ca,J,ot+.6,xt,Math.cos(Qt)*Pe,5+ze()*12,Math.sin(Qt)*Pe,.4+ze()*.5,.05,.05,2.6,1.2,.35,-22,.6)}if(A(J,ot+3*st,xt,30+14*st,1900*st*mt,1,.5,.16,.42),Xt&&ot<3){let[kt,Qt,Pe]=_s.dustColor;for(let Se=0;Se<pt*.8;Se++){let tt=ze()*6.283,Ae=(5+ze()*9)*st;l(Pa,J+Math.cos(tt)*st,.4+ze(),xt+Math.sin(tt)*st,Math.cos(tt)*Ae,.6+ze()*1.6,Math.sin(tt)*Ae,1.3+ze()*1.5,1.1*st*zt,(3+ze()*2.4)*st*zt,kt,Qt,Pe,0,2.4)}}},$=(J,ot,xt)=>l(c3,J,.05+ze()*.02,ot,0,0,0,26,xt,xt,.75,0,0),O={uT:e,put:l,tracer:f,light:A,hold:M,far:H,beams:S,beamK:k.k,rain:z,boom:F,blast(J,ot,xt,st){if(st==="acid"){l(Qi,J,1,ot,0,0,0,.25,3,4,.7,1.7,.1);for(let mt=0;mt<14*t;mt++){let Et=ze()*6.283,pt=2+ze()*7;l(Ca,J,.6,ot,Math.cos(Et)*pt,3+ze()*6,Math.sin(Et)*pt,.6,.09,.09,.6,1.5,.08,-18)}for(let mt=0;mt<6*t;mt++){let Et=ze()*6.283;l(Pi,J+Math.cos(Et)*2,.6,ot+Math.sin(Et)*2,0,1+ze(),0,1.6,1.4,3,.1,.2,.02,0,1)}A(J,2,ot,18,260,.45,1,.08,.6);return}if(st==="stomp"){l(nx,J,.3,ot,0,0,0,.7,2,xt*1.5,1.4,.6,.2);for(let mt=0;mt<18*t;mt++){let Et=mt/18*6.283;l(Pi,J+Math.cos(Et)*4,.6,ot+Math.sin(Et)*4,Math.cos(Et)*12,1.5,Math.sin(Et)*12,1.4,2,5,.09,.075,.06,0,2.2)}A(J,4,ot,34,1300,1,.45,.14,.5);return}if(st==="salvo"){for(let mt=0;mt<9;mt++){let Et=mt*2.4,pt=Math.sqrt(mt/9)*xt*.8,zt=J+Math.cos(Et)*pt,kt=ot+Math.sin(Et)*pt;rt(mt*.055,()=>{F(zt,0,kt,1.15,13),$(zt,kt,4)})}return}F(J,0,ot,st==="cannon"?.8:st==="strike"?.95:.85,st==="cannon"?15:16),$(J,ot,xt*.7)},muzzle(J,ot,xt,st,bt,mt){if(l(Qi,J+st*mt,ot,xt+bt*mt,0,0,0,.07,1.5*mt,1.9*mt,3.4,2.3,1.1),l(sf,J+st*mt*.7,ot,xt+bt*mt*.7,st*9*mt,.5,bt*9*mt,.13,.7*mt,1.2*mt,1.3,1.3,1.3),mt>1)for(let Et=0;Et<3;Et++)l(Pi,J+st*mt,ot,xt+bt*mt,st*(3+Et*2),.8,bt*(3+Et*2),.8,.8,2*mt,.16,.13,.1,0,2.4);A(J+st*2,ot+1.5,xt+bt*2,16+mt*7,210*mt*mt,1,.62,.26,.11)},rocket(J,ot,xt,st,bt,mt,Et=1){let pt=Math.hypot(st-J,bt-xt),zt=7+pt*.2,kt=-8*zt/(mt*mt),Qt=(st-J)/mt,Pe=(bt-xt)/mt,Se=-ot/mt-.5*kt*mt,tt=Math.round((H.d>420?7:20)*t);l(rf,J,ot,xt,Qt,Se,Pe,mt,.9*Et,.9*Et,2.6,1.7,.8,kt);for(let Ae=0;Ae<tt;Ae++){let he=(Ae+ze()*.6)/tt*mt;l(Pi,J+Qt*he,ot+Se*he+.5*kt*he*he,xt+Pe*he,ze()-.5,.4,ze()-.5,.8+ze()*.5,.4*Et,1.25*Et,.75,.33,.12,0,1,he)}},ring:(J,ot,xt,st,bt,mt,Et)=>l(h3,J,.28,ot,0,0,0,st,xt,xt,bt,mt,Et),wave:(J,ot,xt,st,bt,mt,Et)=>l(nx,J,.3,ot,0,0,0,st,1,xt,bt,mt,Et),scorch:$,update(J,ot,xt){for(o=J,e.value=J,n.value=2*Math.tan(ot.fov*Math.PI/360)/xt;Y.length&&Y[0].t<=J;)Y.shift().f();if(s.flush(),c.flush(),v.flush(),y<m)for(let bt=y;bt<m;bt++)b.a[bt*12+3]=0;b.b.clearUpdateRanges(),b.b.needsUpdate=!0;let st=y>0||I>J||Z;return Z=y>0||I>J,y=0,st},paint(J){let ot=J.getRenderTarget(),xt=J.getClearAlpha();J.getClearColor(q),J.setClearColor(0,0),J.setRenderTarget(p),J.clear(),J.render(d,x),J.setRenderTarget(ot),J.setClearColor(q,xt)}},Y=[],q=new Ft,Z=!0;function rt(J,ot){Y.push({t:o+J,f:ot}),Y.sort((xt,st)=>xt.t-st.t)}return O.later=rt,O}on();var p3=Math.PI*2,ta=i=>(i=(i+Math.PI)%p3,i<0?i+Math.PI:i-Math.PI),ax=(i,t,e)=>{let n=ta(t-i);return ta(i+(Math.abs(n)<=e?n:Math.sign(n)*e))},af=i=>i>=-1e4&&i<=1e4?+i:0;function Uo(i,t,e,n){let s=ae[i.kind],r=af(t.mx),a=af(t.mz),{x:o,z:l,ry:c,aim:h,aimR:u,stamina:f=1,winded:d=!1}=i,x=Math.hypot(r,a);x>1&&(r/=x,a/=x);let p=!!t.run&&x>.3&&!d&&!(i.gat>0)&&!(i.kind==="rain"&&i.reload>0);f=p?f-e/Sa.last:Math.min(1,f+e/Sa.refill),f<1e-6?(f=0,d=!0):f>=Sa.again&&(d=!1);let m=s.speed*(p?s.run:1)*(i.gat>0?s.ability.slow:1),v=s.turn*(p?Sa.turn:1);if(x>.05){let I=Math.atan2(r,a);c=ax(c,I,v*e);let A=r*m*e,y=a*m*e;if(i.kind==="anvil"||i.kind==="rain"){let M=Math.max(0,Math.cos(I-c))*Math.min(1,x)*m*e;A=Math.sin(c)*M,y=Math.cos(c)*M}i.kind==="owl"?(o=Math.max(-240,Math.min(240,o+A)),l=Math.max(-240,Math.min(240,l+y))):n.unitFree(o+A,l+y,s.r)?(o+=A,l+=y):n.unitFree(o+A,l,s.r)?o+=A:n.unitFree(o,l+y,s.r)&&(l+=y)}let b=af(t.ax),E=af(t.az),T=Math.hypot(b,E);return T>.1&&(h=ax(h,Math.atan2(b,E),s.aimTurn*e),u=Math.min(T,360)),{x:o,z:l,y:s.y,ry:c,aim:h,aimR:u,stamina:f,winded:d,run:p}}ko();on();br();fc();var Ia=0,ox=1,lx=2,cx=3,hx=4,Sr=400,m3=290,Vp=16,Oo=_s.time!=="day";function ux(i){let t=new Float32Array(Sr*Vp).fill(-1e6),e=new Float64Array(Sr),n=new Zn,s=new ga(t,Vp);s.setUsage(Bs),n.setAttribute("position",new re([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),["a0","a1","a2","a3"].forEach((p,m)=>n.setAttribute(p,new fa(s,4,m*4))),n.instanceCount=Sr;let r={uT:{value:0},uAmb:{value:new Ft},tN3:{value:yr}};if(Oo)for(let p of["tLamp","tDyn","uLB","uDB"])r[p]=_n[p];Oo&&(r.tVC={value:Ea.tVC?.value??null});let a=new we({transparent:!0,depthWrite:!1,side:tn,blending:Ni,blendSrc:Ti,blendDst:Fi,uniforms:r,vertexShader:`attribute vec4 a0,a1,a2,a3;uniform float uT;uniform vec3 uAmb;varying vec2 q;varying vec4 c;varying float u,T,sd;
      ${Oo?"uniform sampler3D tVC;uniform sampler2D tLamp,tDyn;uniform vec4 uLB,uDB;":""}
      float h(float x){return fract(sin(x*78.233)*43758.5453);}
      void main(){float t=uT-a0.w,life=a1.w;T=a2.z;if(t<0.||t>life){gl_Position=vec4(2.,2.,2.,1.);return;}
      u=t/life;sd=h(a0.x+a0.z*1.7+a0.w);q=position.xy;float drag=T<.5?1.7:T<1.5?1.2:T<2.5?.25:.5;vec3 v=a1.xyz,p=a0.xyz;float up=1.;
      if(T>1.5&&T<2.5){ // debris: one arc, one short bounce, then it lies still
        float gr=-a2.w,V=sqrt(v.y*v.y+2.*gr*max(p.y-a2.y,0.)),t1=(v.y+V)/gr,vb=V*.26,t2=2.*vb/gr,ta=min(t,t1),tb=clamp(t-t1,0.,t2),m=(1.-exp(-drag*ta))/drag+tb*.45;
        p.xz+=v.xz*m;p.y=t<t1?p.y+v.y*t-.5*gr*t*t:a2.y+vb*tb-.5*gr*tb*tb;p.y=max(p.y,a2.y)+.07;
        float w=(ta+tb*.6)*(5.+9.*sd)+sd*6.,k=w*.7+sd*9.;vec3 X=vec3(cos(k),sin(w)*.6,sin(k)),Y=normalize(cross(X,vec3(sin(w*.8),cos(w),.3)));if(t>t1+t2){X=normalize(vec3(X.x,0.,X.z)+vec3(.001,0.,0.));Y=vec3(-X.z,.25,X.x);}
        vec2 o=q*vec2(1.,.45+.5*h(sd+1.));o.x+=q.y*(h(sd+2.)-.5)*.9;up=.35+1.1*abs(normalize(cross(X,Y)).y);p+=(normalize(X)*o.x+Y*o.y)*a2.x*(1.-smoothstep(.85,1.,u));
      }else p+=v*((1.-exp(-drag*t))/drag);
      if(T<1.5||T>3.5)p.y+=.5*a2.w*t*t;
      vec3 L=uAmb;${Oo?`vec2 pw=texture(tLamp,(p.xz-uLB.xy)*uLB.zw).rg*2.;L*=mix(.4,1.,min(pw.g,1.));vec3 vq=(p-vec3(${In.min.join(".,")}.))/vec3(${In.size.join(".,")}.);
      if(vq.x>0.&&vq.z>0.&&vq.x<1.&&vq.z<1.)L+=texture(tVC,vec3(vq.x,clamp(vq.y,.03,.97),vq.z)).rgb*pw.r*.6;L+=texture(tDyn,(p.xz-uDB.xy)*uDB.zw).rgb*.6*exp(-p.y*.09);`:""}
      c=vec4(a3.rgb*L*.3183,a3.a);if(T>.5&&T<1.5)c.rgb=a3.rgb;
      if(T>1.5&&T<2.5){c.rgb*=up;c.rgb+=vec3(1.5,.38,.05)*exp(-t*3.6)*a3.a;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);return;}
      float s=mix(a2.x,a2.y,1.-(1.-u)*(1.-u));
      if(T>2.5&&T<3.5){gl_Position=projectionMatrix*viewMatrix*vec4(p.x+q.x*s,p.y,p.z+q.y*s,1.);return;}
      vec4 m=viewMatrix*vec4(p,1.);
      if(T>3.5){vec3 w=v*exp(-drag*t);w.y+=a2.w*t;vec2 d=(viewMatrix*vec4(w,0.)).xy;float l=length(d);d=l>.01?d/l:vec2(0.,1.);m.xy+=d*q.y*(a2.x+l*.018)+vec2(-d.y,d.x)*q.x*a2.x;}
      else{m.xyz+=normalize(-m.xyz)*min(s*.6,2.5);if(T<.5){float w=sd*6.28+(sd-.5)*u;m.xy+=mat2(cos(w),sin(w),-sin(w),cos(w))*q*s;}else m.xy+=q*vec2(s*.72,s*1.35)+vec2(0.,s*.6);}
      gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec2 q;varying vec4 c;varying float u,T,sd;uniform float uT;${Ws}
      void main(){
      if(T<.5){float r=length(q)+(fbm(vec3(q*1.5,sd*16.+u*.6))-.5)*1.1;float d=1.-smoothstep(.25,.95,r);d*=.55+.9*(fbm(vec3(q*3.1+sd*9.,u))-.2);float k=d*smoothstep(0.,.10,u)*pow(1.-u,1.4)*c.a;k=clamp(k,0.,1.)*step(length(q),1.);gl_FragColor=vec4(c.rgb*(.75+.5*smoothstep(-.8,.8,q.y))*k,k);return;}
      if(T<1.5){float y=q.y*.5+.5,n=fbm(vec3(q.x*1.7+sd*9.,q.y*1.3-uT*3.2,sd*16.+uT*.7)),w=1.-smoothstep(.0,1.,abs(q.x+(n-.5)*y*1.6)/max(.06,(1.-y*.9)*smoothstep(-.02,.25,y)));float f=w*smoothstep(.22,.62,n+(1.-y)*.45)*smoothstep(0.,.18,u)*(1.-smoothstep(.55,1.,u));
        vec3 k=mix(vec3(.75,.10,.012),vec3(2.1,.95,.26),smoothstep(.15,.85,f));gl_FragColor=vec4(k*c.rgb*f,f*.55*c.a);return;}
      if(T<2.5){gl_FragColor=vec4(c.rgb,1.);return;}
      if(T<3.5){float s=length(q);float k=smoothstep(.45,.86,s)*(1.-smoothstep(.86,1.,s))*(.35+1.1*smoothstep(.3,.7,fbm(vec3(q*4.,sd*16.+u*2.))))*sin(min(u*4.,1.)*1.57)*(1.-u)*c.a;gl_FragColor=vec4(c.rgb*k,k);return;}
      float k=max(1.-dot(q,q),0.)*(1.-u)*c.a;gl_FragColor=vec4(c.rgb*k,k);}`}),o=new Ie(n,a);o.frustumCulled=!1,o.layers.set(1),o.renderOrder=6,o.visible=!1,i.add(o);let l=0,c=0,h=0,u=!1,f=null,d=null;return{live:()=>h,put(p,m,v,b,E,T,I,A,y,M,z,U,g,_,R=0,C=0,G=!1){if(h>=(G?Sr:m3))return!1;let X=c,D=0;for(;e[X]>l&&D++<Sr;)X=X+1===Sr?0:X+1;if(D>=Sr)return!1;c=X+1===Sr?0:X+1,h++,u=!0;let S=X*Vp;return e[X]=l+C+A,t[S]=m,t[S+1]=v,t[S+2]=b,t[S+3]=l+C,t[S+4]=E,t[S+5]=T,t[S+6]=I,t[S+7]=A,t[S+8]=y,t[S+9]=M,t[S+10]=p,t[S+11]=R,t[S+12]=z,t[S+13]=U,t[S+14]=g,t[S+15]=_,!0},begin(p){l=r.uT.value=p,h=0;for(let m=0;m<Sr;m++)e[m]>p&&h++},end(){if(Oo&&(r.tVC.value=Ea.tVC.value),!f)for(let p of i.children)p.isHemisphereLight&&(f=p),p.isDirectionalLight&&(d=p);if(f){let p=Oo?2.2:1,m=f.intensity*.8*p,v=d?d.intensity*.5*p:0;r.uAmb.value.setRGB(f.color.r*m+(d?d.color.r*v:0),f.color.g*m+(d?d.color.g*v:0),f.color.b*m+(d?d.color.b*v:0))}{let p=r.uAmb.value,m=(p.r+p.g+p.b)/3;p.setRGB((p.r+m)/2,(p.g+m)/2,(p.b+m)/2)}u&&(s.needsUpdate=!0,u=!1),o.visible=h>0},clear(){e.fill(0),t.fill(-1e6),u=!0}}}ko();br();var Da=Math.PI,Zs=Da*2,{sin:Ne,cos:ei,abs:Ms,min:Er,max:qi,hypot:Bo,random:Oe,floor:g3}=Math,Xs=i=>i-Zs*g3(i/Zs+.5),bn=(i,t,e)=>i<t?t:i>e?e:i,Ys=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Ho=i=>(i=bn(i,0,1),i*i*(3-2*i)),x3=(i,t)=>i<0||i>t?0:i<.03?i/.03:(1-(i-.03)/(t-.03))**2,Ln=i=>(Oe()-.5)*i,La=(i,t)=>Oe()<i*t,qo=_s.time==="day",[Go,Vo,Wo]=qo?[.62,.5,.35]:[.5,.54,.58];function ui(i,t,e,n,s,r){let a=Math.ceil(r*n/.35)||1,o=r/a;for(let l=0;l<a;l++)i[t+1]+=((e-i[t])*n*n-2*s*n*i[t+1])*o,i[t]+=i[t+1]*o;return i[t]}var v3=[0,.05,.3,.45,.8,1],Wp=qo?.05:.15,ws=0,$s=2,ts=4,of=6;function qp(){return{S:new Float32Array(8),known:!1,ry:0,yaw:0,fwd:0,acc:0,trk:0,trkL:0,trkR:0,steer:0,spin:Oe()*6,power:1,downT:-1,upT:-99,landed:!0,code:-1,pulseT:-9,salvoT:-9,y0:0,crashed:!1,form:0,turning:!1,flip:!1,next:0,aimed:0,wash:0,seed:Oe()*99,twist:0,men:Ra.map((i,t)=>({x:0,z:0,vx:0,vz:0,ry:0,ph:t*1.9,kn:0,fireT:-9,shots:t*2,loadT:-9,arm:.5,side:t%3?1:-1,wait:.05+t*.37%1*.5}))}}function fx(i,t,e){let n=0,s=!1,r=!1,a=0,o=0,l=0,c=(S,w,P,k)=>{let B=Ne(w),H=ei(w);a=S.x+P*H+k*B,o=S.z-P*B+k*H},h=(S,w,P,k,B,H)=>k?t.put(Ia,S,w,P,.7+Ln(.8),2.6+Oe(),Ln(.8),1.5+Oe()*.7,.7*B,3*B,Wp,Wp*.93,Wp*.88,.8,0,0,H):t.put(Ia,S,w,P,.7+Ln(.6),1.9+Oe()*.7,Ln(.6),1.1+Oe()*.5,.5*B,1.9*B,.46,.46,.47,.45,0,0,H),u=(S,w,P,k,B)=>t.put(ox,S,w,P,.25,1.1,0,.3+Oe()*.25,k,k*.75,1.25,1.1,1,1,0,0,B),f=(S,w,P,k,B,H)=>{if(!s)for(let F=0;F<k;F++){let $=F/k*Zs+Ln(.5),O=ei($),Y=Ne($);t.put(Ia,S+O*H,w+.25,P+Y*H,O*B,.9,Y*B,(qo?1.2:.65)+Oe()*.3,H*.35,H*.95,Go,Vo,Wo,.42,0,0,!0)}},d=(S,w,P,k,B,H,F)=>{for(let $=0;$<B;$++){let O=Oe()*Zs,Y=H*(.35+Oe()*.65);t.put(lx,S+ei(O)*.8,w+Oe()*.8,P+Ne(O)*.8,ei(O)*Y,H*(.7+Oe()*.8),Ne(O)*Y,2.6+Oe()*1.8,F*(.5+Oe()*.8),k,.04,.038,.035,.5+Oe()*.5,-21,0,!0)}};function x(S){let w=S.rig,P=S.floor??ji(S.x,S.z);if(S.kind==="wick"){i.boom(S.x,S.y,S.z,.38,6),f(S.x,S.y,S.z,7,4,1.1);return}if(S.kind==="owl"){i.boom(S.x,S.y,S.z,.6,8),d(S.x,S.y,S.z,P,5,5,.22);return}i.boom(S.x,S.y+.8,S.z,1.15,16),i.scorch(S.x,S.z,4),d(S.x,S.y+1.4,S.z,P,13,9,.27),f(S.x,S.y,S.z,9,8,1.7),w.S[ts+1]=-2,w.S[ws+1]=Ln(1.4),w.S[$s+1]=.9,w.twist=.35+Oe()*.5,Oe()<.5&&(w.twist*=-1),i.later(.4+Oe()*.4,()=>{if(w.downT>=0&&S.shown){i.put(Qi,S.x,S.y+2,S.z,0,0,0,.12,2,3,2.6,1.6,.7);for(let k=0;k<9;k++)i.put(Ca,S.x,S.y+1.6,S.z,Ln(9),6+Oe()*7,Ln(9),.7,.05,.05,2.4,1.1,.3,-18,.4);i.light(S.x,S.y+4,S.z,20,420,1,.55,.2,.3)}})}function p(S,w){i.boom(S.x,w,S.z,1,14),w<1&&i.scorch(S.x,S.z,3.4),d(S.x,w+.6,S.z,w,10,8,.24),f(S.x,w,S.z,9,8,1.8),S.rig.S[ts+1]=-1.5}function m(S){i.wave(S.x,S.z,7,.8,1.2,.7,.25),i.light(S.x,5,S.z,22,420,1,.7,.35,.7)}function v(S,w,P){let k=S.rig,B=(w.upgrades?.[0]??-1)*4+(w.upgrades?.[1]??-1);w.down&&k.downT<0?(k.downT=k.known?n:n-qi(2,xs.time-w.respawnT),k.y0=S.y,k.crashed=!k.known,k.twist=.5,k.known&&P&&x(S)):!w.down&&k.downT>=0&&(k.downT=-1,k.upT=n,k.landed=!1,k.S.fill(0),k.yaw=k.acc=k.fwd=0,k.ry=S.ry,k.men[0].x=1e9,S.kind==="owl"&&(S.y=(S.floor??0)+1.6),P&&m(S)),B!==k.code&&(k.known&&!w.down&&(k.pulseT=n),k.code=B),k.known=!0}function b(S,w,P,k){let B=S.model.userData.par,H=n-w.upT,F=n-w.pulseT,$=bn((.62-P)*.95,0,.55),O=0,Y=1;if(P<.3&&Ne(n*23+w.seed)*Ne(n*7.1+w.seed*3)>.45&&(Y=.3),H<1&&(Y=H<.45?0:Ne(H*60)>.2||H>.8?1:.15),w.downT>=0){let q=n-w.downT;$=Er(1,.4+q*2),O=q<.3?q/.3:qi(.25,1-q/7),Y=q<.3&&Ne(q*70)>0?.8:0,S.kind==="wick"&&($=.2,O=0)}B[0]=$,B[1]=O,B[2]=Y,B[3]=F<.55?.38*(1-F/.55)**2:0,S.model.scale.setScalar(F<.35?1+.07*Ne(F/.35*Da):1)}let E={anvil:[.5,1.7,-2.7],rain:[.6,2.2,1.7],owl:[0,.8,-1.2],wick:[0,1.7,0]};function T(S,w,P,k){if(w>=.6||r)return;let B=E[S.kind],H=w<.3,F=S.kind==="wick",$=F?.6:1;c(S,P,B[0]+Ln(.6),B[2]+Ln(.5)),La(H?7.5:2.5+(.6-w)*9,k)&&h(a,S.y+B[1],o,H,$),H&&!F&&!s&&La(9,k)&&u(a,S.y+B[1]-.15,o,.62+Oe()*.3)}function I(S,w,P,k){if(r)return;let B=w<3.5,H=Oe()*Zs,F=Oe()*1.3,$=S.x+ei(H)*F,O=S.z+Ne(H)*F;La((B?13:7)*(s?.5:1),k)&&u($,P+.7+Oe()*.7,O,(B?.95:.65)+Oe()*.5,!0),w>.6&&La(B?7:4.5,k)&&h($,P+1.8,O,!0,1.25,!0),l++<5&&i.hold(S.x,P+2.6,S.z,13,(B?95:55)*(.8+.2*Ne(n*13+S.slot)*Ne(n*7.7)),1,.45,.12)}function A(S,w,P){let k=Ne(S.ry),B=ei(S.ry),H=P>0?1/P:0,F=Xs(S.ry-w.ry),$=S.mx*k+S.mz*B,O=S.vx*k+S.vz*B;w.ry=S.ry,w.yaw=Ys(w.yaw,bn(F*H,-4,4),P,9),w.acc=Ys(w.acc,bn((O-w.fwd)*H,-22,22),P,12),w.fwd=O,w.trk+=$,w.trkL+=$+F*1.68,w.trkR+=$-F*1.68}function y(S,w){let P=n-w.upT,k=1.3-9*P*P;return k>0?k:(w.landed||(w.landed=!0,w.S[ts+1]=-2.4,w.S[ws+1]=.5,f(S.x,S.y,S.z,9,5,1.7)),0)}let M=S=>qi(0,S-xs.time+.8)*2.4;function z(S,w,P,k,B,H){if(s||r||qo)return;let F=Ms(w.fwd),$=bn(F/6,0,1.2);if(!(F<1.2)){for(let O of[-1,1])if(La(B*$,U)){c(S,S.ry,P*O+Ln(.5),k+Ln(.6));let Y=Ne(S.ry),q=ei(S.ry),Z=-1.4-Oe()*1.2;t.put(Ia,a,S.y+.3,o,Y*Z+Ln(1),1+Oe()*.8,q*Z+Ln(1),.5+Oe()*.3,.22*H,(.7+Oe()*.5)*H,Go,Vo,Wo,.42),Oe()<.6&&t.put(hx,a,S.y+.25,o,Y*Z*2+Ln(2),2.2+Oe()*1.6,q*Z*2+Ln(2),.42,.035,0,Go,Vo,Wo,.9,-14)}}}let U=0;function g(S,w,P,k,B){let H=w.S,F=k.hull,$=n-w.downT;if(w.downT>=0){let rt=Er(1,$/.75),J=Ho(rt),ot=k.turret,xt=ot.userData.p0;ot.position.set(xt.x+.35*rt,xt.y+7*rt*(1-rt)+.16*rt,xt.z-.4*rt),ot.rotation.set(-.35*Ne(rt*Da)-.07*J,w.twist*1.6*J+w.aimed,.17*J+.4*Ne(rt*Da)),k.gun.rotation.x=.13*J,F.position.y=F.userData.p0.y-.13*J+ui(H,ts,0,15,.35,B),F.rotation.set(ui(H,ws,.03,11,.3,B),0,ui(H,$s,-.07,11,.3,B)),rt===1&&!w.crashed&&(w.crashed=!0,H[ts+1]=-1.3,f(S.x,S.y,S.z,5,3,1.4)),P.fire(0,9),k.turret.position.z=xt.z-.4*rt,P.fire(1,9),k.turret.position.z=xt.z-.4*rt,S.model.position.y=S.y-M($);return}A(S,w,B);let Y=bn(Ms(w.fwd)/7,0,1),q=S.model.userData.links;q[0].rotation.x=q[1].rotation.x=w.trkR/.66%Zs,q[2].rotation.x=q[3].rotation.x=w.trkL/.66%Zs,ui(H,ws,-w.acc*.0042,12,.33,B),ui(H,$s,w.yaw*w.fwd*.0055,11,.4,B),ui(H,ts,0,15,.35,B),F.rotation.set(bn(H[ws],-.12,.12)+Y*(.0055*Ne(w.trk*.8)+.003*Ne(w.trk*1.9+1)),0,bn(H[$s],-.11,.11)+Y*.004*Ne(w.trk*.55)),F.position.y=F.userData.p0.y+bn(H[ts],-.14,.14),w.aimed=k.turret.rotation.y=Xs(S.aim-S.ry),k.turret.rotation.x=k.turret.rotation.z=k.gun.rotation.x=0,k.turret.position.copy(k.turret.userData.p0),P.fire(0,n-S.fire[0]);let Z=k.turret.position.z;P.fire(1,n-S.fire[1]),k.turret.position.z=Er(Z,k.turret.position.z),S.model.position.y=S.y+y(S,w),z(S,w,1.7,-3.1,17,1)}function _(S,w){let P=S.aim-S.ry,k=S.rig.S;k[ws+1]-=w*ei(P),k[$s+1]+=w*1.2*Ne(P)}function R(S,w,P,k,B,H){let F=w.S,$=k.hull,O=k.box,Y=n-w.downT;if(w.downT>=0){let J=Ho(Y/.5),ot=Y<.5?0:.05*Math.exp(-(Y-.5)*5)*Ne((Y-.5)*22);$.position.y=$.userData.p0.y-.24*J+ui(F,ts,0,14,.35,B),$.rotation.set(ui(F,ws,.055,10,.32,B),0,ui(F,$s,.08,10,.32,B)),k.launcher.rotation.set(0,w.aimed+w.twist*J,.3*J+ot),O.rotation.x=-.5+.42*J,O.position.copy(O.userData.p0);for(let xt=0;xt<6;xt++)P.wheels[xt].rotation.z=xt%2?-.16*J:.16*J;S.model.position.y=S.y-M(Y);return}A(S,w,B);let q=bn(Ms(w.fwd)/9,0,1);w.steer=Ys(w.steer,bn(Math.atan(5.2*w.yaw/qi(Ms(w.fwd),3)),-.5,.5),B,12),P.roll(w.trk%(Zs*.63),w.steer);for(let J=0;J<6;J++)P.wheels[J].rotation.z=0;ui(F,ws,-w.acc*.0036,10,.32,B),ui(F,$s,w.yaw*w.fwd*.0062,8.5,.36,B),ui(F,ts,0,13,.33,B),$.rotation.set(bn(F[ws],-.1,.1)+q*.005*Ne(w.trk*.9),0,bn(F[$s],-.15,.15)+q*.006*Ne(w.trk*.6)),$.position.y=$.userData.p0.y+bn(F[ts],-.16,.16),w.aimed=k.launcher.rotation.y=Xs(S.aim-S.ry),k.launcher.rotation.x=k.launcher.rotation.z=0;let Z=n-w.salvoT,rt=Z<1.3?.8:H||n-S.shotT<5?.52:.2;F[of]===0&&(F[of]=rt),O.rotation.x=-bn(ui(F,of,rt,Z<1.3?19:9,.55,B),.05,.98),O.position.copy(O.userData.p0),S.model.position.y=S.y+y(S,w),z(S,w,1.05,-3.7,11,.8)}function C(S,w,P,k,B){let H=S.rig.S,F=Ne(S.aim),$=ei(S.aim);if(H[of+1]+=1.5*B,H[ts+1]-=.35*B,_(S,.1*B),r)return;i.put(Qi,w-F*.2,P-.2,k-$*.2,0,0,0,.07,.7,1,2.2,1.2,.45);let O=9+Oe()*5,Y=S.y+.4;if(i.put(Pi,w-F*.6,P-.4,k-$*.6,-F*O+Ln(2),-2.5,-$*O+Ln(2),.6+Oe()*.3,.45,1.5,.62,.3,.12,0,2.6),!s){let q=Ln(2.4),Z=ei(q),rt=Ne(q),J=-F*Z-$*rt,ot=-$*Z+F*rt;t.put(Ia,w-F*2.2,Y,k-$*2.2,J*O*.6,.5,ot*O*.6,.8+Oe()*.4,.5,1.7,Go,Vo,Wo,.42,0,.09,!0)}}function G(S,w,P,k,B){let H=P.soldiers,F=w.downT>=0,$=n-w.downT,O=n-w.upT,Y=S.speed>.8,q=n-S.shotT<2.5;S.model.rotation.y=0,S.model.position.set(S.x,S.y,S.z);let Z=Y?Math.atan2(S.vx,S.vz):S.aim,rt=Xs(Z-w.form);Ms(rt)>1.75&&(w.form=Xs(w.form+Da),w.flip=!w.flip,rt=Xs(Z-w.form)),(Y||Ms(rt)>.9||w.turning)&&(w.form+=rt*Er(1,k*(Y?5:4)),w.turning=!Y&&Ms(rt)>.08);let J=Ho(S.speed/5),ot=Ne(w.form),xt=ei(w.form),st=w.men[0].x>1e8||Ms(w.men[0].x-S.x)+Ms(w.men[0].z-S.z)>16;S.head=w.form,st&&(w.form=S.aim);for(let bt=0;bt<6;bt++){let mt=w.flip?5-bt:bt,Et=H[bt],pt=w.men[bt],zt=Ra[mt],kt=v3[mt],Qt=B<.6&&bt===3||B<.3&&(bt===2||bt===5),Pe=n-pt.fireT,Se=n-pt.loadT;if(!F){let K=zt[0]*(1+.12*J)+J*.3*Ne(n*.7+bt*2.1),gt=zt[1]*(1+.3*J)-J*(kt+(Qt?1.1:0)),ft=S.x+K*xt+gt*ot,Nt=S.z-K*ot+gt*xt;st&&(pt.x=ft,pt.z=Nt,pt.vx=pt.vz=0,pt.ry=S.aim);let Lt=ft-pt.x,Ot=Nt-pt.z,Zt=Bo(Lt,Ot),de=Y?3.4-kt:2.6,Dt=!Y&&Zt<(Bo(pt.vx,pt.vz)>.3?.06:.4),Jt=Dt?0:S.vx*.9+Lt*de,pe=Dt?0:S.vz*.9+Ot*de,Bt=Bo(Jt,pe),me=9;Bt>me&&(Jt*=me/Bt,pe*=me/Bt);let qe=O<1.1?0:1;pt.vx=Ys(pt.vx,Jt*qe,k,9),pt.vz=Ys(pt.vz,pe*qe,k,9),pt.x+=pt.vx*k,pt.z+=pt.vz*k}let tt=F?0:Bo(pt.vx,pt.vz),Ae=Ho((tt-.25)/1.6),he=1.5+.33*tt;pt.ph+=tt*k/he*Zs;let le=Ae>.3?Math.atan2(pt.vx,pt.vz):S.aim;F||(pt.ry+=Xs(le-pt.ry)*Er(1,k*(Ae>.3?9:6+bt*.5)));let Ct=q&&!Qt,Pt=Ne(pt.ph),Mt=ei(pt.ph),Tt=Er(.82,.26+.09*tt)*Ae;pt.kn=Ys(pt.kn,zt[2]&&Ct&&Ae<.2&&!F||Qt&&Ae<.1&&!F?1:0,k,9);let V=pt.kn;Et.root.position.set(pt.x-S.x,0,pt.z-S.z),Et.root.rotation.y=pt.ry;let L=0,et=pt.side;if(F){let K=$-pt.wait;L=K<0?0:K<.42?(K/.42)**2.2:1-.05*Math.exp(-(K-.42)*9)*Ms(Ne((K-.42)*16))}else if(O<2){let K=O-.15-pt.wait*1.1;L=1-Ho(K/.6),et=1}let vt=F?Er(.6,L)*.6:O<2?Ne(Er(1,L)*Da)*.75:0,ct=qi(V,vt);Et.body.rotation.set(et*L*1.5,L*(pt.side*.5),0),Et.body.position.y=-.51*ct*(1-L)+.05*Ms(Mt)*Ae*(.4+tt*.1)+(et>0?.2:.42)*L,F&&(Et.body.position.y-=M($)*.5);for(let K=0;K<2;K++){let[gt,ft]=Et.legs[K],Nt=K?-1:1,Lt=K?.15:-1.45,Ot=K?1.35:1.45,Zt=K?.2:-.22,de=1-qi(Ae,ct),Dt=qi(0,ct-Ae);gt.rotation.x=Zt*de+Lt*Dt-Tt*Pt*Nt-.12*Ae+L*(K?.25:-.3)*(1-ct),ft.rotation.x=.1*de+Ot*Dt+(.25+1.25*qi(0,Mt*Nt))*Tt*1.1+L*.35}let ut=Se>0&&Se<1.5&&!Ae?Ne(Se/1.5*Da)**.5:0,St=x3(Pe,.13),ht=Pe<.7&&!F,dt=ht&&Ae>.2?bn(Xs(S.aim-pt.ry),-1.2,1.2):0;Et.torso.rotation.set(.13*(1-Ae)+(.14+.02*tt)*Ae+.32*ut-.09*St+(Qt?.38:0),.13*Pt*Ae+dt,0);let It=ht||Ct&&Ae<.3?-.02:.5;pt.arm=Ys(pt.arm,ut?.72:Qt?.75:F?.9:It,k,13),Et.arms.rotation.x=pt.arm-.05*St,Et.arms.rotation.y=.5*ut,Et.arms.position.z=Et.arms.userData.p0.z-.1*St}}function X(S,w,P,k){let B=S.rig;for(let H=0;H<6;H++){let F=B.next=(B.next+1)%6,$=B.men[F];if(n-$.loadT<1.5||P<.6&&F===3||P<.3&&(F===2||F===5))continue;$.fireT=n+w,++$.shots>=13&&($.shots=0,$.loadT=n+w+.25);let O=$.x>1e8?S.x:$.x,Y=$.x>1e8?S.z:$.z;return k.set(O+Ne(S.aim)*1.45+ei(S.aim)*.12,S.y+1.5-.5*$.kn,Y+ei(S.aim)*1.45-Ne(S.aim)*.12),F}return-1}function D(S,w,P,k,B,H){let F=w.S,$=S.model,O=S.floor??0,Y=n-w.downT;if(w.downT>=0){let Et=qi(O+1.25,w.y0-11*Y*Y),pt=Math.sqrt(qi(0,w.y0-O-1.25)/11),zt=bn(Y/qi(pt,.05),0,1),kt=Ho(zt);zt===1&&!w.crashed&&(w.crashed=!0,Y<pt+1&&p(S,O)),w.power=Ys(w.power,0,B,2.2),w.spin+=B*24*w.power,k.rotorL.rotation.y=w.spin,k.rotorR.rotation.y=-w.spin*.3,$.rotation.y=S.head+3.4*zt*zt,$.position.set(S.x,(zt<1?Et:O+1.25)+ui(F,ts,0,14,.4,B)-M(Y),S.z),P.lean(.25*kt*(1-.5*kt),.21*kt),k.ductL.rotation.x=.1*kt,k.ductR.rotation.x=-.32*kt,k.gun.rotation.x=0,P.setAltitude(qi(.2,$.position.y-O)),zt<1&&Y>.4&&!r&&La(34,B)&&h(S.x,Et+.5,S.z,!0,1,!0);return}w.power=Ys(w.power,1,B,2.5);let q=S.head;S.head+=Xs(S.aim-S.head)*Er(1,B*7),w.yaw=Ys(w.yaw,bn(Xs(S.head-q)*(B>0?1/B:0),-3,3),B,7);let Z=Ne(S.head),rt=ei(S.head),J=S.vx*Z+S.vz*rt,ot=S.vx*rt-S.vz*Z,xt=H<.3?.045:0;$.position.set(S.x,S.y+Ne(n*1.7+S.slot)*.25,S.z),$.rotation.y=S.head,ui(F,ws,bn(J*.021,-.32,.36),6,.6,B),ui(F,$s,bn(-ot*.026-w.yaw*J*.011,-.5,.5),6,.55,B),P.lean(F[ws]+xt*Ne(n*2.3),F[$s]+xt*1.5*Ne(n*1.7+1)),k.ductL.rotation.x=bn(J*.013+w.yaw*.07,-.28,.32),k.ductR.rotation.x=bn(J*.013-w.yaw*.07,-.28,.32),w.spin+=B*24*(.35+.65*w.power),k.rotorL.rotation.y=w.spin,k.rotorR.rotation.y=-w.spin;let st=n-S.shotT,bt=st<.3?1-st%.09/.09:0;if(k.gun.position.z=k.gun.userData.p0.z-.16*bt*bt,k.gun.rotation.x=-.02*bt,P.setAltitude(qi(1.2,S.y-O)),s||r||S.flat===!1)return;let mt=bn(1.5-(S.y-O)/26,.25,1);if(w.wash+=B*(1+Bo(S.vx,S.vz)*.05),w.wash>.42&&(w.wash=Ln(.06),t.put(cx,S.x,O+.16,S.z,S.vx*.3,0,S.vz*.3,.95,2.4,7.2,Go,Vo,Wo,(qo?.3:.17)*mt/(1+Bo(S.vx,S.vz)*.07))),!qo&&La(9*mt,B)){let Et=Oe()*Zs,pt=3+Oe()*1.4;t.put(Ia,S.x+ei(Et)*pt,O+.25,S.z+Ne(Et)*pt,ei(Et)*7+S.vx*.2,.35,Ne(Et)*7+S.vz*.2,.7,.45,1.5,Go,Vo,Wo,.28*mt)}}return{shove:_,rocketOff:C,rifle:X,notice:v,begin(S,w,P){n=S,s=w==="low",r=P,l=0,t.begin(S)},end(){t.end()},pose(S,w,P,k){let B=S.model,H=B.userData,F=H.parts,$=S.rig,O=w.hp/w.maxHp,Y=$.downT>=0;U=P,S.kind==="owl"?D(S,$,H,F,P,O):S.kind==="wick"?G(S,$,H,P,O):(B.position.set(S.x,S.y,S.z),B.rotation.y=S.ry,S.kind==="anvil"?g(S,$,H,F,P):R(S,$,H,F,P,k)),b(S,$,O,P),Y?S.kind!=="wick"&&(S.kind!=="owl"||$.crashed)&&I(S,n-$.downT,(S.kind==="owl"?S.floor??0:S.y)-M(n-$.downT),P):T(S,O,S.kind==="owl"||S.kind==="wick"?S.head:S.ry,P)},clear(){t.clear()}}}var Yp=Math.PI*2,lf=i=>i-Yp*Math.floor(i/Yp+.5),dx=(i,t,e)=>Math.min(e,Math.max(t,i)),Xp=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),yc={anvil:Ap,rain:Rp,wick:Cp,owl:Pp},y3={brute:Lp,spitter:Dp,boss:kp},_c=class{constructor(){this.t=new Float64Array(4).fill(-1),this.v=new Float32Array(16),this.n=0,this.x=this.z=this.ry=this.aim=0}push(t,e,n,s,r){let{v:a}=this;if(this.t.copyWithin(0,1),a.copyWithin(0,4),this.n&&Math.hypot(e-a[8],n-a[9])>14)for(let o=0;o<3;o++)this.t[o]=t-3+o,a[o*4]=e,a[o*4+1]=n,a[o*4+2]=s,a[o*4+3]=r;this.t[3]=t,a[12]=e,a[13]=n,a[14]=s,a[15]=r,this.n++}at(t){let e=this.t,n=this.v,s=2;for(;s>0&&e[s]>t;)s--;e[s]<0&&(s=3);let r=s*4,a=Math.min(3,s+1)*4,o=a>r?dx((t-e[s])/(e[s+1]-e[s]||1),0,1.25):0;this.x=n[r]+(n[a]-n[r])*o,this.z=n[r+1]+(n[a+1]-n[r+1])*o,this.ry=n[r+2]+lf(n[a+2]-n[r+2])*o,this.aim=n[r+3]+lf(n[a+3]-n[r+3])*o}},_3={me:[1.35,.52,.08],mate:[.09,.62,.78],other:[.11,.118,.125]};function px(i,t,e=()=>"high"){let n=ux(i),s=fx(t,n,e),r=new zn;i.add(r);let a=new Q,o=Array.from({length:30},(D,S)=>({slot:S,tr:new _c,x:0,z:0,y:0,ry:0,aim:0,lx:0,lz:0,vx:0,vz:0,speed:0,head:0,dist:0,fire:[-9,-9],side:0,shotT:-9,model:null,key:"",bank:{},rig:qp(),mx:0,mz:0,flat:!0,shown:!1,hurt:0,hp:0,seen:!1})),l={brute:[],spitter:[],boss:[]},c=new Map,h=[],u=0,f=-1,d=0,x=0,p=new Zn;p.setAttribute("position",new re([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),p.setIndex([0,2,1,0,3,2]);let m=new Float32Array(120),v=new Float32Array(120),b=new $n(m,4),E=new $n(v,4);b.setUsage(Bs),E.setUsage(Bs),p.setAttribute("a",b),p.setAttribute("b",E),p.instanceCount=30;let T=new Ie(p,new we({transparent:!0,depthWrite:!1,blending:Nn,uniforms:{uPx:{value:.001}},vertexShader:"attribute vec4 a,b;uniform float uPx;varying vec2 q;varying vec4 c;varying float w;void main(){vec4 m=viewMatrix*vec4(a.xyz,1.);w=(b.r<.1?.72:b.r<.2?.55:1.)*max(.2,-m.z*uPx*1.5)/a.w;q=position.xz*(1.+w);c=b;gl_Position=a.w<=0.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(a.x+q.x*a.w,a.y,a.z+q.y*a.w,1.);}",fragmentShader:"varying vec2 q;varying vec4 c;varying float w;void main(){float r=length(q),k=1.-smoothstep(w*.5,w,abs(r-1.));float d=dot(q/max(r,.01),vec2(sin(c.w),cos(c.w)));k+=.8*step(.2,max(c.g,c.r))*smoothstep(.93,.95,d)*(1.-smoothstep(w,w*1.8,abs(r-1.-w)));gl_FragColor=vec4(c.rgb*k,1.);}"}));T.frustumCulled=!1,T.layers.set(1),T.renderOrder=3,i.add(T);function I(D,S,w){let P=S+w;if(D.key!==P){if(D.model&&D.model.removeFromParent(),D.shown=!1,D.key=P,!D.bank[P]){let k=yc[S](wr[w]);k.traverse(B=>{B.castShadow=!1}),D.bank[P]=k}D.model=D.bank[P],D.kind!==S&&(D.floor=void 0),D.kind=S,D.team=w,D.y=S==="owl"?22:0}}let A=(D,S)=>{D.shown!==S&&(D.shown=S,S?r.add(D.model):D.model.removeFromParent())},y=(D,S)=>!D.shown||!S?(a.set(D.x+Math.sin(D.aim)*4,D.y+2.2,D.z+Math.cos(D.aim)*4),a):(S.updateWorldMatrix(!0,!1),a.setFromMatrixPosition(S.matrixWorld)),M={x:0,z:0,y:0,ry:0,aim:0,aimR:30,kind:"anvil",live:!1},z=[];function U(D,S,w){Object.assign(M,Uo(M,D,S,_t)),z.push(w,M.x,M.z,M.ry),z.length>240&&z.splice(0,4)}function g(D){if(D.down||!M.live||D.kind!==M.kind){M.x=D.x,M.z=D.z,M.ry=D.ry,M.aim=D.aim,M.aimR=D.aimR,M.kind=D.kind,M.live=!D.down,z.length=0;return}let S=Math.hypot(D.x-M.x,D.z-M.z),w=D.x-M.x,P=D.z-M.z,k=lf(D.ry-M.ry);for(let B=0;B<z.length;B+=4){let H=D.x-z[B+1],F=D.z-z[B+2],$=Math.hypot(H,F);$<S&&(S=$,w=H,P=F,k=lf(D.ry-z[B+3]))}if(S>9)M.x=D.x,M.z=D.z,M.ry=D.ry,z.length=0;else{let B=S>.4?.3:.08;M.x+=w*B,M.z+=P*B,M.ry+=k*.1}}function _(D,S,w){if(D.tick!==f){if(f=D.tick,d=w,D.players.forEach((P,k)=>{let B=o[k];B.tr.push(D.tick,P.x,P.z,P.ry,P.aim),P.hp<B.hp-.5&&(B.hurt=x),B.hp=P.hp,B.maxHp=P.maxHp}),D.players[S].bot?M.live=!1:g(D.players[S]),!C.over)for(let P of D.foes){let k=c.get(P.id);if(!k){let H=l[P.type].pop()??R(P.type);k={id:P.id,type:P.type,G:H,tr:new _c,state:"walk",since:x,x:P.x,z:P.z,hp:1,off:P.id*1.7%6},c.set(P.id,k)}k.tr.push(D.tick,P.x,P.z,P.ry,0);let B=P.state==="walk"?"walk":"attack";B!==k.state&&(k.state=B,k.since=x),k.hp=P.hp/P.maxHp,k.seen=f}if(!C.over)for(let[P,k]of c)k.seen!==f&&(k.dieT=x,h.push(k),c.delete(P))}}let R=D=>{let S=y3[D]();return S.traverse(w=>{w.castShadow=!1}),S},C={units:o,foes:c,me:M,root:r,boss:null,over:!1,fall(D){C.over=!0;for(let S of c.values())S.dieT=x+D(S.x,S.z),h.push(S);c.clear()},*warm(){for(let D of Object.keys(yc))for(let S of["me","mate","other"])yc[D](wr[S]),yield;for(let D=0;D<6;D++)l.brute.push(R("brute")),l.spitter.push(R("spitter"));yield,l.boss.push(R("boss")),yield},sync:_,predict:U,update(D,S,w,P,k,B,H){x=S;let F=f+Math.min(3,(S-d)*10)-1.05;Math.abs(F-u)>8?u=F:u+=D*10+(F-u-D*10)*Math.min(1,D*6),s.begin(x,e(),t.far.d>420);let $=w.phase==="wave"||w.phase==="boss",O=w.players[P],Y=O.bot;T.material.uniforms.uPx.value=t.uT?H.userData.px:.001;for(let q=0;q<o.length;q++){let Z=o[q],rt=w.players[q],J=q===P;I(Z,rt.kind,J?"me":rt.gate===O.gate?"mate":"other"),J&&!Y&&M.live?(Z.x=M.x,Z.z=M.z,Z.ry=M.ry,Z.aim=M.aim):(Z.tr.at(u),Z.x=Z.tr.x,Z.z=Z.tr.z,Z.ry=Z.tr.ry,Z.aim=Z.tr.aim),Math.hypot(Z.x-Z.lx,Z.z-Z.lz)>12&&(Z.lx=Z.x,Z.lz=Z.z);let ot=D>0?1/D:0,xt=(Z.mx=Z.x-Z.lx)*ot,st=(Z.mz=Z.z-Z.lz)*ot;Z.vx=Xp(Z.vx,xt,D,8),Z.vz=Xp(Z.vz,st,D,8),Z.speed=Math.hypot(Z.vx,Z.vz),Z.dist+=Math.hypot(Z.x-Z.lx,Z.z-Z.lz),Z.lx=Z.x,Z.lz=Z.z;let bt=q*4,mt=!rt.down;m[bt]=Z.x,m[bt+1]=ji(Z.x,Z.z)+.1,m[bt+2]=Z.z,m[bt+3]=mt?J?5.4:(Z.kind==="wick"?3.6:4.5)*(Z.team==="mate"?1:.84):0;let Et=_3[Z.team];v[bt]=Et[0],v[bt+1]=Et[1],v[bt+2]=Et[2],v[bt+3]=Z.aim;let pt=Math.abs(Z.x-k.x)<B*1.9&&Math.abs(Z.z-k.z)<B*1.5;if(Z.kind==="owl"){let zt=Bp(Z.x,Z.z,5),kt=Bp(Z.x,Z.z);Z.floor=kt||ji(Z.x,Z.z),Z.flat=zt===kt,mt&&(Z.y=Xp(Z.y,Math.max(ae.owl.y,zt+5),D,3))}else Z.y=ji(Z.x,Z.z);s.notice(Z,rt,pt),A(Z,pt),pt&&s.pose(Z,rt,D,$)}b.needsUpdate=E.needsUpdate=!0,s.end(),C.boss=null;for(let q of c.values()){q.tr.at(u),q.x=q.tr.x,q.z=q.tr.z;let Z=q.type==="boss"||Math.abs(q.x-k.x)<B*1.9&&Math.abs(q.z-k.z)<B*1.5;if(Z!==!!q.G.parent&&(Z?r.add(q.G):q.G.removeFromParent()),!Z)continue;q.G.position.set(q.x,ji(q.x,q.z),q.z),q.G.rotation.y=q.tr.ry;let rt=S-q.since;if(q.G.userData.pose(q.state==="walk"?S+q.off:rt/Hi[q.type].period*(q.type==="brute"?1.3:q.type==="spitter"?1.5:3.2),q.state),q.type==="boss"){C.boss=q;let J=.85+.15*Math.sin(S*9)*Math.sin(S*5.3);t.hold(q.x+Math.sin(q.tr.ry)*6,4,q.z+Math.cos(q.tr.ry)*6,38,900*J,1,.36,.08),Math.random()<D*14&&t.put(Ca,q.x+(Math.random()-.5)*6,6+Math.random()*3,q.z+(Math.random()-.5)*6,(Math.random()-.5)*4,4+Math.random()*5,(Math.random()-.5)*4,1.3,.06,.06,2.4,.8,.15,-3,.5),Math.random()<D*9&&t.put(Pi,q.x+(Math.random()-.5)*5,7,q.z+(Math.random()-.5)*5,1,3,0,2.4,2,6,.1,.035,.012,0,.6)}else q.type==="spitter"&&t.hold(q.x,2.4,q.z,11,26,.42,1,.08)}for(let q=h.length-1;q>=0;q--){let Z=h[q],rt=S-Z.dieT,J=Z.type==="boss"?1e9:5;!Z.G.parent&&rt<.2&&r.add(Z.G),Z.G.position.y=rt>J-1.5?-(rt-J+1.5)*1.4:0,Z.G.userData.pose(dx(rt,0,6),"die"),rt>J&&(Z.G.removeFromParent(),l[Z.type].push(Z.G),h.splice(q,1))}},showcase(D){let S=[l.brute[0],l.spitter[0],l.boss[0],...o.slice(0,1).flatMap(P=>P.model?[P.model]:[])],w=Object.keys(yc).map(P=>yc[P](wr.other));for(let P of[...S.slice(0,3),...w])P.position.set(D.x,0,D.z),r.add(P);return()=>{for(let P of[...S.slice(0,3),...w])P.removeFromParent()}},reset(){C.over=!1;for(let D of[...c.values(),...h])D.G.removeFromParent(),l[D.type].push(D.G);c.clear(),h.length=0,f=-1,M.live=!1,s.clear();for(let D of o)D.tr=new _c,D.rig=qp(),D.fire[0]=D.fire[1]=D.shotT=-9},shot:X,down(){},up(){}};function G(D,S,w,P,k,B){if(D.kind!=="rain")return;let H=D.model.userData,F=y(D,H.muzzle);if(t.rocket(F.x+Math.random()-.5,F.y,F.z+Math.random()-.5,S,w,P),B&&t.light(F.x,F.y+1,F.z,20,190*B,1,.62,.26,.12),!D.shown)return;let $=y(D,H.breech);s.rocketOff(D,$.x,$.y,$.z,k)}function X(D){if(D.foe!==void 0){let F=c.get(D.foe),$=2.6,O=D.ft,Y=-14,q=-$/O-.5*Y*O;t.put(rf,F?.x??D.x,$,F?.z??D.z,(D.tx-D.x)/O,q,(D.tz-D.z)/O,O,.8,.9,.5,1.5,.08,Y),t.ring(D.tx,D.tz,Hi.spitter.splash,O,.12,.42,.03);return}let S=o[D.slot];if(!S?.model||S.rig.downT>=0)return;let w=S.model.userData,P=w.parts,k=Math.sin(S.aim),B=Math.cos(S.aim),H=F=>(Math.random()-.5)*F;switch(S.shotT=x,D.w){case"cannon":{S.side^=1,S.fire[S.side]=x;let F=y(S,w.muzzles?.[S.side]),$=Math.hypot(D.tx-F.x,D.tz-F.z);return t.tracer(F.x,F.y,F.z,D.tx,.6,D.tz,260,.13,3,1.8,.8),t.muzzle(F.x,F.y,F.z,k,B,1.35),s.shove(S,.62),$}case"mg":{let F=S.y+2.9;for(let $=0;$<3;$++)t.tracer(S.x,F,S.z,D.tx+H(3),.8,D.tz+H(3),130,.035,2.4,1.15,.4,$*.09);return}case"canister":{let F=y(S,w.muzzles?.[0]),$=F.x,O=F.y,Y=F.z;S.fire[0]=S.fire[1]=x,s.shove(S,1.25);let q=ae.anvil.ability;for(let Z=0;Z<42;Z++){let rt=S.aim+H(q.half*2),J=q.range*(.5+Math.random()*.6);t.tracer($,O,Y,$+Math.sin(rt)*J,.4,Y+Math.cos(rt)*J,95+Math.random()*50,.045,2.8,1.5,.5)}t.muzzle($,O,Y,k,B,2.6);for(let Z=0;Z<16;Z++){let rt=S.aim+H(q.half*1.6),J=12+Math.random()*26;t.put(sf,$,O,Y,Math.sin(rt)*J,H(3),Math.cos(rt)*J,.35,1,2.8,1,1,1,0,2.5),t.put(Pi,$,O,Y,Math.sin(rt)*J,1,Math.cos(rt)*J,1.5,1.2,4,.2,.12,.07,0,2.2)}return}case"rocket":{let F=Math.max(0,Math.round((D.ft-ae.rain.main.flight)/.15)),$=()=>G(S,D.tx,D.tz,D.ft-F*.08,.7,.8);F?t.later(F*.08,$):$();return}case"salvo":{let F=ae.rain.ability.r,$=.24;S.rig.salvoT=x,t.ring(D.tx,D.tz,F,D.ft+.3,1.1,.42,.08);for(let O=0;O<12;O++){let Y=Math.random()*Yp,q=Math.sqrt(Math.random())*F*.8;t.later($+O*.05,()=>G(S,D.tx+Math.sin(Y)*q,D.tz+Math.cos(Y)*q,D.ft-$,.55,O%3?0:1.1))}return}case"rifle":{for(let F=0;F<3;F++){let $=F*.08+Math.random()*.04;if(s.rifle(S,$,S.hp/S.maxHp,a)<0)break;let{x:O,y:Y,z:q}=a;t.tracer(O,Y,q,D.tx+H(2.4),1,D.tz+H(2.4),150,.03,2.5,1.5,.6,$),t.put(Qi,O,Y,q,0,0,0,.05,.36,.5,2.6,1.7,.7,0,0,$)}Math.random()<.4&&t.light(S.x+k*2,2,S.z+B*2,11,45,1,.7,.35,.08);return}case"gun":{let F=y(S,w.muzzle);for(let $=0;$<3;$++)t.tracer(F.x,F.y,F.z,D.tx+k*($*2-1)+H(1.6),.4,D.tz+B*($*2-1)+H(1.6),170,.05,2.8,1.5,.55,$*.09);t.put(Qi,F.x+k,F.y,F.z+B,0,0,0,.06,.9,1.2,2.8,1.8,.8);for(let $=0;$<2;$++)t.put(Ca,D.tx+H(3),.3,D.tz+H(3),H(6),5+Math.random()*4,H(6),.35,.04,.04,2,1,.3,-20,0,.12);t.light(D.tx,1.5,D.tz,9,38,1,.6,.25,.1);return}case"strike":{let F=ae.owl.ability,$=y(S,w.muzzle),O=$.x,Y=$.y,q=$.z;for(let Z=0;Z<6;Z++){let rt=8+(F.len-8)*Z/5,J=S.x+k*rt,ot=S.z+B*rt;t.later(Z*.12,()=>t.tracer(O+(Z%2?1.6:-1.6)*B,Y,q-(Z%2?1.6:-1.6)*k,J,.4,ot,Math.hypot(rt,Y)/.33,.12,3,1.7,.7))}t.muzzle(O,Y,q,k,B,1.4);return}case"flare":{t.put(rf,S.x,S.y+2,S.z,(D.tx-S.x)/D.ft,26/D.ft,(D.tz-S.z)/D.ft,D.ft,.9,1.2,3,2.3,1.5,0);return}}}return C}on();on();Ji();var xx=.8,bc=[.56,.42],vx=(i,t)=>2*xx*Math.sin(i)/(bc[0]+(bc[1]-bc[0])*t),mx={leg:0,torso:1,head:2,arm:3},gx={skin:0,top:1,legs:2,eye:3,raw:4,hair:5,sleeve:6},Mc=class{constructor(){this.p=[],this.n=[],this.c=[],this.l=[],this.i=[]}loft(t,e,n,s,r,a,{cap:o=!1,bottom:l=!1,turn:c=0}={}){let h=[],u=[],f=this.p.length/3;for(let[m,v,b,E=0,T=0]of a)for(let I=0;I<r;I++){let A=(I+c)/r*Math.PI*2;h.push(T+Math.sin(A)*v,m,E+Math.cos(A)*b)}for(let m=0;m+1<a.length;m++)for(let v=0;v<r;v++){let b=m*r+v,E=m*r+(v+1)%r;u.push(b,E,b+r,E,E+r,b+r)}let d=(a.length-1)*r;if(o)for(let m=1;m+1<r;m++)u.push(d,d+m,d+m+1);if(l)for(let m=1;m+1<r;m++)u.push(0,m+1,m);let x=new Qe;x.setAttribute("position",new re(h,3)),x.setIndex(u),x.computeVertexNormals();let p=new Ft(s);a.forEach(m=>{for(let v=0;v<r;v++)this.c.push(p.r,p.g,p.b),this.l.push(mx[t],e,m[5]??0,gx[m[6]??n])}),this.p.push(...h),this.n.push(...x.attributes.normal.array),this.i.push(...u.map(m=>m+f))}box(t,e,n,s,[r,a,o],[l,c,h],u=0,f="xXyYzZ"){let d=new Ft(s),x={X:[1,0,0],x:[-1,0,0],Y:[0,1,0],y:[0,-1,0],Z:[0,0,1],z:[0,0,-1]};for(let p of f){let m=new Q(...x[p]),v=new Q(...Math.abs(m.y)?[1,0,0]:[0,1,0]),b=m.clone().cross(v),E=this.p.length/3;for(let[T,I]of[[-1,-1],[1,-1],[1,1],[-1,1]])this.p.push(r+(m.x+v.x*T+b.x*I)*l/2,a+(m.y+v.y*T+b.y*I)*c/2,o+(m.z+v.z*T+b.z*I)*h/2),this.n.push(m.x,m.y,m.z),this.c.push(d.r,d.g,d.b),this.l.push(mx[t],e,u,gx[n]);this.i.push(E,E+1,E+2,E,E+2,E+3)}}},$p=Xt?y1:{skin:["#38432f","#414731","#2f3b2d","#454632"],tops:["#121417","#1a1815","#11161a","#1e1a16","#171514","#1c1412","#141914","#211f1c"],legs:["#0d0f13","#12100e","#0c0e0f","#141312"]},fi="#ffffff",Zp="#1f1c19",yx="#1d1a1a";function b3(){let i=new Mc;i.loft("torso",0,"top",fi,8,[[.71,.225,.175],[.98,.195,.145,.01],[1.2,.235,.165,0],[1.4,.25,.145,-.02],[1.5,.1,.09,0]],{cap:!0}),i.loft("head",0,"skin",fi,6,[[1.42,.075,.075,.02],[1.6,.065,.07,.03]]),i.loft("head",0,"skin",fi,8,[[1.55,.07,.08,.07],[1.64,.125,.14,.05],[1.76,.15,.175,.03],[1.87,.13,.155,.02],[1.94,.06,.08,.01]],{cap:!0,bottom:!0}),i.loft("head",0,"hair",Zp,8,[[1.7,.14,.13,-.07],[1.86,.162,.165,-.015],[1.965,.08,.1,-.01]],{cap:!0}),i.box("head",0,"raw","#160c0e",[0,1.632,.17],[.11,.06,.05],0,"ZyY");for(let t of[-1,1])i.box("head",t,"eye",fi,[t*.075,1.755,.19],[.05,.036,.04],0,"ZYxX"),i.loft("arm",t,"sleeve",fi,6,[[.76,.045,.05,0,t*.33,1,"skin"],[1.05,.058,.062,0,t*.33,.5,"skin"],[1.12,.07,.075,0,t*.33,0],[1.44,.085,.085,0,t*.31,0]],{cap:!0}),i.box("arm",t,"skin","#c9c4b4",[t*.33,.68,.01],[.05,.18,.09],1),i.loft("leg",t,"legs",fi,6,[[.07,.065,.07,0,t*.13,1],[.44,.08,.085,0,t*.13,.5],[.64,.09,.1,0,t*.125,0],[.88,.075,.09,0,t*.09,0]]),i.box("leg",t,"raw",yx,[t*.13,.055,.055],[.13,.11,.3],2,"xXYzZ");return i}function M3(){let i=new Mc;i.loft("torso",0,"top",fi,6,[[.71,.225,.175],[1.2,.24,.17],[1.46,.2,.12,-.02]],{cap:!0}),i.loft("head",0,"skin",fi,5,[[1.45,.07,.08,.03],[1.68,.15,.165,.045],[1.87,.13,.15,.02]],{turn:.5}),i.loft("head",0,"hair",Zp,5,[[1.72,.15,.13,-.06],[1.94,.11,.13,0]],{cap:!0,turn:.5});for(let t of[-1,1])i.box("head",t,"eye",fi,[t*.075,1.755,.17],[.055,.042,.05],0,"Z"),i.loft("arm",t,"sleeve",fi,4,[[.6,.05,.065,0,t*.33,1,"skin"],[1.05,.066,.07,0,t*.33,.5,"skin"],[1.45,.095,.09,0,t*.31,0]]),i.loft("leg",t,"legs",fi,4,[[.05,.08,.085,0,t*.13,1],[.44,.095,.1,0,t*.13,.5],[.86,.085,.1,0,t*.095,0]]),i.box("leg",t,"raw",yx,[t*.13,.05,.06],[.13,.1,.29],2,"xXYZ");return i}function w3(){let i=new Mc;i.loft("torso",0,"top",fi,4,[[.78,.2,.17],[1.46,.3,.2]],{cap:!0,turn:.5}),i.loft("head",0,"skin",fi,4,[[1.48,.1,.12,.04],[1.82,.17,.19,.03]],{turn:.5}),i.loft("head",0,"hair",Zp,4,[[1.79,.18,.2,0],[1.95,.12,.14,0]],{cap:!0,turn:.5}),i.box("head",0,"eye",fi,[0,1.755,.15],[.19,.042,.05],0,"Z");for(let t of[-1,1])i.loft("arm",t,"skin",fi,3,[[.64,.055,.055,0,t*.33,0],[1.42,.07,.07,0,t*.33,0]]),i.loft("leg",t,"legs",fi,3,[[0,.1,.11,0,t*.13,0],[.85,.12,.13,0,t*.12,0]]);return i}var S3=[b3,M3,w3],cf={1:[[0,0,0]],2:[[0,0,0],[.72,-.62,.413]],3:[[0,0,0],[-.78,-.72,.413],[.62,-.95,.737]]};function _x(i,t=1){let e=S3[i](),n=new Zn,s=e.p.length/3,r=a=>cf[t].flatMap(()=>a);return n.setAttribute("position",new re(r(e.p),3)),n.setAttribute("normal",new re(r(e.n),3)),n.setAttribute("color",new re(r(e.c),3)),n.setAttribute("aL",new re(r(e.l),4)),t>1&&n.setAttribute("aF",new re(cf[t].flatMap(a=>Array.from({length:s},()=>a).flat()),3)),n.setIndex(cf[t].flatMap((a,o)=>e.i.map(l=>l+o*s))),n.userData.tris=e.i.length/3*t,n.userData.verts=s*t,n}var bx=`
attribute vec4 aL,iA,iB,iC;
#ifdef GROUPED
attribute vec3 aF;
#else
#define aF vec3(0.)
#endif
uniform float uT,uPx;uniform vec3 uSkin[4],uTop[8],uLeg[4];varying float vEye,vRim;vec3 hP,hN,hC;
float hh(float x){return fract(sin(x*91.73+.37)*4375.85);}
void rX(inout vec3 p,inout vec3 n,float a){float c=cos(a),s=sin(a);p.yz=vec2(p.y*c-p.z*s,p.y*s+p.z*c);n.yz=vec2(n.y*c-n.z*s,n.y*s+n.z*c);}
void rZ(inout vec3 p,inout vec3 n,float a){float c=cos(a),s=sin(a);p.xy=vec2(p.x*c-p.y*s,p.x*s+p.y*c);n.xy=vec2(n.x*c-n.y*s,n.x*s+n.y*c);}
void rY(inout vec3 p,inout vec3 n,float a){float c=cos(a),s=sin(a);p.xz=vec2(p.x*c+p.z*s,p.z*c-p.x*s);n.xz=vec2(n.x*c+n.z*s,n.z*c-n.x*s);}
// x: foot position -1..1, linear while planted so the sole does not slide; y: lift while swinging forward
vec2 step1(float u,float d){if(u<d)return vec2(1.-2.*u/d,0.);float w=(u-d)/(1.-d);return vec2(-1.+2.*w*w*(3.-2.*w),sin(w*PI));}
void horde(){
  float sd=fract(iC.x+aF.z),h1=hh(sd),h2=hh(sd+1.),h3=hh(sd+2.),h4=hh(sd+3.),h5=hh(sd+4.);
  float ph=fract(iB.x+aF.z*3.7),A=iB.y,cl=iB.z,run=iB.w,sA=sin(A),d=mix(${bc[0].toFixed(2)},${bc[1].toFixed(2)},run),side=aL.y,w=aL.z;
  float dead=iC.z>0.?max(iC.z*8.-h4*.12,0.):0.,k=min(dead/.42,1.);k*=k;float limp=smoothstep(0.,.35,dead);
  k-=step(.42,dead)*.07*abs(sin((dead-.42)*11.))*exp(-(dead-.42)*7.);
  vec2 L=step1(ph,d),Rr=step1(fract(ph+.5),d);float sl=L.x*sA,sr=Rr.x*sA,cA=cos(A);
  float drop=${xx.toFixed(2)}*(1.-max(L.y>0.?cA:sqrt(1.-sl*sl),Rr.y>0.?cA:sqrt(1.-sr*sr)))*(1.-limp);
  float wob=sin(uT*(1.1+h1)+sd*40.),beat=sin(ph*PI2),tq=uT*(4.2+2.6*h2)+sd*50.;
  float lean=mix(mix(.12+.26*h1,.5+.12*h1,run),.3+.12*sin(tq*.5),cl)+wob*.04;lean*=1.-limp;
  vec3 p=position,n=normal;
  if(aL.x<.5){
    vec2 g=side<0.?L:Rr;float lame=abs(side-(h3<.5?-1.:1.))<.5&&h4<.6?mix(.3,1.,run):1.;                 // most drag one foot
    float th=asin(g.x*sA),kn=g.y*(.2+1.25*A+.75*run)*lame+.03;float up=-(th+kn*.5);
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
      if(aL.w>2.5&&aL.w<3.5){                                                                             // eyes never shrink below about a pixel, or a far crowd twinkles
        vec3 c=vec3(side*.075,1.755,p.z);p=c+(p-c)*clamp(distance(cameraPosition,iA.xyz)*uPx*.8/.042,1.,2.2);}
      vec3 j=vec3(0.,1.47,.02);p-=j;rZ(p,n,(h4-.5)*.75+beat*.05);rX(p,n,-lean*.55+(h5-.5)*.3+cl*.12*sin(tq*.7)-limp*.3);rY(p,n,(h3-.5)*.7+wob*.12);p+=j;
    }
    p.y-=.81;rX(p,n,lean);rZ(p,n,beat*.09*(.4+A)+(h5-.5)*.16+wob*.02);rY(p,n,(sl-sr)*.22+cl*.18*sin(tq*.5));p.y+=.81;
  }
  p.y-=drop;p.xz+=vec2(wob,sin(uT*1.3+sd*70.))*.02*p.y*(1.-limp);p*=iC.y*2.;
  float q=iC.w*PI2-iA.w+(h1-.5)*.9*step(.001,dead);vec2 F=vec2(sin(q),cos(q));
  float an=k*1.5,c=cos(an),s=sin(an),a=dot(p.xz,F),na=dot(n.xz,F);
  p.xz+=F*(a*c+p.y*s-a);p.y=p.y*c-a*s+.17*k;n.xz+=F*(na*c+n.y*s-na);n.y=n.y*c-na*s;
  p.xz+=aF.xy;rY(p,n,iA.w);hP=p+iA.xyz;hN=n;
  float pt=aL.w;vec3 skin=uSkin[int(h1*3.99)],top=uTop[int(h2*7.99)]*mix(vec3(1.),vec3(1.7,.7,.6),run*.7);
  hC=pt<.5?skin:pt<1.5?top:pt<2.5?uLeg[int(h3*3.99)]:pt<3.5?vec3(.03):pt<4.5?vec3(1.):pt<5.5?vec3(.45+h4*.9):h5<.5?top:skin;
  vEye=pt>2.5&&pt<3.5?1.-limp:0.;vRim=smoothstep(.3,1.,normalize(n).y)*(1.-limp*.85);
}`,Kp={value:Xt?0:1};function Mx(i,t,e,n,s){let r=new Fs({vertexColors:!0}),a=h=>h.map(u=>new Ft(u)),o=(h,u)=>Array.from({length:u},(f,d)=>h[d%h.length]),l={...t,uRim:Kp,uSkin:{value:o(a($p.skin),4)},uTop:{value:o(a($p.tops),8)},uLeg:{value:o(a($p.legs),4)},uEye:{value:new Ft(e.eyes).multiply(n)}};s&&(r.defines={GROUPED:1});let c=(h,u,f)=>{if(!h.includes(u))throw new Error("walker shader: missing "+u);return h.replace(u,f)};return r.onBeforeCompile=(h,u)=>{i.onBeforeCompile(h,u),Object.assign(h.uniforms,l);let f=c(h.vertexShader,"#include <common>",`#include <common>
`+bx);f=c(f,"#include <color_vertex>",`#include <color_vertex>
horde();vColor.rgb*=hC;`),f=c(f,"#include <beginnormal_vertex>","vec3 objectNormal=hN;"),h.vertexShader=c(f,"#include <project_vertex>",`transformed=hP;vWP=hP;vWN=hN;
#include <project_vertex>`);let d=c(h.fragmentShader,"#include <common>",`#include <common>
varying float vEye,vRim;uniform vec3 uEye;uniform float uRim;`);h.fragmentShader=c(d,"#include <opaque_fragment>",Xt?"#include <opaque_fragment>":`outgoingLight+=vec3(.06,.088,.118)*vRim*uRim;if(vEye>.02)outgoingLight=uEye*vEye;
#include <opaque_fragment>`)},r.customProgramCacheKey=()=>"walker"+i.customProgramCacheKey(),r}function wx(i){let t=new Zn,e=cf[i],n=[[-1,-1],[1,-1],[1,1],[-1,1]];return t.setAttribute("position",new re(e.flatMap(s=>n.flatMap(([r,a])=>[r,0,a])),3)),t.setAttribute("aF",new re(e.flatMap(s=>[...s,...s,...s,...s]),3)),t.setIndex(e.flatMap((s,r)=>[0,2,1,0,3,2].map(a=>a+r*4))),t}var Sx=(i=!1)=>Xt?E3(i):new we({transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 aF;attribute vec4 iA,iC;varying vec2 q;varying float a;void main(){q=position.xz;float t=iC.z*8.;a=t>0.?max(1.-t*5.,smoothstep(.5,1.,t)*.8):1.;
    float s=sin(iA.w),c=cos(iA.w);vec2 o=aF.xy+position.xz*vec2(1.05,.85);if(t>.5)o+=vec2(sin(iC.w*6.2832-iA.w),cos(iC.w*6.2832-iA.w))*.9;vec2 w=vec2(o.x*c+o.y*s,o.y*c-o.x*s);gl_Position=projectionMatrix*viewMatrix*vec4(iA.x+w.x,iA.y+.045,iA.z+w.y,1.);}`,fragmentShader:"varying vec2 q;varying float a;void main(){float k=1.-dot(q,q);if(k<0.)discard;gl_FragColor=vec4(0.,0.,0.,k*.5*a);}"}),E3=i=>new we({transparent:!0,depthWrite:!1,uniforms:{fall:{value:new ee(...v1)}},vertexShader:`attribute vec3 aF;attribute vec4 iA,iC;uniform vec2 fall;varying vec2 q;varying float a;void main(){q=position.xz;float t=iC.z*8.;a=t>0.?max(1.-t*5.,smoothstep(.5,1.,t)*.8):1.;
    float s=sin(iA.w),c=cos(iA.w);vec2 o=aF.xy;${i?"float up=t>0.?max(1.-t*2.4,.12):1.;":"o+=position.xz*vec2(.62,.55);"}if(t>.5)o+=vec2(sin(iC.w*6.2832-iA.w),cos(iC.w*6.2832-iA.w))*.9;vec2 w=vec2(o.x*c+o.y*s,o.y*c-o.x*s);
    ${i?"vec2 d=normalize(fall);float L=length(fall)*1.75*up;w+=d*(L*.5)+d*position.x*(L*.5+.35)+vec2(-d.y,d.x)*position.z*.40;":""}gl_Position=projectionMatrix*viewMatrix*vec4(iA.x+w.x,iA.y+.045,iA.z+w.y,1.);}`,fragmentShader:`varying vec2 q;varying float a;void main(){float k=1.-dot(q,q);if(k<0.)discard;gl_FragColor=vec4(.018,.014,.016,${i?"smoothstep(0.,.5,k)*.55":"k*.42"}*a);}`});function Ex(i,t){let e=new Yn({side:tn}),n=s=>Array.from({length:s},()=>new Ft);return t&&(e.defines={GROUPED:1}),e.onBeforeCompile=s=>{Object.assign(s.uniforms,i,{uSkin:{value:n(4)},uTop:{value:n(8)},uLeg:{value:n(4)}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+bx).replace("#include <project_vertex>",`horde();transformed=hP;
#include <project_vertex>`)},e.customProgramCacheKey=()=>"walkershadow"+t,e}Ji();var Xe=160,Mi=Xe*Xe,es=4,mn=-320,Jp=6,Tx=Math.ceil(Xe/Jp),Sc=Math.PI*2,T3=Math.tan(19*Math.PI/180),Ax={high:{max:12e3,figures:1,lod:[46,125]},mid:{max:6e3,figures:1,lod:[28,80]},low:{max:3e3,figures:2,lod:[0,60]}},Ii=0,Rx=1,wc=2,na=3,Cx=4,Ks=(i,t,e)=>i<t?t:i>e?e:i,A3=i=>i-Sc*Math.floor(i/Sc+.5);function Px({scene:i,materials:t,palette:e,tier:n="high",walk:s=null,blocked:r=null,groundY:a=null,speed:o={walker:1.2,runner:3},cap:l=10,seed:c=1}){let h=Ax[n]??Ax.high,u=h.max,f=h.figures,d=c>>>0,x=()=>{d=d+1831565813|0;let lt=Math.imul(d^d>>>15,1|d);return lt=lt+Math.imul(lt^lt>>>7,61|lt)^lt,((lt^lt>>>14)>>>0)/4294967296},p=()=>new Float32Array(u),m=()=>new Uint8Array(u),v=p(),b=p(),E=p(),T=p(),I=p(),A=p(),y=p(),M=p(),z=p(),U=p(),g=p(),_=p(),R=p(),C=p(),G=p(),X=p(),D=p(),S=p(),w=p(),P=p(),k=p(),B=m(),H=m(),F=m(),$=[v,b,E,T,I,A,y,M,z,U,g,_,R,C,G,X,D,S,w,P,k,B,H,F],O=0,Y=0,q=0,Z=lt=>{if(O--,lt!==O)for(let qt of $)qt[lt]=qt[O]},rt=new Int32Array(Mi).fill(-1),J=new Int32Array(u),ot=new Int16Array(Mi),xt=new Int16Array(Mi),st=new Uint8Array(Mi),bt=new Uint8Array(Mi),mt=new Uint8Array(Mi),Et=new Uint8Array(Mi),pt=new Float32Array(Mi),zt=new Float32Array(Mi),kt=new Float32Array(Mi),Qt=new Float32Array(Mi).fill(-9),Pe=tt(),Se=tt();function tt(){return new Float32Array(Mi)}let Ae=null;if(r){Ae=new Uint8Array(640*640);for(let lt=0;lt<640;lt++)for(let qt=0;qt<640;qt++)Ae[lt*640+qt]=r(qt+mn+.5,lt+mn+.5)?1:0}let he=(lt,qt)=>{let ie=(lt-mn)*.25,be=(qt-mn)*.25;return ie<0||be<0||ie>=Xe||be>=Xe?1:mt[(be|0)*Xe+(ie|0)]||Ae!==null&&Ae[(qt-mn|0)*640+(lt-mn|0)]},le={uT:{value:0},uPx:{value:.001}},Ct=new zn,Pt=Sx(f>1),Mt=Mx(t.horde,le,e,t.eyes.color,f>1),Tt=(lt,qt,ie)=>{let be=new $n(lt,qt,ie);return be.setUsage(Bs),be},V=null,L=[0,1,2].map(lt=>{if(lt===0&&h.lod[0]<=0)return null;let qt=new Float32Array(u*4),ie=new Uint16Array(u*4),be=new Uint16Array(u*4),ge=[Tt(qt,4,!1),Tt(ie,4,!0),Tt(be,4,!0)],xe=_x(lt,f),N=wx(f);xe.setAttribute("iA",ge[0]),xe.setAttribute("iB",ge[1]),xe.setAttribute("iC",ge[2]),N.setAttribute("iA",ge[0]),N.setAttribute("iC",ge[2]);let j=new Ie(xe,Mt),W=new Ie(N,Pt);if(j.receiveShadow=!0,j.frustumCulled=W.frustumCulled=!1,W.layers.set(1),W.renderOrder=-1,Ct.add(j,W),Xt&&f===1){let nt=new Ie(xe,V??=Ex(le,!1));nt.frustumCulled=!1,nt.layers.set(4),j.add(nt)}return{A:qt,B:ie,D:be,attrs:ge,g:xe,s:N,body:j,blob:W,n:0,tris:xe.userData.tris}});i.add(Ct);let et=new Float32Array(24),vt=new Ns,ct=new oe,ut=new Q,St=new Q(1e9,0,0),ht=1;function dt(lt){lt.updateMatrixWorld(),ct.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),vt.setFromProjectionMatrix(ct),vt.planes.forEach((qt,ie)=>{et[ie*4]=qt.normal.x,et[ie*4+1]=qt.normal.y,et[ie*4+2]=qt.normal.z,et[ie*4+3]=qt.constant}),ut.setFromMatrixPosition(lt.matrixWorld),ht=Math.tan(lt.fov*Math.PI/360)/T3}let It=(lt,qt,ie,be)=>{for(let ge=0;ge<24;ge+=4)if(et[ge]*lt+et[ge+1]*qt+et[ge+2]*ie+et[ge+3]<-be)return!1;return!0},K=24,gt=new Float64Array(K),ft=900,Nt=900,Lt=0,Ot=lt=>{if(lt<=ft)return 1;let qt=ft/lt;return qt*Math.sqrt(qt)};function Zt(){let lt=(u*.96-Y)*f,qt=0;for(let ie=0;ie<K;ie++)qt+=gt[ie];if(Lt=qt,qt<=lt)Nt=900;else{let ie=2,be=1e3;for(let ge=0;ge<14;ge++){let xe=(ie+be)/2,N=0;for(let j=0;j<K;j++){let W=Dt(j);N+=gt[j]*(W<=xe?1:Math.pow(xe/W,1.5))}N>lt?be=xe:ie=xe}Nt=ie}gt.fill(0)}let de=lt=>Math.min(K-1,Math.sqrt(lt)*.8|0),Dt=lt=>((lt+.5)/.8)**2,Jt=!1;function pe(lt,qt,ie){if(O>=u)return!1;let be=mn+lt%Xe*es,ge=mn+(lt/Xe|0)*es,xe=0,N=0,j=-1;for(let it=0;it<6;it++){let wt=be+.25+x()*3.5,yt=ge+.25+x()*3.5;if(he(wt,yt))continue;let At=9;for(let Rt=rt[lt];Rt>=0;Rt=J[Rt]){let Ut=v[Rt]-wt,Yt=E[Rt]-yt,$t=Ut*Ut+Yt*Yt;$t<At&&(At=$t)}At>j&&(j=At,xe=wt,N=yt)}if(j<0)return!1;let W=O++;v[W]=xe,E[W]=N,T[W]=a?a(xe,N):0,b[W]=ie===na?T[W]-2:T[W],B[W]=ie,ie===Ii&&Jt&&It(xe,1,N,.5)&&jn.popped++,H[W]=qt?1:0,C[W]=x(),G[W]=.96+x()*.22,D[W]=0,U[W]=x(),X[W]=qt?.6+x()*.14:.32+x()*.18,I[W]=A[W]=w[W]=P[W]=y[W]=g[W]=_[W]=R[W]=S[W]=0,k[W]=.2,F[W]=3,Oa(xe,N),M[W]=z[W]=(qe||Sn?Math.atan2(qe,Sn):x()*Sc)+(x()-.5)*.7;let nt=(qt?o.runner:o.walker)*(1-pt[lt]);return w[W]=I[W]=qe*nt,P[W]=A[W]=Sn*nt,g[W]=nt,J[W]=rt[lt],rt[lt]=W,ot[lt]++,xt[lt]+=H[W],!0}let Bt={rise:50,sink:30,drift:.2,max:1.1},me=null,qe=0,Sn=0,tr=0;function Oa(lt,qt){let ie=(lt-mn)*.25-.5,be=(qt-mn)*.25-.5,ge=Math.floor(ie),xe=Math.floor(be),N=ie-ge,j=be-xe,W=0,nt=0;for(let wt=0;wt<4;wt++){let yt=ge+(wt&1),At=xe+(wt>>1);if(yt<0||At<0||yt>=Xe||At>=Xe)continue;let Rt=At*Xe+yt;if(mt[Rt])continue;let Ut=(wt&1?N:1-N)*(wt>>1?j:1-j);W+=me.flow[Rt*2]*Ut,nt+=me.flow[Rt*2+1]*Ut}let it=Math.sqrt(W*W+nt*nt);it<.02?qe=Sn=0:(qe=W/it,Sn=nt/it)}function il(lt,qt,ie,be){let ge=me.walkers,xe=me.runners,N=me.flow,j=me.shut,W=me.walk??s,nt=700;for(let it=lt;it<qt;it++)for(let wt=0;wt<Xe;wt++){let yt=it*Xe+wt,At=ge[yt]+xe[yt],Rt=N[yt*2],Ut=N[yt*2+1],Yt=Rt===0&&Ut===0;mt[yt]=j&&j[yt]||(W?!W[yt]:Yt&&At<.05)?1:0;let $t=mn+wt*es+2,Ht=mn+it*es+2,te=$t-ut.x,Ye=Ht-ut.z,Te=te*te+Ye*Ye+ut.y*ut.y,Ue=st[yt];if(!(Te<2025||Te<nt*nt&&It($t,1,Ht,Ue?22:14))){st[yt]=0,zt[yt]=0,pt[yt]=0,kt[yt]=0;continue}bt[yt]=It($t,1,Ht,4.5)?1:0;let Gt=0;if(Et[yt]=0,At>.05){let ne=Math.sqrt(Rt*Rt+Ut*Ut)||1,Ce=Math.round(Rt/ne),ke=Math.round(Ut/ne),jt=yt+Ce+ke*Xe;Yt||jt<0||jt>=Mi||mt[jt]||j&&j[jt]?(Gt=1,Et[yt]=Yt?0:1):Gt=Ks((ge[jt]+xe[jt]-l*.5)/(l*.35),0,1)*pt[jt]}pt[yt]=Gt;let nn=Math.sqrt(Te)*ht;if(gt[de(nn)]+=At,be===1)continue;let ve=mt[yt]?0:Ot(nn)/f,En=At*ve,Ze=xe[yt]*ve,sn=ot[yt]-En;if(zt[yt]=sn,!Ue){let ne=Math.floor(En+x())-ot[yt],Ce=At>0?xe[yt]/At:0;for(st[yt]=1;ne-- >0;)if(!pe(yt,x()<Ce,Ii)){O>=u&&(st[yt]=0);break}continue}if(sn>.5&&!bt[yt]){let ne=Math.floor(sn);for(let Ce=rt[yt];Ce>=0&&ne>0;Ce=J[Ce])B[Ce]===Ii&&(B[Ce]=9,ot[yt]--,ne--);kt[yt]=0;continue}let hn=0;for(let ne=-1;ne<=1;ne++)for(let Ce=-1;Ce<=1;Ce++){let ke=yt+ne+Ce*Xe;ke>=0&&ke<Mi&&(hn+=zt[ke])}let rn=kt[yt];if(sn*hn>0&&Math.abs(sn)>.45?rn+=Ks(hn,-12,12)*ie:rn-=rn*Math.min(1,ie*1.5),hn>0&&tr-Qt[yt]<1.5&&sn>.8&&(Lc(yt,Math.floor(sn),Pe[yt],Se[yt],2,.6),rn=0),rn<0){let ne=0;for(let ke=0;ke<4;ke++){let jt=yt+(ke===0?1:ke===1?-1:ke===2?Xe:-Xe);if(jt<0||jt>=Mi||mt[jt])continue;let Le=ke===0?-1:ke===1?1:0,kn=ke===2?-1:ke===3?1:0;(N[jt*2]*Le+N[jt*2+1]*kn>30||Math.abs(N[jt*2])<=1&&N[jt*2]*Le+N[jt*2+1]*kn>0)&&(ne+=ot[jt]+ge[jt]+xe[jt])}let Ce=bt[yt]?ne<.3?1.2:Bt.rise:.4;if(rn<-Ce&&sn<(Et[yt]?-2:-.5)&&O<u){let ke=bt[yt]&&nn<260?na:Ii;ke===na&&jn.rose++;let jt=bt[yt]?1:Math.ceil(-sn);for(let Le=0;Le<jt;Le++)pe(yt,xt[yt]<Ze-.3&&(En-Ze<ot[yt]-xt[yt]||x()<Ze/En),ke);rn*=.4}}else if(sn>.5&&rn>(bt[yt]?Bt.sink:3)){let ne=-1,Ce=-1,ke=xt[yt]>Ze+.5?1:0;for(let jt=rt[yt];jt>=0;jt=J[jt])if(B[jt]===Ii){let Le=x()+(H[jt]===ke?1:0)+(It(v[jt],1,E[jt],1)?0:4);Le>Ce&&(Ce=Le,ne=jt)}ne>=0&&(B[ne]=wc,jn.sank++,D[ne]=0,ot[yt]--,xt[yt]-=H[ne]),rn*=.4}kt[yt]=rn}}function sl(lt,qt,ie,be,ge){let xe=v[lt]-qt,N=E[lt]-ie,j=Math.sqrt(xe*xe+N*N)+.01;if(B[lt]=Rx,D[lt]=-ge,Y++,be>.05){let W=be*(3+x()*3.5);S[lt]=Math.atan2(xe,N),w[lt]=xe/j*W,P[lt]=N/j*W,y[lt]=be*(2.2+x()*4.5)}else S[lt]=M[lt]+(x()<.7?Math.PI:0)+(x()-.5)*1.6,w[lt]=I[lt]*.35,P[lt]=A[lt]*.35,y[lt]=0;for(let W=0;W<6&&(he(v[lt]+Math.sin(S[lt])*1.9,E[lt]+Math.cos(S[lt])*1.9)||he(v[lt]+Math.sin(S[lt]),E[lt]+Math.cos(S[lt])));W++)S[lt]+=W?1.05:Math.PI}function Lc(lt,qt,ie,be,ge,xe){for(let N=rt[lt];N>=0&&qt>0;N=J[N])B[N]===Ii&&(sl(N,ie,be,xe*Ks(1-Math.hypot(v[N]-ie,E[N]-be)/(ge+1),0,1),x()*.15),ot[lt]--,xt[lt]-=H[N],qt--)}let Ps=0,er=[];function Dc(lt){let{x:qt,z:ie}=lt,be=lt.r??1.5,ge=be+1.5,xe=Math.max(0,(qt-ge-mn)/es|0),N=Math.min(Xe-1,(qt+ge-mn)/es|0),j=Math.max(0,(ie-ge-mn)/es|0),W=Math.min(Xe-1,(ie+ge-mn)/es|0);er.length=0;let nt=0,it=Ot(Math.hypot(qt-ut.x,ut.y,ie-ut.z)*ht)/f;for(let Ut=j;Ut<=W;Ut++)for(let Yt=xe;Yt<=N;Yt++){let $t=Ut*Xe+Yt;if(!st[$t])continue;nt=1,Qt[$t]=tr,Pe[$t]=qt,Se[$t]=ie;let Ht=ot[$t]-(me.walkers[$t]+me.runners[$t])*it;for(let te=rt[$t];te>=0;te=J[te])if(B[te]===Ii||B[te]===na){let Ye=Math.hypot(v[te]-qt,E[te]-ie);Ye<ge&&er.push([Ye+x()*be*.45-Ks(Ht--,-2,4)*1.2,te,$t,Ye])}}if(!nt)return;let wt=Math.hypot(qt-ut.x,ut.y,ie-ut.z)*ht,yt=lt.n*Ot(wt)/f+Ps,At=Math.floor(yt);if(Ps=Math.min(3,yt-At),At<1)return;er.sort((Ut,Yt)=>Ut[0]-Yt[0]);let Rt=be>=2.5?1:0;for(let Ut=0;Ut<At&&Ut<er.length;Ut++){let[,Yt,$t,Ht]=er[Ut];sl(Yt,qt,ie,Rt*Ks(1.15-Ht/(be+1),.12,1),Ht*.012+(Rt?0:x()*.12)),ot[$t]--,xt[$t]-=H[Yt]}}function kc(lt,qt){let ie=v[lt],be=E[lt],ge=(ie-mn)*.25|0,xe=(be-mn)*.25|0,N=xe*Xe+ge;Oa(ie,be);let j=H[lt],W=C[lt],nt=(j?o.runner:o.walker)*(.84+.32*W)*(me.zoneDark&&me.zoneDark[N]?1.25:1)*(me.pace?me.pace[N]:1),it=pt[N],wt=(qe!==0||Sn!==0)&&(he(ie+qe*.75,be+Sn*.75)||he(ie+qe*1.5,be+Sn*1.5)),yt=nt*(Et[N]?.45:Math.max(.12,1-it)),At=tr*(.35+W*.5)+W*97,Rt=qe*yt,Ut=Sn*yt,Yt=Math.sin(At)*.16*yt;Rt+=-Sn*Yt,Ut+=qe*Yt,wt?(Rt=qe*.4,Ut=Sn*.4):it>.5&&(Rt+=Math.sin(At*1.7)*.07,Ut+=Math.cos(At*1.3)*.07);let $t=mi=>mi>.6?mi-.6:mi<-.6?mi+.6:0,Ht=$t(zt[N]),te=ge>0&&!mt[N-1]?$t(zt[N-1]):Ht,Ye=ge<Xe-1&&!mt[N+1]?$t(zt[N+1]):Ht,Te=xe>0&&!mt[N-Xe]?$t(zt[N-Xe]):Ht,Ue=xe<Xe-1&&!mt[N+Xe]?$t(zt[N+Xe]):Ht,cn=Bt.drift*f*(j?1.6:1);Rt+=Ks((te-Ye)*cn,-Bt.max,Bt.max)*nt/1.2,Ut+=Ks((Te-Ue)*cn,-Bt.max,Bt.max)*nt/1.2;let Gt=Ks(3.9/Math.sqrt(ot[N]+.5),.95,1.35*Math.sqrt(f)),nn=0,ve=0,En=ie-mn-ge*es,Ze=be-mn-xe*es,sn=En<Gt&&ge>0?-1:0,hn=En>es-Gt&&ge<Xe-1?1:0,rn=Ze<Gt&&xe>0?-1:0,ne=Ze>es-Gt&&xe<Xe-1?1:0;for(let mi=rn;mi<=ne;mi++)for(let Lr=sn;Lr<=hn;Lr++)for(let Si=rt[N+Lr+mi*Xe];Si>=0;Si=J[Si]){if(Si===lt||B[Si]!==Ii)continue;let Ba=ie-v[Si],Ha=be-E[Si],E0=Ba*Ba+Ha*Ha;if(E0>Gt*Gt)continue;let T0=Math.sqrt(E0)+.02,A0=1-T0/Gt,R0=A0*A0*13/T0;nn+=Ba*R0,ve+=Ha*R0}let Ce=Math.sqrt(nn*nn+ve*ve),ke=j?1.8:1.1;Ce>ke&&(nn*=ke/Ce,ve*=ke/Ce),Ce>.12&&(Rt+=nn,Ut+=ve);let jt=Math.sqrt(Rt*Rt+Ut*Ut),Le=nt*1.6;jt>Le&&(Rt*=Le/jt,Ut*=Le/jt),jt<.1&&(Rt=Ut=0);let kn=Math.min(1,qt*6);w[lt]+=(Rt-w[lt])*kn,P[lt]+=(Ut-P[lt])*kn,R[lt]=wt?1:it>.5?W*7%1<.3?.7:.12:0;let oa=w[lt]*w[lt]+P[lt]*P[lt];!wt&&oa>(it<.6?.12:.4)?z[lt]=Math.atan2(w[lt],P[lt]):(qe||Sn)&&(z[lt]=Math.atan2(qe,Sn)+Math.sin(At*.8)*.45+(W-.5)*.5),a&&(T[lt]=a(ie,be))}let jn={alive:0,corpses:0,particles:0,drawn:[0,0,0],tris:0,inView:0,near:0,ms:0,rose:0,sank:0,popped:0};function zc(lt,qt){let ie=performance.now();if(me=qt,lt=Math.min(lt,.1),tr=qt.time??tr+lt,q++,dt(qt.camera),le.uT.value=tr%3600,le.uPx.value=2*Math.tan(qt.camera.fov*Math.PI/360)/(qt.height??1080),qt.events)for(let W of qt.events)W.type==="kills"&&W.n>0&&Dc(W);if(Jt=ut.distanceTo(St)<=25,Jt){let W=q%Jp;W===0&&(Zt(),ft+=Ks(Nt-ft,-Math.max(2,ft*.06),Math.max(2,ft*.06))),il(W*Tx,Math.min(Xe,(W+1)*Tx),lt*Jp,0)}else{for(let W=0;W<6;W++)gt.fill(0),il(0,Xe,0,1);Zt(),ft=Nt,st.fill(0);for(let W=0;W<O;W++)B[W]===Ii&&!It(v[W],1,E[W],12)&&(B[W]=9);Nc(),il(0,Xe,0,0),gt.fill(0)}St.copy(ut),rt.fill(-1),ot.fill(0),xt.fill(0);for(let W of L)W&&(W.n=0);let[be,ge]=h.lod,xe=ht*ht,N=Y>u*.12?.5:1,j=0;for(let W=0;W<O;W++){let nt=B[W];if(nt===9){Z(W--);continue}let it=v[W],wt=E[W];if(nt===Ii||nt===na||nt===wc){{let mi=F[W]===2?Cx*2:Cx;(W+q)%mi===0&&nt!==wc&&kc(W,lt*mi)}let ve=Math.min(1,lt*9);I[W]+=(w[W]-I[W])*ve,A[W]+=(P[W]-A[W])*ve;let En=I[W]*lt,Ze=A[W]*lt,sn=.34,hn=it+En,rn=wt+Ze;if(he(it,wt)){let mi=!1;for(let Lr=1;Lr<6&&!mi;Lr++)for(let Si=0;Si<4;Si++){let Ba=Si===0?1:Si===1?-1:0,Ha=Si===2?1:Si===3?-1:0;if(!he(it+Ba*Lr,wt+Ha*Lr)){hn=it+Ba*lt*3,rn=wt+Ha*lt*3,mi=!0;break}}!mi&&nt===Ii&&(nt=B[W]=wc,D[W]=0)}else he(hn+(En>0?sn:-sn),wt)&&(hn=it),he(hn,rn+(Ze>0?sn:-sn))&&(rn=wt);let ne=M[W],Ce=A3(z[W]-ne),ke=(H[W]?6:2.6)*lt;M[W]=ne+Ks(Ce*Math.min(1,lt*5),-ke,ke);let jt=((hn-it)*Math.sin(M[W])+(rn-wt)*Math.cos(M[W]))/(lt||1);g[W]+=(Math.abs(jt)-g[W])*Math.min(1,lt*7),_[W]+=(R[W]-_[W])*Math.min(1,lt*3),it=v[W]=hn,wt=E[W]=rn;let Le=b[W],kn=T[W];if(nt===wc){if(D[W]+=lt,Le-=lt*1.5,D[W]>1.6){Z(W--);continue}}else nt===na?(Le+=lt*1.8,Le>=kn&&(Le=kn,B[W]=Ii)):Le+=(kn-Le)*Math.min(1,lt*12);b[W]=Le;let oa=.1+(X[W]-.1)*Math.min(1,g[W]/((H[W]?o.runner:o.walker)*.8));U[W]+=jt*lt/(vx(oa,H[W])*G[W]),U[W]-=Math.floor(U[W]),k[W]=oa}else{let ve=D[W]+=lt;if(ve>0){let En=it+w[W]*lt,Ze=wt+P[W]*lt;if(he(En,Ze)&&(En=it,Ze=wt,w[W]=P[W]=0),it=v[W]=En,wt=E[W]=Ze,y[W]!==0||b[W]>T[W]+.01)y[W]-=13*lt,b[W]+=y[W]*lt,b[W]<=T[W]&&(b[W]=T[W],y[W]=0);else{let hn=Math.exp(-lt*7);w[W]*=hn,P[W]*=hn}let sn=(3.4+C[W]*2.8)*N;if(ve>sn&&(b[W]=T[W]-(ve-sn)*.32,ve>sn+1.5)){Z(W--),Y--;continue}}}let yt=(it-mn)*.25|0,At=(wt-mn)*.25|0,Rt=At*Xe+yt;if(nt===Ii||nt===na){if(!st[Rt]){Z(W--);continue}ot[Rt]++,xt[Rt]+=H[W],J[W]=rt[Rt],rt[Rt]=W}if(!It(it,b[W]+1,wt,1.5+(f>1?1:0)))continue;let Ut=it-ut.x,Yt=b[W]-ut.y,$t=wt-ut.z,Ht=Math.sqrt((Ut*Ut+Yt*Yt+$t*$t)*xe),te=F[W];te===3?te=Ht<be?0:Ht<ge?1:2:te===0?Ht>be*1.05&&(te=1):te===1?Ht<be*.95?te=0:Ht>ge*1.05&&(te=2):Ht<ge*.95&&(te=1),F[W]=te;let Ye=L[te],Te=Ye.n++*4,Ue=Ye.A,cn=Ye.B,Gt=Ye.D,nn=nt===Rx;Ue[Te]=it,Ue[Te+1]=b[W],Ue[Te+2]=wt,Ue[Te+3]=M[W],cn[Te]=U[W]*65535,cn[Te+1]=k[W]*65535,cn[Te+2]=_[W]*65535,cn[Te+3]=H[W]*65535,Gt[Te]=C[W]*65535,Gt[Te+1]=G[W]*32767,Gt[Te+2]=nn&&D[W]>0?Math.min(65535,D[W]*8191):0,Gt[Te+3]=nn?(S[W]/Sc-Math.floor(S[W]/Sc))*65535:0}L.forEach((W,nt)=>{if(W&&(W.body.visible=W.blob.visible=W.n>0,W.g.instanceCount=W.s.instanceCount=W.n,jn.drawn[nt]=W.n,j+=W.n*W.tris,W.n))for(let it of W.attrs)it.clearUpdateRanges(),it.addUpdateRange(0,W.n*4),it.needsUpdate=!0}),jn.particles=O,jn.corpses=Y,jn.alive=O-Y,jn.tris=j,jn.inView=Lt,jn.near=ft,jn.ms=performance.now()-ie}function Nc(){rt.fill(-1),ot.fill(0),xt.fill(0);for(let lt=0;lt<O;lt++){if(B[lt]===9){Z(lt--);continue}if(B[lt]!==Ii&&B[lt]!==na)continue;let qt=((E[lt]-mn)*.25|0)*Xe+((v[lt]-mn)*.25|0);ot[qt]++,xt[qt]+=H[lt],J[lt]=rt[qt],rt[qt]=lt}}function aa(){i.remove(Ct);for(let lt of L)lt&&(lt.g.dispose(),lt.s.dispose());Mt.dispose(),Pt.dispose(),V?.dispose()}return{update:zc,dispose:aa,group:Ct,stats:jn,debug:{TUNE:Bt,get n(){return O},px:v,pz:E,py:b,st:B,run:H,ph:U,sd:C,have:ot,err:zt,jam:pt,solid:mt,act:st},figures:f,max:u,tris:L.map(lt=>lt?.tris??0)}}on();Ji();function Ix(i){let e=new Uint8Array(25600),n=new Rn(e,160,160,gs);n.minFilter=n.magFilter=je,n.needsUpdate=!0;let s=new ma(640,640).rotateX(-Math.PI/2),r={t:{value:n},k:{value:0},uT:{value:0}},a=new Ie(s,new we({transparent:!0,depthWrite:!1,blending:Nn,uniforms:r,vertexShader:"varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform sampler2D t;uniform float k,uT;float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
      void main(){float d=texture2D(t,p/640.+.5).r;if(d<.01)discard;vec2 g=p/1.9,c=floor(g),o=vec2(h(c),h(c+7.3))*.5+.25;float r=h(c+3.1),on=step(r,d*1.5)*(.65+.35*sin(uT*(2.+3.*r)+r*50.));
      float s=distance(g-c,o),w=fwidth(g.x)*.95;gl_FragColor=vec4((vec3(1.35,1.2,.62)*on*(1.-smoothstep(w*.6,w*1.2,s))+vec3(.36,.024,.012)*smoothstep(0.,.8,d))*k,1.);}`}));return Xt&&(a.material.blending=ms,a.material.fragmentShader=`varying vec2 p;uniform sampler2D t;uniform float k,uT;float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
      void main(){float d=texture2D(t,p/640.+.5).r;if(d<.01)discard;vec2 g=p/1.7,c=floor(g),o=vec2(h(c),h(c+7.3))*.5+.25;float r=h(c+3.1),on=step(r,d*1.7);
      float s=distance(g-c,o),w=max(fwidth(g.x)*.95,.2),dot1=on*(1.-smoothstep(w*.7,w*1.4,s)),a=smoothstep(0.,.45,d)*.80;gl_FragColor=vec4(mix(vec3(.215,.022,.012),vec3(.035,.012,.010),dot1),max(a,dot1)*k);}`),a.position.y=.4,a.updateMatrix(),s.translate(0,.4,0),a.layers.set(1),a.renderOrder=2,a.visible=!1,a.frustumCulled=!1,i.add(a),{update(o,l,c){if(a.visible=l>.02,!!a.visible){r.k.value=l,r.uT.value=c%1e3;for(let h=0;h<e.length;h++)e[h]=Math.min(255,(o.walkers[h]+o.runners[h])/ye.cap*255);n.needsUpdate=!0}}}}Ji();var hf={title:"\u672B\u8857",sub:"\u706F\u4EAE\u7740\u7684\u5730\u65B9\u662F\u6211\u4EEC\u7684",enter:"\u8FDB\u5165\u96E8\u591C",name:"\u4F60\u7684\u540D\u5B57",you:"\u4F60",again:"\u518D\u6765\u4E00\u5C40",keys:"\u53F3\u952E\u70B9\u5730\u79FB\u52A8\uFF0C\u6216 WASD \xB7 Shift \u52A0\u901F \xB7 \u9F20\u6807\u7784\u51C6\uFF0C\u81EA\u52A8\u5F00\u706B \xB7 \u7A7A\u683C\u6280\u80FD \xB7 \u5DE6\u952E\u62D6\u52A8\u753B\u9762\uFF0CF \u56DE\u5230\u5355\u4F4D",back:"\u56DE\u5230\u5355\u4F4D",self:(i,t)=>`${i} \xB7 ${t} \u7C73`,touch:"\u5DE6\u624B\u79FB\u52A8 \xB7 \u53F3\u624B\u7784\u51C6 \xB7 \u81EA\u52A8\u5F00\u706B",loading:"\u6B63\u5728\u70B9\u706F",kind:{anvil:"\u94C1\u7827",rain:"\u96E8\u5E55",wick:"\u706F\u82AF",owl:"\u591C\u9E2E"},role:{anvil:"\u70AE\u8F66\u3002\u5835\u4F4F\u8DEF\u53E3",rain:"\u706B\u7BAD\u8F66\u3002\u8FDC\u5904\u524A\u51CF\u5C38\u6F6E",wick:"\u6B65\u5175\u73ED\u3002\u4FEE\u8DEF\u969C\uFF0C\u70B9\u706F",owl:"\u65CB\u7FFC\u673A\u3002\u54EA\u91CC\u5371\u6025\u53BB\u54EA\u91CC"},ability:{anvil:"\u9730\u5F39",rain:"\u9F50\u5C04",wick:"\u7167\u660E\u5F39",owl:"\u7A81\u51FB"},muster:"\u96C6\u7ED3",wave:i=>`\u7B2C ${i} \u6CE2`,of:i=>`\u5171 ${i} \u6CE2`,lull:"\u5598\u53E3\u6C14",next:i=>`\u7B2C ${i} \u6CE2\u5C06\u81F3`,boss:"\u566C\u706F\u8005",bossSub:"\u5B83\u8981\u53BB\u706F\u5854",tower:"\u706F\u5854",left:"\u8FD8\u5269",alive:"\u5728\u573A",kills:"\u4F60\u7684\u51FB\u6740",team:"\u5168\u961F",lit:"\u4EAE\u7740",gate:i=>`${i} \u53F7\u5173\u53E3`,toGate:(i,t)=>`${i} \u53F7 \xB7 ${t} \u7C73`,mine:(i,t)=>`\u4F60\u7684\u5173\u53E3 \xB7 ${t} \u7C73`,ready:"\u5C31\u7EEA",load:"\u51B7\u5374",heat:"\u8FC7\u70ED",sec:"\u79D2",space:"\u7A7A\u683C",ping:["\u6C42\u63F4","\u64A4","\u5B89\u5168","\u8C22\u8C22"],pick:"\u9009\u4E00\u9879\u5F3A\u5316",swap:"\u6362\u5355\u4F4D",down:"\u5012\u4E0B\u4E86",downBy:i=>`${i} \u79D2\u540E\u5728\u706F\u5854\u91CD\u6765`,relay:"\u6B63\u5728\u70B9\u706F",fix:"\u6B63\u5728\u4FEE\u8DEF\u969C",stay:"\u9760\u8FD1\u914D\u7535\u7BB1\uFF0C\u91CD\u65B0\u70B9\u4EAE",full:"\u5C38\u6F6E\u8FD8\u592A\u591A",won:"\u5929\u4EAE\u4E86",wonSub:"\u706F\u5854\u8FD8\u4EAE\u7740",lost:"\u706F\u706D\u4E86",lostSub:"\u706F\u5854\u5012\u4E0B",litEnd:"\u5B88\u4F4F\u7684\u8857\u574A",teamEnd:"\u5168\u961F\u51FB\u6740",youEnd:"\u4F60\u7684\u51FB\u6740",reconnect:"\u6B63\u5728\u91CD\u8FDE",offline:"\u5DF2\u65AD\u7EBF",call:{gateLow:i=>`${i} \u53F7\u5173\u53E3\u8DEF\u969C\u5FEB\u7834\u4E86`,gateBroken:i=>`${i} \u53F7\u5173\u53E3\u5931\u5B88`,hot:i=>`${i} \u53F7\u5173\u53E3\u906D\u4E3B\u653B`,zoneLost:(i,t)=>`${t}\u706D\u4E86`,zoneLit:(i,t)=>`${t}\u91CD\u65B0\u4EAE\u4E86`,towerHalf:()=>"\u706F\u5854\u53EA\u5269\u4E00\u534A",towerLow:()=>"\u706F\u5854\u5FEB\u6491\u4E0D\u4F4F\u4E86",boss:i=>`\u566C\u706F\u8005\u4ECE ${i} \u53F7\u5173\u53E3\u6765\u4E86`,bossPlaza:()=>"\u566C\u706F\u8005\u8FDB\u4E86\u706F\u5854\u5E7F\u573A",gateRepaired:i=>`${i} \u53F7\u5173\u53E3\u91CD\u65B0\u5C01\u4E0A`,brute:i=>`\u5DE8\u6C49\u51FA\u73B0\u5728 ${i} \u53F7\u5173\u53E3`,spitter:i=>`\u55B7\u5410\u8005\u51FA\u73B0\u5728 ${i} \u53F7\u5173\u53E3`,waveEnd:()=>"\u8FD9\u4E00\u6CE2\u5B88\u4F4F\u4E86",ping:(i,t,e)=>`${e}\uFF1A${["\u6C42\u63F4","\u64A4","\u5B89\u5168","\u8C22\u8C22"][t]}`},dir:["\u5317","\u4E1C\u5317","\u4E1C","\u4E1C\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"],outer:i=>`${i}\u5916\u8857`,middle:i=>`${i}\u5185\u8857`,core:"\u706F\u5854\u5E7F\u573A",park:"\u516C\u56ED",hospital:"\u533B\u9662",join:"",stat:{hp:"\u8010\u4E45",period:"\u5C04\u901F",cd:"\u6280\u80FD\u51B7\u5374",side:"\u673A\u67AA",r:"\u7206\u70B8\u8303\u56F4",n:"\u6740\u4F24",an:"\u6280\u80FD\u6740\u4F24",ar:"\u6280\u80FD\u8303\u56F4",repair:"\u4FEE\u7406",relay:"\u70B9\u706F",foe:"\u5BF9\u7CBE\u82F1",time:"\u6301\u7EED",heat:"\u53D1\u70ED"},up:{plate:"\u52A0\u539A\u88C5\u7532",loader:"\u81EA\u52A8\u88C5\u586B",canister:"\u5FEB\u88C5\u9730\u5F39",autogun:"\u53CC\u8054\u673A\u67AA",cluster:"\u5B50\u6BCD\u5F39",feed:"\u5FEB\u901F\u4F9B\u5F39",twin:"\u53CC\u500D\u9F50\u5C04",scout:"\u6821\u5C04\u5175",sapper:"\u5DE5\u5175\u94F2",marksman:"\u7CBE\u786E\u5C04\u624B",bright:"\u5F3A\u5149\u5F39",grenade:"\u67AA\u69B4\u5F39",coolant:"\u6DB2\u51B7\u67AA\u7BA1",calibre:"\u5927\u53E3\u5F84",racks:"\u52A0\u6302\u706B\u7BAD",armor:"\u9632\u5F39\u8179\u677F"}},uf={title:"LAST STREET",sub:"Where the lamps are lit, it is ours",enter:"Enter the night",name:"Your name",you:"You",again:"Play again",keys:"Right-click or WASD to move \xB7 Shift sprint \xB7 mouse aims, fires on its own \xB7 Space ability \xB7 left-drag pans, F back to unit",back:"back to unit",self:(i,t)=>`${i} \xB7 ${t} m`,touch:"Left thumb moves \xB7 right thumb aims \xB7 fires on its own",loading:"Lighting the lamps",kind:{anvil:"Anvil",rain:"Rain",wick:"Wick",owl:"Owl"},role:{anvil:"Gun carrier. Plugs the street",rain:"Rocket truck. Thins them far out",wick:"Rifle squad. Repairs and relights",owl:"Rotorcraft. Goes where it burns"},ability:{anvil:"Canister",rain:"Salvo",wick:"Flare",owl:"Strike"},muster:"Muster",wave:i=>`Wave ${i}`,of:i=>`of ${i}`,lull:"Breathe",next:i=>`wave ${i} next`,boss:"The Lamp Eater",bossSub:"it wants the lighthouse",tower:"Lighthouse",left:"Left",alive:"On the street",kills:"your kills",team:"team",lit:"Lit",gate:i=>`Gate ${i}`,toGate:(i,t)=>`Gate ${i} \xB7 ${t} m`,mine:(i,t)=>`Your gate \xB7 ${t} m`,ready:"Ready",load:"Reload",heat:"Overheat",sec:"s",space:"Space",ping:["Help","Fall back","Clear","Thanks"],pick:"Choose one",swap:"Change unit",down:"Unit lost",downBy:i=>`Back at the lighthouse in ${i}`,relay:"Relighting",fix:"Repairing",stay:"Stand by the relay box to relight",full:"Too many of them here",won:"Daybreak",wonSub:"The lighthouse still burns",lost:"Lights out",lostSub:"The lighthouse has fallen",litEnd:"blocks held",teamEnd:"team kills",youEnd:"your kills",reconnect:"Reconnecting",offline:"Connection lost",call:{gateLow:i=>`Gate ${i} is about to give`,gateBroken:i=>`Gate ${i} has fallen`,hot:i=>`Main assault at gate ${i}`,zoneLost:(i,t)=>`${t} went dark`,zoneLit:(i,t)=>`${t} is lit again`,towerHalf:()=>"Lighthouse at half",towerLow:()=>"Lighthouse is failing",boss:i=>`The Lamp Eater comes through gate ${i}`,bossPlaza:()=>"The Lamp Eater is in the plaza",gateRepaired:i=>`Gate ${i} sealed again`,brute:i=>`Brute at gate ${i}`,spitter:i=>`Spitter at gate ${i}`,waveEnd:()=>"Wave held",ping:(i,t,e)=>`${e}: ${["Help","Fall back","Clear","Thanks"][t]}`},dir:["North","North-east","East","South-east","South","South-west","West","North-west"],outer:i=>`${i} edge`,middle:i=>`${i} inner`,core:"Lighthouse plaza",park:"The park",hospital:"The hospital",stat:{hp:"armour",period:"rate of fire",cd:"ability cooldown",side:"hull gun",r:"blast radius",n:"damage",an:"ability damage",ar:"ability radius",repair:"repair",relay:"relight",foe:"vs elites",time:"duration",heat:"heat"},up:{plate:"Thicker plate",loader:"Autoloader",canister:"Quick canister",autogun:"Twin hull gun",cluster:"Cluster heads",feed:"Fast feed",twin:"Double salvo",scout:"Spotter",sapper:"Sapper kit",marksman:"Marksman",bright:"Brighter flare",grenade:"Rifle grenades",coolant:"Coolant",calibre:"Heavier calibre",racks:"Extra racks",armor:"Belly armour"}},Lx=new URLSearchParams(location.search).get("lang"),ff=Lx?Lx.startsWith("zh"):(navigator.language||"zh").toLowerCase().startsWith("zh");Object.assign(hf,{time:{night:"\u591C\u6218",day:"\u767D\u663C"}});Object.assign(uf,{time:{night:"Night",day:"Day"}});Xt&&(Object.assign(hf,{sub:"\u770B\u5F97\u6E05\u7684\u5730\u65B9\u662F\u6211\u4EEC\u7684",enter:"\u8FDB\u5165\u767D\u663C",loading:"\u6B63\u5728\u8D77\u98CE",won:"\u98CE\u6C99\u6563\u4E86",stay:"\u9760\u8FD1\u914D\u7535\u7BB1\uFF0C\u9A71\u6563\u98CE\u6C99",relay:"\u6B63\u5728\u9A71\u6563\u98CE\u6C99",lit:"\u5B88\u4F4F"}),Object.assign(hf.call,{zoneLost:(i,t)=>`${t}\u88AB\u98CE\u6C99\u541E\u6CA1`,zoneLit:(i,t)=>`${t}\u98CE\u6C99\u9000\u4E86`}),Object.assign(uf,{sub:"Where the air is clear, it is ours",enter:"Enter the day",loading:"The wind is rising",won:"The dust has cleared",stay:"Stand by the relay box to clear the dust",relay:"Clearing the dust",lit:"Held"}),Object.assign(uf.call,{zoneLost:(i,t)=>`${t} is lost in the dust`,zoneLit:(i,t)=>`${t} is clear again`}));var Wt=ff?hf:uf,Dx=i=>{let t=_t.zones[i],[e,n,s,r]=t.rect;if(t.ring===2)return Wt.core;if(t.block[0]===_t.PARK[0]&&t.block[1]===_t.PARK[1])return Wt.park;if(t.block[0]===_t.HOSPITAL[0]&&t.block[1]===_t.HOSPITAL[1])return Wt.hospital;let a=Math.atan2((e+s)/2-_t.TOWER.x,_t.TOWER.z-(n+r)/2);return Wt[t.ring?"middle":"outer"](Wt.dir[(Math.round(a/(Math.PI/4))+8)%8])},kx=(i,t,e)=>Object.entries(Jr[i][t][e]).filter(([n])=>n!=="id").map(([n,s])=>{let r=n==="period"?1/s:s,a=Math.round((r-1)*100);return`${Wt.stat[n]??n} ${a>0?"+":"\u2212"}${Math.abs(a)}%`}).join(ff?"\uFF0C":", ");var _e=i=>document.getElementById(i),jp=i=>Math.round(i).toLocaleString("en-US"),R3=i=>(i=Math.max(0,Math.ceil(i)),`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`),Tr=(i,t,e)=>Math.min(e,Math.max(t,i)),zx=new WeakMap,fe=(i,t,e)=>{let n=zx.get(i);n||zx.set(i,n={}),n[t]!==e&&(n[t]=e,t==="text"?i.textContent=e:t==="html"?i.innerHTML=e:t==="class"?i.className=e:t==="hide"?i.style.display=e?"none":"":t[0]==="-"?i.style.setProperty(t,e):i.style[t]=e)},C3={anvil:'<path d="M24 34L13 15h22z" stroke-width="1.8" stroke-linejoin="round"/><path d="M24 34V15M24 34l-5.5-19M24 34l5.5-19"/>',rain:'<circle cx="24" cy="29" r="7.5" stroke-width="1.8"/><path d="M24 26v-13m-3 3l3-4 3 4M16 22v-9m-3 3l3-4 3 4M32 22v-9m-3 3l3-4 3 4"/>',wick:'<circle cx="24" cy="22" r="4" stroke-width="1.8"/><path d="M24 12v4M24 28v8M14 22h4M30 22h4M17 15l3 3M31 15l-3 3M17 29l3-3M31 29l-3-3"/>',owl:'<path d="M13 33l9-17M20 34l9-17M27 35l9-17" stroke-width="1.8"/><path d="M19 16h4v4M26 17h4v4M33 18h4v4"/>'},P3=(i,t=21)=>`<circle cx="24" cy="24" r="${t}" fill="#0008" stroke="#fff3" stroke-width="1.5"/><circle id="${i}" cx="24" cy="24" r="${t}" fill="none" stroke="#ffb25a" stroke-width="2.5" stroke-dasharray="0 132" transform="rotate(-90 24 24)" stroke-linecap="round"/>`;function Nx({stage:i,input:t,on:e,faces:n}){_e("hud").innerHTML=`
    <div id="map"><canvas id="mm"></canvas><div class="cap"><span>${Wt.lit} <b class="n" id="lit" style="color:var(--amber)"></b>/${_t.zones.length}</span><span class="n">M</span></div></div>
    <div id="night"><div class="wave"><span id="wv"></span><small id="wvs"></small></div><div class="bar" id="bar"><i id="pg"></i><b style="left:25%"></b><b style="left:50%"></b><b style="left:75%"></b></div>
      <div class="row"><span>${Wt.tower}<span class="tw"><i id="tw"></i></span></span><span id="lf">${Wt.left} <b class="n" id="tl"></b></span><span>${Wt.alive} <b class="n" id="al"></b></span></div></div>
    <div id="score"><div class="k n" id="ki"></div><div class="l">${Wt.kills} \xB7 ${Wt.team} <span class="n" id="tk"></span></div>
      <div class="ic"><svg id="snd" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path class="on" d="M17 9a4 4 0 010 6"/><path class="off" d="M17 9.5l5 5m0-5l-5 5"/></svg><svg id="fs" viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></div></div>
    <div id="feed"></div><div id="net"></div>
    <div class="edge" id="sos"><svg viewBox="0 0 24 24"><path d="M21 12l-10-8v5H3v6h8v5z"/></svg><span></span></div><div class="edge" id="home"><svg viewBox="0 0 24 24"><path d="M21 12l-10-8v5H3v6h8v5z"/></svg><span></span></div><div class="edge" id="self"><svg viewBox="0 0 24 24"><path d="M21 12l-10-8v5H3v6h8v5z"/></svg><span></span></div><div id="back"><kbd>F</kbd>${Wt.back}</div>
    <div id="tags"></div><div id="work"><span></span><i><b></b></i></div>
    <div id="unit"><div class="who"><b id="un"></b><span id="ug"></span></div><div class="bars"><div class="hp"><i id="hp"></i></div><div class="heat"><i id="ht"></i></div><div class="lbl"><span class="n" id="hv"></span><span id="hs"></span></div></div>
      <div class="ability" id="ab"><svg viewBox="0 0 48 48">${P3("cd")}<g id="ai" fill="none" stroke="#eef2f5" stroke-width="1"></g></svg><kbd id="ak"></kbd></div></div>
    <div id="pings">${Wt.ping.map((y,M)=>`<span><b>${M+1}</b>${y}</span>`).join("")}</div>
    <div id="offer"><div class="cap">${Wt.pick} <span class="n" id="ot"></span></div><div class="cards"></div></div>
    <div id="swap"><div class="cap">${Wt.swap}</div><div class="row">${Object.keys(ae).map((y,M)=>`<span data-k="${y}"><img alt="" src="${n[y]??""}"><b>${"ZXCV"[M]}</b>${Wt.kind[y]}</span>`).join("")}</div></div>
    <div id="fall"><b>${Wt.down}</b><span class="n"></span></div>
    <div class="stick" id="sl"></div><div class="stick" id="sr"></div>`;let s=_e("mm"),r=s.getContext("2d"),a=[],o=[],l=document.querySelector("#offer .cards"),c="",h=0,u=0,f=0;_e("snd").onclick=()=>{_e("snd").classList.toggle("mute",e.mute())},e.muted()&&_e("snd").classList.add("mute"),_e("fs").onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()},document.querySelectorAll("#swap [data-k]").forEach(y=>y.addEventListener("pointerdown",M=>{M.preventDefault(),t().tap.kind=y.dataset.k})),_e("map").addEventListener("pointerdown",()=>e.map());function d(y,M,z,U,g){let _=s.clientWidth,R=Math.min(2,devicePixelRatio||1),C=Math.round(_*R),G=Math.round(C*392/452);s.width!==C&&(s.width=C,s.height=G);let X=C/452;r.setTransform(X,0,0,X,226*X,226*X),r.clearRect(-226,-226,452,392),r.fillStyle="#060a10cc",r.beginPath(),r.roundRect(-216,-216,432,372,4),r.fill(),r.fillStyle="#1d3140",r.fillRect(-216,118,432,22),_t.zones.forEach((B,H)=>{let[F,$,O,Y]=B.rect,q=y.zones[H],Z=q.dark?0:Tr(U[H],0,1);r.beginPath(),r.roundRect(F,$,O-F,Y-$,3),q.dark?(r.fillStyle="#141c26",r.fill(),r.lineWidth=1.5,r.strokeStyle="#2a3644",r.stroke(),q.relayProgress>0&&(r.fillStyle="#ffb25a",r.globalAlpha=.6,r.fillRect(F,Y-(Y-$)*q.relayProgress,O-F,(Y-$)*q.relayProgress),r.globalAlpha=1)):(r.globalAlpha=(B.ring===2?.95:.7)*(.25+.75*Z)*(q.light<.6?.7+.3*Math.sin(f*14):1),r.fillStyle="#ffb25a",r.fill(),r.globalAlpha=1)});let{x:D,z:S}=_t.TOWER,w=y.tower.beam;if(r.strokeStyle="#fff",r.lineCap="round",y.tower.hp>0&&y.phase!=="dawn"){r.globalAlpha=.25,r.lineWidth=7,r.beginPath();for(let B of[1,-1])r.moveTo(D,S),r.lineTo(D+Math.sin(w)*175*B,Tr(S+Math.cos(w)*175*B,-200,140));r.stroke()}r.globalAlpha=.6,r.lineWidth=2,r.beginPath(),r.arc(D,S,20,0,7),r.stroke(),r.globalAlpha=1,r.fillStyle="#fff",r.beginPath(),r.arc(D,S,9,0,7),r.fill(),_t.GATES.forEach((B,H)=>{let F=y.gates[H],$=F.hp/F.maxHp,O=B.d[0]?Math.sign(B.x)*212:B.x,Y=B.d[1]<0?-212:B.d[1]>0?150:B.z,q=!!B.d[0],Z=26,rt=$<Kn.low,J=(ot,xt)=>{r.fillStyle=xt,r.beginPath(),q?r.roundRect(O-3,Y-Z/2,6,Z*ot,2):r.roundRect(O-Z/2,Y-3,Z*ot,6,2),r.fill()};J(1,"#0008"),F.broken?(r.strokeStyle="#ff5a48",r.lineWidth=3.5,r.beginPath(),r.moveTo(O-7,Y-7),r.lineTo(O+7,Y+7),r.moveTo(O+7,Y-7),r.lineTo(O-7,Y+7),r.stroke()):J(Math.max(.06,$),rt?"#ff5a48":"#eef2f5"),F.hot&&Math.sin(f*7)>-.2&&(r.strokeStyle="#ff5a48",r.lineWidth=2.5,r.beginPath(),r.arc(O,Y,17,0,7),r.stroke())});let P=(B,H,F,$)=>{r.fillStyle=$,r.strokeStyle="#05080c",r.lineWidth=2,r.beginPath(),r.arc(Tr(B,-214,214),Tr(H,-214,154),F,0,7),r.fill(),r.stroke()};z.forEach((B,H)=>{H!==M&&!y.players[H].down&&P(B.x,B.z,5.5,B.team==="mate"?"#39cdea":"#fff")});let k=z[M];P(k.x,k.z,8,"#ff8a2e"),r.strokeStyle="#ff8a2e",r.lineWidth=2,r.beginPath(),r.arc(k.x,k.z,15,0,7),r.stroke(),g&&(P(g.x,g.z,11,"#ff5a14"),r.strokeStyle="#ff5a14",r.beginPath(),r.arc(Tr(g.x,-214,214),Tr(g.z,-214,154),15+6*Math.sin(f*5),0,7),r.stroke());for(let B of o){let H=(f-B.t)/3;H<1&&(r.globalAlpha=1-H,r.strokeStyle=B.k===1||B.k===2?"#ff5a48":"#39cdea",r.lineWidth=3,r.beginPath(),r.arc(B.x,B.z,8+26*(H*3%1),0,7),r.stroke(),r.globalAlpha=1)}}let x=Array.from({length:26},()=>{let y=document.createElement("div");return y.className="tag",y.innerHTML="<span></span><i><b></b></i>",_e("tags").append(y),{e:y,s:y.firstChild,i:y.children[1],b:y.children[1].firstChild}}),p=0,m=i.camera.position.clone(),v=(y,M,z)=>(m.set(y,M,z).project(i.camera),[(m.x+1)/2*i.W,(1-m.y)/2*i.H]);function b(y,M,z,U,g,_=-1,R=""){let[C,G]=v(y,M,z);if(C<-60||G<0||C>i.W+60||G>i.H+40||p>=x.length)return;let X=x[p++];fe(X.e,"hide",!1),fe(X.e,"class","tag "+R),fe(X.s,"text",U),fe(X.e,"color",g),X.e.style.transform=`translate(${C.toFixed(1)}px,${G.toFixed(1)}px) translate(-50%,-100%)`,fe(X.i,"hide",_<0),_>=0&&fe(X.b,"width",Math.round(_*100)+"%")}function E(y,M,z,U,g){if(!g){fe(y,"hide",!0);return}let[_,R]=v(M,0,z),C=i.W,G=i.H,X=C/2,D=G/2,S=m.z>1,w=S?(M-i.rig.focus.x)*9:_-X,P=S?(z-i.rig.focus.z)*7:R-D,k=G<520,B=X-(k?90:110),H=D-(k?74:P>0?205:150),F=Math.min(B/Math.abs(w||1),H/Math.abs(P||1));if(F>=1&&Math.abs(w)<X*.92){fe(y,"hide",!0);return}let $=Math.min(1,F),O=X+w*$,Y=D+P*$,q=_e("map").getBoundingClientRect();q.width&&O<q.right+70&&Y<q.bottom+45&&(Y=q.bottom+45);let Z=w<0&&Math.abs(w*$)>B*.6;fe(y,"hide",!1),fe(y,"class","edge"+(Z?"":" rev")),y.style.transform=`translate(${O.toFixed(0)}px,${Y.toFixed(0)}px) translate(-50%,-50%)`,y.firstChild.style.transform=`rotate(${Math.atan2(P,w).toFixed(2)}rad)`,fe(y.children[1],"text",U)}function T(y,M=""){a.unshift({text:y,cls:M,t:f}),a.length>3&&(a.length=3),I()}let I=()=>{fe(_e("feed"),"html",a.map((y,M)=>`<div class="${y.cls} ${M>1||f-y.t>5?"old":""}">${y.text.replace(/[<&]/g,"")}</div>`).join(""))},A=new Set(["gateLow","gateBroken","zoneLost","towerHalf","towerLow","boss","bossPlaza","hot"]);return{say:T,call(y,M={}){let z=Wt.call[y];z&&T(z((M.gate??0)+1,M.zone!==void 0?Dx(M.zone):""),A.has(y)?"hot":y==="brute"||y==="spitter"?"":"ok")},ping(y,M){o.push({x:y.x,z:y.z,k:y.kind,t:f,n:M.name}),o.length>12&&o.shift()},net(y){fe(_e("net"),"text",y==="live"?"":y==="reconnecting"?Wt.reconnect:Wt.offline)},clear(){a.length=o.length=0,c="",I()},update(y,M,z,U,g,_){f=y;let R=M.players[z],C=U.units,G=C[z],X=i.rig.map>.5;if(p=0,fe(_e("hud"),"class",(X?"whole":"")+(_.touch?" touch":"")),y-u>.12){u=y;let st=M.foes.find(zt=>zt.type==="boss"),bt=M.phase==="dawn"||M.phase==="lost";fe(_e("wv"),"text",M.phase==="muster"?Wt.muster:M.phase==="wave"?Wt.wave(M.wave):M.phase==="lull"?Wt.lull:M.phase==="boss"?Wt.boss:""),fe(_e("wvs"),"text",M.phase==="muster"?Wt.gate(R.gate+1):M.phase==="wave"?Wt.of(Bn.waves):M.phase==="lull"?Wt.next(M.wave+1):M.phase==="boss"?Wt.bossSub:""),fe(_e("bar"),"class","bar"+(M.phase==="boss"?" red":"")),fe(_e("pg"),"width",(100*(M.phase==="boss"?st?st.hp/st.maxHp:0:Tr(M.phaseT/(M.phaseLen||1),0,1))).toFixed(1)+"%"),fe(_e("lf"),"hide",M.phase==="boss"||bt),fe(_e("tl"),"text",R3(M.phaseLen-M.phaseT));let mt=M.tower.hp/M.tower.maxHp;fe(_e("tw"),"width",Math.ceil(mt*100)+"%"),fe(_e("tw"),"background",mt<.35?"var(--red)":"var(--amber)"),fe(_e("al"),"text",jp(M.stats.alive)),fe(_e("ki"),"text",jp(R.kills)),fe(_e("tk"),"text",jp(M.stats.killed)),fe(_e("lit"),"text",String(M.zones.filter(zt=>!zt.dark).length)),fe(_e("un"),"text",Wt.kind[R.kind]),fe(_e("ug"),"text",Wt.gate(R.gate+1)),fe(_e("hv"),"text",`${Math.ceil(R.hp)} / ${Math.round(R.maxHp)}`),fe(_e("hp"),"width",(100*R.hp/R.maxHp).toFixed(1)+"%"),fe(_e("hp"),"background",R.hp<R.maxHp*.35?"var(--red)":"var(--ink)"),fe(_e("ai"),"html",C3[R.kind]),a.length&&y-a.at(-1).t>14&&a.pop(),I();let Et=R.offer??-1,pt=Et>=0?R.kind+Et:"";pt!==c&&(c=pt,pt&&(l.innerHTML=Jr[R.kind][Et].map((zt,kt)=>`<button data-i="${kt+1}"><b>${Wt.up[zt.id]??zt.id}</b><span>${kx(R.kind,Et,kt)}</span><kbd>${"QE"[kt]}</kbd></button>`).join(""),l.querySelectorAll("button").forEach(zt=>zt.addEventListener("pointerdown",kt=>{kt.preventDefault(),_.tap.pick=+zt.dataset.i})))),fe(_e("offer"),"hide",!pt||bt),fe(_e("swap"),"hide",bt||!(R.down||Math.hypot(G.x-_t.TOWER.x,G.z-_t.TOWER.z)<xs.swapR)),document.querySelectorAll("#swap [data-k]").forEach(zt=>fe(zt,"class",zt.dataset.k===R.kind?"on":"")),fe(_e("fall"),"hide",!R.down||bt),R.down&&fe(_e("fall").children[1],"text",Wt.downBy(Math.ceil(R.respawnT)))}let S=ae[R.kind].ability.cd,w=R.kind==="owl",P=w?R.heat:1-R.cd/S;fe(_e("ht"),"width",(100*Tr(P,0,1)).toFixed(0)+"%"),fe(_e("ht"),"background",w&&(R.hot||R.heat>.75)?"var(--red)":"var(--amber)"),fe(_e("hs"),"text",w?Wt.heat:R.cd>0?Wt.load:Wt.ready);let k=Tr(1-R.cd/S,0,1);fe(_e("cd"),"strokeDasharray",`${(k*132).toFixed(0)} 132`),fe(_e("ab"),"class","ability"+(R.cd<=0&&!R.down?" go":"")),fe(_e("ak"),"text",R.cd>0?`${Wt.space} \xB7 ${Math.ceil(R.cd)} ${Wt.sec}`:`${Wt.space} \xB7 ${Wt.ability[R.kind]}`),y-h>.1&&(h=y,d(M,z,C,g,U.boss)),X?_t.GATES.forEach((st,bt)=>{let mt=M.gates[bt];b(st.x,8,st.z,String(st.id),mt.broken?"#ff5a48":"#ffb25a",mt.broken?0:mt.hp/mt.maxHp,"gate")}):C.forEach((st,bt)=>{let mt=M.players[bt];if(mt.down||!st.shown)return;let Et=st.y+(st.kind==="owl"?3:st.kind==="wick"?3.4:4.6);if(bt!==z)if(st.team==="mate")b(st.x,Et,st.z,mt.name,"var(--cyan)",mt.hp/mt.maxHp);else{let[pt,zt]=v(st.x,Et,st.z),kt=_.mouse;!_.touch&&Math.hypot(pt-kt.x,zt-kt.y)<70&&b(st.x,Et,st.z,mt.name,"#fff",mt.hp/mt.maxHp)}});for(let st of U.foes.values())st.G.parent&&(st.hp<1||st.type==="boss")&&!X&&b(st.x,st.type==="boss"?13:4,st.z,st.type==="boss"?Wt.boss:"","#ff5a48",st.hp,st.type==="boss"?"big":"");for(let st of o){let bt=y-st.t;bt<4&&b(st.x,9+Math.min(1,bt*6)*1.5,st.z,`${st.n} \xB7 ${Wt.ping[st.k-1]}`,st.k<=2?"#ff5a48":"#39cdea",-1,"big")}for(let st=p;st<x.length;st++)fe(x[st].e,"hide",!0);let B=-1,H=0,F=R.down||M.phase==="dawn"||M.phase==="lost"||X;M.gates.forEach((st,bt)=>{let mt=_t.GATES[bt],Et=st.hp/st.maxHp,pt=Math.hypot(mt.x-G.x,mt.z-G.z),zt=(st.broken?.7:Et<Kn.low?1.6:Et<.6&&st.hot?.8:0)*(1.2-pt/700)+(o.some(kt=>kt.k===1&&y-kt.t<8&&Math.hypot(kt.x-mt.x,kt.z-mt.z)<45)?.9:0);zt>H&&(H=zt,B=bt)});let[$,O]=v(G.x,G.y,G.z),Y=_.cam.detached&&!X,q=Y&&(m.z>1||$<0||O<0||$>i.W||O>i.H);fe(_e("back"),"hide",!Y),E(_e("self"),G.x,G.z,Wt.self(Wt.kind[R.kind],Math.round(Math.hypot(G.x-i.rig.x,G.z-i.rig.z))),q);let Z=_t.GATES[B<0?0:B],rt=_t.GATES[R.gate],J=Math.hypot(rt.x-G.x,rt.z-G.z);E(_e("sos"),Z.x,Z.z,Wt.toGate(Z.id,Math.round(Math.hypot(Z.x-G.x,Z.z-G.z))),!F&&B>=0&&B!==R.gate),E(_e("home"),rt.x,rt.z,Wt.mine(rt.id,Math.round(J)),!F&&J>60&&!q&&(B<0||B===R.gate||M.phase!=="wave"));let ot="",xt=0;if(!R.down&&R.kind!=="owl"&&(_t.zones.forEach((st,bt)=>{let mt=M.zones[bt],Et=Math.hypot(st.relay[0]-G.x,st.relay[1]-G.z);mt.dark&&Et<26&&(Et<vn.relightR&&mt.relayProgress>0?(ot=Wt.relay,xt=mt.relayProgress):ot||(ot=mt.crowd>vn.relightMax?Wt.full:Wt.stay))}),!ot)){let st=M.gates[R.gate],bt=M.gates.findIndex((Et,pt)=>Et.hp<Et.maxHp&&Math.hypot(_t.GATES[pt].x-G.x,_t.GATES[pt].z-G.z)<Kn.repairRange),mt=M.gates[bt];mt&&(mt.broken||!mt.hot||R.kind==="wick")&&(ot=Wt.fix,xt=mt.hp/mt.maxHp)}fe(_e("work"),"hide",!ot||X),fe(_e("work").firstChild,"text",ot),fe(_e("work").children[1],"hide",!xt),fe(_e("work").children[1].firstChild,"width",(xt*100).toFixed(0)+"%")}}}var Ux=1.5,I3=-202.5,L3=-202.5,ns=271,Ox=233,Ss=ns*Ox,Xo=1,Fx=.1,df=236,Yo=i=>I3+i%ns*Ux,$o=i=>L3+Math.floor(i/ns)*Ux;function Bx(i){let t=new Map,e=new Float32Array(Ss),n=new Int32Array(Ss),s=new Uint32Array(Ss),r=new Uint32Array(Ss),a=0,o=[1,-1,0,0,1,1,-1,-1],l=[0,0,1,-1,1,-1,1,-1];function c(A){let y=t.get(A);if(y)return y;let M=new Uint8Array(Ss),z=new Int32Array(Ss);for(let _=0;_<Ss;_++)M[_]=i.unitFree(Yo(_),$o(_),A+Fx)?i.unitFree(Yo(_),$o(_),A+Xo)?1:4:0;y={r:A,cost:M,part:z};let U=[],g=0;for(let _=0;_<Ss;_++)if(!(!M[_]||z[_]))for(z[_]=++g,U.push(_);U.length;){let R=U.pop();for(let C=0;C<8;C++){let G=h(M,R,C);G>=0&&!z[G]&&(z[G]=g,U.push(G))}}return t.set(A,y),y}function h(A,y,M){let z=y%ns+o[M],U=Math.floor(y/ns)+l[M];if(z<0||U<0||z>=ns||U>=Ox)return-1;let g=U*ns+z;return A[g]&&(M<4||A[y+o[M]]&&A[y+l[M]*ns])?g:-1}function u(A,y,M,z){let U=-1,g=1e9;for(let _=0;_<Ss;_++){if(!A.cost[_]||z&&A.part[_]!==z)continue;let R=Yo(_)-y,C=$o(_)-M,G=R*R+C*C;G<g&&(g=G,U=_)}return U}function f(A,y,M,z,U){let g=Math.hypot(M-A,z-y),_=Math.ceil(g/.7);for(let R=1;R<=_;R++)if(!i.unitFree(A+(M-A)*R/_,y+(z-y)*R/_,U))return!1;return!0}let d=new Int32Array(Ss*4),x=new Float32Array(Ss*4),p=0,m=(A,y)=>{let M=p++;for(;M>0;){let z=M-1>>1;if(x[z]<=y)break;d[M]=d[z],x[M]=x[z],M=z}d[M]=A,x[M]=y},v=()=>{let A=d[0],y=d[--p],M=x[p],z=0;for(;;){let U=z*2+1;if(U>=p||(U+1<p&&x[U+1]<x[U]&&U++,x[U]>=M))break;d[z]=d[U],x[z]=x[U],z=U}return d[z]=y,x[z]=M,A};function b(A,y,M){a++,p=0;let z=M%ns,U=Math.floor(M/ns),g=R=>{let C=Math.abs(R%ns-z),G=Math.abs(Math.floor(R/ns)-U);return(Math.max(C,G)+.4142*Math.min(C,G))*1.001};for(e[y]=0,n[y]=-1,s[y]=a,m(y,g(y));p;){let R=v();if(R===M)break;if(r[R]!==a){r[R]=a;for(let C=0;C<8;C++){let G=h(A.cost,R,C);if(G<0||r[G]===a)continue;let X=e[R]+(C<4?1:1.4142)*A.cost[G];(s[G]!==a||X<e[G])&&(s[G]=a,e[G]=X,n[G]=R,p<d.length&&m(G,X+g(G)))}}}let _=[];if(s[M]!==a)return _;for(let R=M;R>=0;R=n[R])_.push([Yo(R),$o(R)]);return _.reverse()}function E(A,y){let M=[A[0]],z=0;for(;z<A.length-1;){let U=z+1;for(;U+1<A.length&&f(A[z][0],A[z][1],A[U+1][0],A[U+1][1],y);)U++;M.push(A[U]),z=U}return M}function T(A,y,M,z,U){if(A==="owl")return[[y,M],[Math.max(-df,Math.min(df,z)),Math.max(-df,Math.min(df,U))]];let g=ae[A].r,_=c(g),R=u(_,y,M),C=u(_,z,U,_.part[R]),G=i.unitFree(z,U,g+Fx)&&f(Yo(C),$o(C),z,U,g),X=G?[z,U]:[Yo(C),$o(C)];if(f(y,M,X[0],X[1],g+Xo))return[[y,M],X];let D=b(_,R,C);return D.unshift([y,M]),G&&D.push(X),E(E(D,g+Xo),g+Xo)}let I={pts:null,i:1,kind:"",serial:0,left:0,plan:T,warm(){for(let A in ae)A!=="owl"&&c(ae[A].r)},get goal(){return I.pts?.at(-1)??null},go(A,y,M,z,U){I.pts=T(A,y,M,z,U),I.want=[z,U],I.i=1,I.base=I.pts[0],I.tight=A!=="owl"&&!f(y,M,I.pts[1][0],I.pts[1][1],ae[A].r+Xo*.9),I.kind=A,I.best=1e9,I.still=0,I.tries=0,I.serial++},stop(){I.pts=null},drive(A,y,M,z,U){let g=I.pts;if(!g)return!1;y!==I.kind&&(I.go(y,M,z,I.want[0],I.want[1]),g=I.pts);let _=y==="owl"?0:ae[y].r;for(;I.i<g.length-1;){let k=g[I.i+1],B=g[I.i],H=!f(B[0],B[1],k[0],k[1],_+Xo*.9);if(Math.hypot(B[0]-M,B[1]-z)>.6&&(H||!f(M,z,k[0],k[1],_+.25)))break;I.i++,I.base=H?B:[M,z],I.tight=H}let R=g[I.i],C=I.i===g.length-1,G=Math.hypot(R[0]-M,R[1]-z),X=G;for(let k=I.i;k<g.length-1;k++)X+=Math.hypot(g[k+1][0]-g[k][0],g[k+1][1]-g[k][1]);I.left=X;let[D,S]=R;{let[k,B]=I.base,H=Math.hypot(D-k,S-B)||1,F=((M-k)*(D-k)+(z-B)*(S-B))/H+(I.still>.6?1.2:I.tight?2.2:6);F<H&&(D=k+(D-k)*F/H,S=B+(S-B)*F/H)}if(C&&(G<.6||G<1.2&&I.still>1))return I.stop(),!1;if(X<I.best-.5)I.best=X,I.still=0;else if((I.still+=U)>2.8){if(++I.tries>3)return I.stop(),!1;let k=I.tries,B=I.want;return I.go(y,M,z,B[0],B[1]),I.tries=k,!0}let w=C?Math.min(1,Math.max(.25,G/(ae[y].speed*.35))):1,P=Math.hypot(D-M,S-z)||1;return A.mx=(D-M)/P*w,A.mz=(S-z)/P*w,!0}};return I}on();Ji();var pf=700,Hx=.28,D3=Xt?"vec3(1.,.33,.03)":"vec3(1.9,.92,.26)",k3=Xt?"gl_FragColor=vec4(C*a,max(a,o));":"gl_FragColor=vec4(C*a,a*.35);",z3=(i,t,e,n)=>new we({uniforms:i,vertexShader:e,fragmentShader:`uniform float uK;${n.replace("MAIN",`const vec3 C=${D3};float o=0.;`).replace("PUT",`float q0=uK*${t?".5":"1."};a*=q0;o*=q0;${k3}`)}`,transparent:!0,depthWrite:!1,depthFunc:t?io:Or,blending:Ni,blendSrc:Ti,blendDst:Fi,side:tn});function Gx(i){let t={uK:{value:0},uT:{value:9},uR:{value:2},uP:{value:new Q},uM:{value:.1},uS:{value:0},uL:{value:1}},e=new zn;e.visible=!1,i.add(e);let n=(x,p,m)=>{for(let v of[!0,!1]){let b=new Ie(x,z3(t,v,p,m));b.frustumCulled=!1,b.layers.set(1),b.renderOrder=4,e.add(b)}},s=new Qe;s.setAttribute("position",new re([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]),n(s,"uniform vec3 uP;uniform float uR;varying vec2 q;void main(){q=position.xy*3.;gl_Position=projectionMatrix*viewMatrix*vec4(uP.x+q.x*uR,uP.y,uP.z+q.y*uR,1.);}",`varying vec2 q;uniform float uT,uR,uM;void main(){MAIN float s=length(q),w=uM/uR,h=w*.9;float a=1.-smoothstep(h,h+w,abs(s-1.));vec2 p=abs(q);float t=smoothstep(.0,.25,uT),e=1.-smoothstep(.35,1.6,uT),n=min(p.x,p.y),f=max(p.x,p.y);
      a=max(a,(1.-smoothstep(h,h+w,n))*step(1.22,f)*step(f,1.22+.55)*mix(.38,1.,e));a=max(a,(1.-smoothstep(h,h+w,abs(s-mix(2.8,1.,1.-pow(1.-min(uT/.45,1.),3.)))))*step(uT,.45)*.8);a=max(a,(1.-smoothstep(w,w*2.2,s))*.8);${Xt?"o=(1.-smoothstep(h+w,h+w*3.,abs(s-1.)))*.55;":""}PUT}`);let r=new Float32Array(pf*6),a=new Float32Array(pf*8),o=new Qe,l=[];for(let x=0;x<pf-1;x++)l.push(x*2,x*2+1,x*2+2,x*2+1,x*2+3,x*2+2);o.setAttribute("position",new fn(r,3)),o.setAttribute("a",new fn(a,4)),o.setIndex(l),o.setDrawRange(0,0),n(o,"attribute vec4 a;uniform float uM;varying float s,e;void main(){s=a.z;e=a.w;gl_Position=projectionMatrix*viewMatrix*vec4(position.x+a.x*a.w*uM*1.7,position.y,position.z+a.y*a.w*uM*1.7,1.);}","varying float s,e;uniform float uS,uL,uM,uR;void main(){MAIN float p=uM*26.,d=abs(fract((uL-s)/p)-.5);float a=(1.-smoothstep(.45,1.,abs(e)))*smoothstep(.30,.26,d)*smoothstep(uS+2.,uS+6.,s)*smoothstep(uL-uR*1.25,uL-uR*1.25-.4,s)*.42;PUT}");let c=-1,h=0,u=0,f=0;function d(x){let p=[x[0]];for(let b=1;b<x.length-1;b++){let[E,T]=x[b],[I,A]=x[b-1],[y,M]=x[b+1],z=Math.hypot(I-E,A-T)||1,U=Math.hypot(y-E,M-T)||1,g=Math.min(4,z/2,U/2),_=E+(I-E)/z*g,R=T+(A-T)/z*g,C=E+(y-E)/U*g,G=T+(M-T)/U*g;for(let X=0;X<=4;X++){let D=X/4,S=1-D;p.push([S*S*_+2*S*D*E+D*D*C,S*S*R+2*S*D*T+D*D*G])}}p.push(x.at(-1));let m=Math.min(pf,p.length),v=0;for(let b=0;b<m;b++){b&&(v+=Math.hypot(p[b][0]-p[b-1][0],p[b][1]-p[b-1][1]));let E=p[Math.max(0,b-1)],T=p[Math.min(m-1,b+1)],I=Math.hypot(T[0]-E[0],T[1]-E[1])||1,A=-(T[1]-E[1])/I,y=(T[0]-E[0])/I;for(let M of[0,1])r.set([p[b][0],Hx,p[b][1]],(b*2+M)*3),a.set([A,y,v,M?1:-1],(b*2+M)*4)}o.attributes.position.needsUpdate=o.attributes.a.needsUpdate=!0,o.setDrawRange(0,(m-1)*6),h=v}return{update(x,p,m){if(u+=p,x.pts&&x.serial!==c){let[v,b]=x.goal;(Math.hypot(v-t.uP.value.x,b-t.uP.value.z)>3||f<.5)&&(u=0),c=x.serial,t.uP.value.set(v,Hx,b),d(x.pts)}f=x.pts?Math.min(1,f+p*9):Math.max(0,f-p*3.2),e.visible=f>0,e.visible&&(t.uK.value=f,t.uT.value=u,t.uM.value=Math.max(.045,m*.8),t.uR.value=Math.max(1.7,m*13),t.uL.value=h,t.uS.value=x.pts?Math.max(0,h-x.left):h)}}}var Qp=28,mf={x:_t.EDGE+Qp,z0:-_t.EDGE-Qp,z1:144+Qp},Vx=(i,t,e)=>Math.min(e,Math.max(t,i));function Wx(i){let{rig:t,camera:e}=i,n={x:0,z:0},s={x:0,z:0},r={x:0,y:0};function a(l,c,h){let u=Math.tan(e.fov*Math.PI/360),f=(l/i.W*2-1)*u*i.W/i.H,d=(1-c/i.H*2)*u,x=Math.sin(t.pitch),p=Math.cos(t.pitch),m=(x*t.d-.3)/(x-d*p);return h.x=f*m,h.z=p*t.d-m*(d*x+p),h}let o={detached:!1,dragging:!1,grab(l,c){return t.map>0?!1:(a(l,c,n),s.x=t.x+n.x,s.z=t.z+n.z,r.x=l,r.y=c,o.dragging=o.detached=!0,!0)},move(l,c){r.x=l,r.y=c},drop(){o.dragging=!1},home(){o.detached=o.dragging=!1},update(l,c,h,u){if(u&&o.home(),!o.detached)return t.update(l,c,h,u);o.dragging&&(t.map>0||t.wantMap?o.drop():(a(r.x,r.y,n),t.x=Vx(s.x-n.x,-mf.x,mf.x),t.z=Vx(s.z-n.z,mf.z0,mf.z1))),t.update(l,t.x,t.z,!1)}};return o}var N3=5;function qx(i,t,e){let n=new Set,s={x:innerWidth/2,y:innerHeight*.35},r={x:0,z:0},a={mx:0,mz:0,ax:0,az:-30,run:!1,ability:!1,ping:0,pick:0,kind:null},o={ability:!1,ping:0,pick:0,kind:null},l=matchMedia("(pointer:coarse)").matches||new URLSearchParams(location.search).get("touch")==="1",c={l:{id:-1,x:0,y:0,el:t.sl},r:{id:-1,x:0,y:0,el:t.sr}},h=l,u=!1,f=Bx(_t),d=Gx(i.scene),x=Wx(i),p={on:!1,x:0,y:0},m={on:!1,drag:!1,x:0,y:0,t:0},v={x:0,z:0},b=!1,E=!1,T=performance.now();f.warm();let I={KeyZ:"anvil",KeyX:"rain",KeyC:"wick",KeyV:"owl"};addEventListener("keydown",g=>{if(g.target.tagName==="INPUT"||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(g.code)&&g.preventDefault(),g.repeat))return;n.add(g.code),h=!1,g.code==="Space"&&(o.ability=!0),g.code==="KeyM"&&e.map(!0),(g.code==="KeyF"||g.code==="Home")&&x.home(),g.code==="KeyQ"&&(o.pick=1),g.code==="KeyE"&&(o.pick=2),I[g.code]&&(o.kind=I[g.code]);let _=/^(?:Digit|Numpad)([1-4])$/.exec(g.code);_&&(o.ping=+_[1])}),addEventListener("keyup",g=>{n.delete(g.code),g.code==="KeyM"&&e.map(!1)}),addEventListener("blur",()=>{n.clear(),e.map(!1),M()});let A=i.renderer.domElement,y=()=>document.body.classList.contains("play");function M(){p.on=m.on=!1,x.drop(),A.style.cursor=""}A.addEventListener("mousedown",g=>{if(E||!y())return;let _=g.button===0?p:g.button===2?m:null;_&&(_.on=!0,_.x=g.clientX,_.y=g.clientY,_===m&&(m.drag=!1,b=!0))}),addEventListener("mousemove",g=>{(p.on&&!(g.buttons&1)||m.on&&!(g.buttons&2))&&M();let _=R=>Math.hypot(g.clientX-R.x,g.clientY-R.y)>=N3;p.on&&(!x.dragging&&_(p)&&x.grab(p.x,p.y)&&(A.style.cursor="grabbing"),x.dragging?x.move(g.clientX,g.clientY):_(p)&&(p.on=!1)),m.on&&_(m)&&(m.drag=!0)}),addEventListener("mouseup",g=>{g.button===0&&(p.on=!1,x.drop(),A.style.cursor=""),g.button===2&&(m.on=!1)}),addEventListener("pointermove",g=>{if(g.pointerType==="mouse"){s.x=g.clientX,s.y=g.clientY,l||(h=!1);return}for(let _ of[c.l,c.r])_.id===g.pointerId&&z(_,g)}),A.addEventListener("pointerdown",g=>{if(E=g.pointerType!=="mouse",!!E&&(h=!0,g.clientY>innerHeight*.3)){let _=g.clientX<innerWidth*.42?c.l:g.clientX>innerWidth*.58?c.r:null;_&&_.id<0&&(_.id=g.pointerId,_.ox=g.clientX,_.oy=g.clientY,z(_,g))}}),addEventListener("contextmenu",g=>{g.target.tagName!=="INPUT"&&g.preventDefault()}),A.addEventListener("wheel",g=>{g.preventDefault(),i.rig.zoom=Math.min(1.5,Math.max(.35,i.rig.zoom*Math.exp(g.deltaY*.0011)))},{passive:!1});function z(g,_){let R=g.el.getBoundingClientRect(),C=R.width/2,G=(_.clientX-g.ox)/C,X=(_.clientY-g.oy)/C,D=Math.hypot(G,X);D>1&&(G/=D,X/=D),g.x=G,g.y=X,g.el.style.setProperty("--x",G*C*.6+"px"),g.el.style.setProperty("--y",X*C*.6+"px")}for(let g of[c.l,c.r]){g.el.addEventListener("pointerdown",R=>{R.preventDefault();let C=g.el.getBoundingClientRect();g.ox=C.left+C.width/2,g.oy=C.top+C.height/2,g.id=R.pointerId,h=!0,z(g,R)});let _=R=>{R.pointerId===g.id&&(g.id=-1,g.x=g.y=0,g.el.style.setProperty("--x","0px"),g.el.style.setProperty("--y","0px"))};addEventListener("pointerup",_),addEventListener("pointercancel",_)}t.ability.addEventListener("pointerdown",g=>{g.preventDefault(),o.ability=!0});let U=(g,_)=>n.has(g)||n.has(_)?1:0;return{cmd:a,mouse:s,aim:r,tap:o,cam:x,nav:f,get touch(){return h},reset(){f.stop(),M(),x.home(),b=!1},read(g,_,R,C=!1){let G=performance.now(),X=Math.min(.1,(G-T)/1e3);T=G,a.mx=U("KeyD","ArrowRight")-U("KeyA","ArrowLeft"),a.mz=U("KeyS","ArrowDown")-U("KeyW","ArrowUp"),c.l.id>=0&&(a.mx=c.l.x,a.mz=c.l.y);let D=Math.hypot(a.mx,a.mz);if(D>1&&(a.mx/=D,a.mz/=D),a.run=n.has("ShiftLeft")||n.has("ShiftRight")||c.l.id>=0&&D>=.95,D>.05||C?(f.stop(),b=!1,D>.05&&(m.on=!1)):(m.on&&m.drag&&G-m.t>110&&(b=!0),b&&(b=!1,m.t=G,i.ground(s.x,s.y,v),f.go(R,g,_,v.x,v.z)),f.drive(a,R,g,_,X)),d.update(f,X,2*Math.tan(i.camera.fov*Math.PI/360)*i.rig.d/i.H),h){let w=ae[R].main,P=w.range,k=w.min??8,B=Math.hypot(c.r.x,c.r.y);if(B>.2){let H=k+(P-k)*Math.min(1,(B-.2)/.75);a.ax=c.r.x/B*H,a.az=c.r.y/B*H}else u||(a.ax=0,a.az=-k-10);u=!0,r.x=g+a.ax,r.z=_+a.az}else u=!1,x.dragging||i.ground(s.x,s.y,r),a.ax=r.x-g,a.az=r.z-_;let S=o.ability||o.ping||o.pick||o.kind;return a.ability=o.ability||n.has("Space"),a.ping=o.ping,a.pick=o.pick,a.kind=o.kind,o.ability=!1,o.ping=o.pick=0,o.kind=null,!!S}}}function Xx(){let i=null,t,e,n,s=localStorage.getItem("ls.mute")==="1",r=0,a=0,o=[];function l(){if(i){i.state==="suspended"&&i.resume();return}let p=window.AudioContext||window.webkitAudioContext;if(!p)return;i=new p,t=i.createGain(),t.gain.value=s?0:.7;let m=i.createDynamicsCompressor();m.threshold.value=-16,m.ratio.value=5,t.connect(m).connect(i.destination),e=i.createBuffer(1,i.sampleRate*2,i.sampleRate);let v=e.getChannelData(0);for(let b=0;b<v.length;b++)v[b]=Math.random()*2-1;n=i.createGain(),n.gain.value=0,n.connect(t),n.gain.linearRampToValueAtTime(1,i.currentTime+2);for(let[b,E,T,I]of[["highpass",2600,.4,.035],["bandpass",700,.5,.05],["lowpass",140,.7,.12]]){let A=c(!0),y=i.createBiquadFilter(),M=i.createGain();y.type=b,y.frequency.value=E,y.Q.value=T,M.gain.value=I,A.connect(y).connect(M).connect(n),A.start(0,Math.random())}}let c=p=>{let m=i.createBufferSource();return m.buffer=e,m.loop=!!p,m};function h(p,m,v,b,E,T="lowpass",I=.7){let A=c(),y=i.createBiquadFilter(),M=i.createGain();y.type=T,y.Q.value=I,y.frequency.setValueAtTime(v,p),y.frequency.exponentialRampToValueAtTime(b,p+m),M.gain.setValueAtTime(E,p),M.gain.exponentialRampToValueAtTime(8e-4,p+m),A.connect(y).connect(M).connect(t),A.start(p,Math.random()*1.5,m+.02)}function u(p,m,v,b,E,T="sine",I=.004){let A=i.createOscillator(),y=i.createGain();A.type=T,A.frequency.setValueAtTime(v,p),A.frequency.exponentialRampToValueAtTime(b,p+m),y.gain.setValueAtTime(1e-4,p),y.gain.exponentialRampToValueAtTime(E,p+I),y.gain.exponentialRampToValueAtTime(8e-4,p+m),A.connect(y).connect(t),A.start(p),A.stop(p+m+.03)}let f=()=>{let p=i.currentTime;for(;o.length&&o[0]<p-.1;)o.shift();return o.length>11?!1:(o.push(p),!0)},d=p=>Math.min(1,1/(1+(p/45)**2)),x={cannon(p,m){h(m,.34,1400,70,.75*p),u(m,.3,120,34,.7*p)},canister(p,m){h(m,.55,3200,90,.95*p),u(m,.45,140,30,.8*p)},rocket(p,m){h(m,.6,500,2600,.22*p,"bandpass",1.2)},salvo(p,m){for(let v=0;v<5;v++)h(m+v*.07,.6,450,2400,.3*p,"bandpass",1.2)},strike(p,m){for(let v=0;v<4;v++)h(m+v*.1,.35,700,2600,.3*p,"bandpass",1)},rifle(p,m){for(let v=0;v<2;v++)h(m+v*.085,.07,3800,700,.2*p,"bandpass",.8)},mg(p,m){for(let v=0;v<3;v++)h(m+v*.08,.06,2600,500,.15*p,"bandpass",.8)},gun(p,m){for(let v=0;v<3;v++)h(m+v*.09,.08,1900,260,.2*p,"bandpass",.8)},flare(p,m){h(m,1.2,1200,3400,.18*p,"bandpass",2)},acid(p,m){h(m,.3,900,300,.2*p,"bandpass",3)},blast(p,m){h(m,.8,900,45,.7*p),u(m,.5,78,26,.55*p)}};return{start:l,get muted(){return s},toggle(){return s=!s,localStorage.setItem("ls.mute",s?"1":"0"),t&&t.gain.setTargetAtTime(s?0:.7,i.currentTime,.05),s},shot(p,m,v){if(!i||s||!x[p])return;let b=d(m)*(v?1:.55);if(!(b<.03)){if(!v&&(p==="rifle"||p==="mg"||p==="gun")){if(i.currentTime-r<.05)return;r=i.currentTime}(v||f())&&x[p](b,i.currentTime)}},alarm(){if(!i||s||i.currentTime-a<1.5)return;let p=a=i.currentTime;for(let m=0;m<3;m++)u(p+m*.32,.17,620,610,.1,"square",.01),u(p+m*.32+.16,.15,465,460,.1,"square",.01)},crash(){if(!i||s)return;let p=i.currentTime;h(p,1.3,1600,60,.7),h(p+.1,.9,4200,600,.25,"bandpass",2),u(p,.9,64,24,.7)},lightOn(){if(!i||s)return;let p=i.currentTime;[262,392,523,784].forEach((m,v)=>u(p+v*.09,1.1,m,m,.09,"triangle",.02)),h(p,.12,5200,1800,.12,"bandpass",3)},lightOff(){if(!i||s)return;let p=i.currentTime;u(p,1.4,118,30,.35,"sawtooth",.01),h(p,.2,3800,300,.2,"bandpass",2)},click(){!i||s||u(i.currentTime,.09,880,1180,.07,"triangle")},ping(p){if(!i||s)return;let m=i.currentTime,v=[660,420,520,740][p-1]??600;u(m,.16,v,v,.1,"triangle"),u(m+.13,.22,v*(p===2?.75:1.33),v*(p===2?.75:1.33),.1,"triangle")},roar(){if(!i||s)return;let p=i.currentTime;u(p,2.4,72,33,.55,"sawtooth",.3),h(p,2.2,420,90,.5,"lowpass",4)},dawn(){if(!i)return;let p=i.currentTime;n.gain.setTargetAtTime(0,p+3,2.2),!s&&[130.8,196,261.6,329.6,392].forEach((m,v)=>{let b=i.createOscillator(),E=i.createGain();b.type="sine",b.frequency.setValueAtTime(m*.5,p),b.frequency.exponentialRampToValueAtTime(m,p+7),E.gain.setValueAtTime(1e-4,p),E.gain.exponentialRampToValueAtTime(.09,p+4+v*.7),E.gain.exponentialRampToValueAtTime(8e-4,p+14),b.connect(E).connect(t),b.start(p),b.stop(p+14.2)})},lost(){if(!i||s)return;let p=i.currentTime;u(p,4,110,27,.5,"sawtooth",.05),u(p,4,82,20,.5)},reset(){i&&n.gain.setTargetAtTime(1,i.currentTime,.5)}}}var Mn=160,ni=Mn*Mn,$x=[[1,0,10],[-1,0,10],[0,1,10],[0,-1,10],[1,1,14],[1,-1,14],[-1,1,14],[-1,-1,14]],Zx=.4,F3=65535;function e0(i,t,e){e.fill(F3);let n=[],s=[],r=(a,o)=>(n[a]??=[]).push(o);for(let[a,o]of t)o<e[a]&&(e[a]=o,r(o,a));for(let a=0;a<n.length;a++){let o=n[a];if(o)for(let l=0;l<o.length;l++){let c=o[l];if(e[c]!==a)continue;s.push(c);let h=c%Mn,u=c/Mn|0;for(let[f,d,x]of $x){let p=h+f,m=u+d;if(p<0||m<0||p>=Mn||m>=Mn)continue;let v=m*Mn+p;!i[v]||a+x>=e[v]||x===14&&(!i[c+f]||!i[c+d*Mn])||(e[v]=a+x,r(a+x,v))}}}return s}var Tc=null,gf=null;function vf(i){if(!gf){Tc=[];let{grid:t,TOWER:e,cellX:n,cellZ:s}=i;for(let r=0;r<ni;r++)t.walk[r]&&Math.hypot(n(r)-e.x,s(r)-e.z)<e.r+4&&Tc.push([r,0]);gf=new Uint16Array(ni),e0(t.walk,Tc,gf)}return gf}var U3=i=>(vf(i),Tc.map(t=>t[0])),Yx=new Map;function n0(i,t,e){let n=i.cellOf(t,e),s=Yx.get(n);if(!s){let r=n,a=1/0;if(!i.grid.nav[r]){for(let o=0;o<ni;o++)if(i.grid.nav[o]){let l=Math.hypot(i.cellX(o)-i.cellX(n),i.cellZ(o)-i.cellZ(n));l<a&&(a=l,r=o)}}s=new Uint16Array(ni),e0(i.grid.nav,[[r,0]],s),Yx.set(n,s)}return s}function O3(i){return i.zones.map(t=>{let e=1e9,n=0;for(let s=0;s<ni;s++)if(i.grid.walk[s]){let r=Math.hypot(i.cellX(s)-t.relay[0],i.cellZ(s)-t.relay[1]);r<e&&(e=r,n=s)}return n})}var t0=null;function Kx(i,t,e=null){e??={dist:new Uint16Array(ni),order:[],nb:new Int32Array(ni*3),wt:new Float32Array(ni*3),side:new Int32Array(ni*2),flow:new Int8Array(ni*2)};let n=vf(i);t0??=O3(i);let s=[...Tc];i.zones.forEach((f,d)=>{!t[d]&&f.ring<2&&s.push([t0[d],Math.round(n[t0[d]]*ye.lure)])});let{dist:r,nb:a,wt:o,side:l,flow:c}=e,h=i.grid.walk;e.order=e0(h,s,r),a.fill(-1),o.fill(0),l.fill(-1),c.fill(0);let u=[];for(let f of e.order){let d=f%Mn,x=f/Mn|0,p=r[f];u.length=0;let m=0;for(let[A,y,M]of $x){let z=d+A,U=x+y;if(z<0||U<0||z>=Mn||U>=Mn)continue;let g=U*Mn+z;!h[g]||M===14&&(!h[f+A]||!h[f+y*Mn])||(r[g]<p?u.push([(p-r[g])/M,g,A,y,M]):M===10&&r[g]<=p+10&&m<2&&(l[f*2+m++]=g))}u.sort((A,y)=>y[0]-A[0]||A[1]-y[1]);let v=0,b=0,E=0,T=Math.min(3,u.length);for(let A=0;A<T;A++)u[A][0]**=3,v+=u[A][0];for(let A=0;A<T;A++){let[y,M,z,U,g]=u[A],_=y/v;a[f*3+A]=M,o[f*3+A]=_*10/g,b+=z*_*10/g,E+=U*_*10/g}let I=Math.hypot(b,E);I>0&&(c[f*2]=Math.round(b/I*127),c[f*2+1]=Math.round(E/I*127))}return e}var xf=class{constructor(t){this.L=t,this.walkers=new Float32Array(ni),this.runners=new Float32Array(ni),this.shut=new Uint8Array(ni),this.slowT=new Int32Array(ni),this.cover=new Float32Array(ni),this.toll=1,this.ebb=1,this.zoneMul=new Float32Array(256).fill(ye.dark),this.route=null,this.version=0,this.foot=U3(t),this.ring=Array.from({length:360},()=>[]);for(let e=0;e<ni;e++)if(t.grid.walk[e]){let n=t.cellX(e)-t.TOWER.x,s=t.cellZ(e)-t.TOWER.z;Math.hypot(n,s)<ye.beamRange&&this.ring[Math.floor((Math.atan2(n,s)+Math.PI)/(Math.PI*2)*360)%360].push(e)}}reroute(t){this.route=Kx(this.L,t,this.route),this.flow=this.route.flow,this.version++;for(let e=0;e<t.length;e++)this.zoneMul[e]=t[e]?ye.dark:1}sweep(t,e,n){let s=n+Math.round(ye.beamLinger/.1),r=a=>(Math.floor((a+Math.PI)/(Math.PI*2)*360)%360+360)%360;for(let a of[0,Math.PI])for(let o=r(t+a),l=r(e+a),c=0;c<20;o=(o+1)%360,c++){for(let h of this.ring[o])this.slowT[h]=s;if(o===l)break}}around(t,e,n,s){let r=Math.max(0,Math.floor((t-n+320)/4)),a=Math.min(Mn-1,Math.floor((t+n+320)/4)),o=Math.max(0,Math.floor((e-n+320)/4)),l=Math.min(Mn-1,Math.floor((e+n+320)/4));for(let c=o;c<=l;c++)for(let h=r;h<=a;h++){let u=Math.hypot(h*4-318-t,c*4-318-e);u<n+2&&s(c*Mn+h,u)}}at(t,e){let n=this.L.cellOf(t,e);return n<0?0:this.walkers[n]+this.runners[n]}count(t,e,n){let s=0;return this.around(t,e,n,(r,a)=>{s+=(this.walkers[r]+this.runners[r])*Math.min(1,(n+2-a)/4)}),s}step(t){let{walkers:e,runners:n,shut:s,slowT:r,zoneMul:a}=this,{order:o,nb:l,wt:c,side:h}=this.route,u=this.L.grid.zone,f=this.L.grid.outside,d=ye.cap,x=ye.walker*.1/4,p=ye.runner*.1/4;for(let m=0;m<o.length;m++){let v=o[m],b=e[v],E=n[v];if(b+E<1e-4)continue;let T=f[v]?ye.dark*this.ebb:a[u[v]];r[v]>=t&&(T*=ye.beam);let I=0,A=0;for(let z=v*3,U=z+3;z<U;z++){let g=l[z];if(g<0)break;if(I+=b*x*T*c[z],A+=E*p*T*c[z],s[g])continue;let _=I+A,R=d-e[g]-n[g];if(R<=0||_<=0)continue;let C=R>=_?1:R/_,G=Math.min(I*C,e[v]),X=Math.min(A*C,n[v]);e[v]-=G,n[v]-=X,e[g]+=G,n[g]+=X,I-=G,A-=X}let y=I+A;if(y<.01)continue;let M=e[v]+n[v];for(let z=v*2,U=z+2;z<U;z++){let g=h[z];if(g<0)break;if(s[g])continue;let _=e[g]+n[g],R=Math.min(y*2,(M-_)*.12,d-_);if(R<=0)continue;let C=Math.min(.4,R/M),G=e[v]*C,X=n[v]*C;e[v]-=G,n[v]-=X,e[g]+=G,n[g]+=X}}}pull(t,e){let{walkers:n,runners:s,shut:r}=this,a=this.L.grid.walk,o=this.L.grid.outside,l=this.L.cellOf(t,e),c=l%Mn,h=l/Mn|0,u=ye.cap;for(let f=-ye.scent;f<=ye.scent;f++)for(let d=-ye.scent;d<=ye.scent;d++){if(!d&&!f)continue;let x=c+d,p=h+f;if(x<0||p<0||x>=Mn||p>=Mn)continue;let m=p*Mn+x,v=n[m]+s[m];if(v<.05||!a[m])continue;let b=(p-Math.sign(f))*Mn+x-Math.sign(d);if(!a[b]||o[m]!==o[b]||r[b]&1)continue;let E=u-n[b]-s[b];if(E<=0)continue;let T=Math.min(1,E/v),I=n[m]*Math.min(T,ye.walker*.1/4*ye.turn),A=s[m]*Math.min(T,ye.runner*.1/4*ye.turn);n[m]-=I,s[m]-=A,n[b]+=I,s[b]+=A}}cull(t,e,n,s){let{walkers:r,runners:a}=this;Ec.length=0;let o=0;return this.around(t,e,n,(l,c)=>{let h=r[l]+a[l];if(h<=0)return;let u=h*Math.min(1,(n+2-c)/4);o+=u,Ec.push(l,u)}),this.take(o,s,ye.share)}strip(t,e,n,s,r,a,o,l=ye.share){let c=this.mass(t,e,n,s,r,a);return this.take(c,o,l)}mass(t,e,n,s,r,a){let{walkers:o,runners:l,cover:c}=this,h=Math.max(1,Math.round(a*2)),u=B3;u.length=0,Ec.length=0;for(let d=.5;d<r;d++)for(let x=0;x<h;x++){let p=x-(h-1)/2,m=this.L.cellOf(t+n*d-s*p,e+s*d+n*p);m<0||(c[m]||u.push(m),c[m]+=1/16)}let f=0;for(let d of u){let x=(o[d]+l[d])*Math.min(1,c[d]);c[d]=0,x>0&&(f+=x,Ec.push(d,x))}return f}take(t,e,n){let{walkers:s,runners:r,toll:a}=this,o=Ec;if(t<=0||e<=0)return 0;let l=Math.min(1,e/t,Math.max(n,1.2/t)),c=0;for(let h=0;h<o.length;h+=2){let u=o[h],f=s[u]+r[u],d=Math.min(f,o[h+1]*l*a);f-d<.05&&(d=f);let x=1-d/f;s[u]*=x,r[u]*=x,c+=f-(s[u]+r[u])}return c}total(){let t=0;for(let e=0;e<ni;e++)t+=this.walkers[e]+this.runners[e];return t}},Ec=[],B3=[];var Zo=160;function a0(i,t,e,n=1){let s=i.L.gateCells[e].spawn,r=s[Math.floor(i.rand()*s.length)],a=Hi[t],o=i.L.GATES[e],l=t==="boss",c=96+Math.min(34,i.L.LINE-Math.max(Math.abs(o.x),Math.abs(o.z))),h=l?o.x+o.d[0]*c:i.L.cellX(r),u=l?o.z+o.d[1]*c:i.L.cellZ(r),f={id:i.nextId++,type:t,x:h,z:u,ry:Math.atan2(-o.d[0],-o.d[1]),hp:a.hp*n,maxHp:a.hp*n,state:"walk",hitT:0,gate:e,t:0};return i.state.foes.push(f),i.ev({t:"foeSpawn",id:f.id,type:t,gate:e,x:h,z:u}),f}function H3(i,t){let e=i.L.cellOf(t.x,t.z),n=e%Zo,s=e/Zo|0,r=i.T[e],a=-1;for(let o=-1;o<=1;o++)for(let l=-1;l<=1;l++){let c=(s+o)*Zo+n+l;if(n+l<0||n+l>=Zo||s+o<0||s+o>=Zo||i.T[c]===65535||l&&o&&(!i.L.grid.walk[e+l]||!i.L.grid.walk[e+o*Zo]))continue;let h=i.T[c]+(l&&o?4:0);h<r&&(r=h,a=c)}return a}function i0(i,t,e){let n=H3(i,t);if(n<0)return-1;let s=i.L.grid.gate[n];if(s<255&&!i.state.gates[s].broken)return s;let r=e.speed*.1;t.type!=="boss"&&i.field.slowT[n]>=i.tick&&(r*=ye.beam+.2);let a=i.L.cellX(n)-t.x,o=i.L.cellZ(n)-t.z,l=Math.hypot(a,o)||1;t.x+=a/l*Math.min(l,r),t.z+=o/l*Math.min(l,r);let c=ta(Math.atan2(a,o)-t.ry);return t.ry=ta(t.ry+Math.sign(c)*Math.min(Math.abs(c),(t.type==="boss"?.8:3)*.1)),-1}var s0=(i,t,e,n,s=1)=>{let r=null,a=e;for(let o of i.state.players){if(o.down||n&&o.y>5)continue;let l=Math.hypot(o.x-t.x,o.z-t.z),c=o.y>5?l*s:l;l<e&&c<a&&(a=c,r=o)}return r},r0=(i,t,e)=>{i.ry=Math.atan2(t-i.x,e-i.z)},G3={brute(i,t,e){let n=Math.hypot(t.x-i.L.TOWER.x,t.z-i.L.TOWER.z)-i.L.TOWER.r,s=s0(i,t,5.5,!0);if(s){t.state="hit",r0(t,s.x,s.z),t.hitT<=0&&(i.hurt(s,e.unit),t.hitT=e.period);return}if(n<4){t.state="hit",t.hitT<=0&&(i.hitTower(e.tower),t.hitT=e.period);return}let r=i0(i,t,e);t.state=r>=0?"hit":"walk",r>=0&&t.hitT<=0&&(i.hitGate(r,e.gate),t.hitT=e.period)},spitter(i,t,e){let n=s0(i,t,e.range,!1,e.airLure),s=i.L.GATES[t.gate],r=!i.state.gates[t.gate].broken&&i.L.grid.outside[i.L.cellOf(t.x,t.z)],a=Math.hypot(s.x-t.x,s.z-t.z),o=Math.hypot(t.x-i.L.TOWER.x,t.z-i.L.TOWER.z),l=n?[n.x,n.z]:r&&a<e.range?[s.x,s.z]:o<e.range?[i.L.TOWER.x,i.L.TOWER.z]:null;!l||Math.hypot(l[0]-t.x,l[1]-t.z)>e.range*.6?i0(i,t,e)<0&&(t.state="walk"):t.state="spit",l&&t.hitT<=0&&(t.state="spit",r0(t,l[0],l[1]),t.hitT=e.period,i.ev({t:"shot",foe:t.id,w:"acid",x:t.x,z:t.z,y:2,tx:l[0],tz:l[1],ft:e.flight}),i.blasts.push({t:e.flight,x:l[0],z:l[1],r:e.splash,w:"acid",dmg:e.unit,air:e.air,gate:r&&a<e.range?t.gate:-1,gateDmg:e.gate,towerDmg:!n&&!r&&o<e.range?e.tower:0}))},boss(i,t,e){let n=i.L,s=Math.hypot(t.x-n.TOWER.x,t.z-n.TOWER.z)-n.TOWER.r;if(t.t+=.1,n.grid.outside[n.cellOf(t.x,t.z)]||n.zones.forEach((o,l)=>{let[c,h,u,f]=o.rect,d=Math.max(c-t.x,0,t.x-u),x=Math.max(h-t.z,0,t.z-f);Math.hypot(d,x)<9&&i.dim(l,.1/e.dimTime)}),!i.state.stats.bossInPlaza&&n.zoneAt(t.x,t.z)===n.CORE_ZONE&&(i.state.stats.bossInPlaza=!0,i.say("bossPlaza")),t.t>e.pack&&(t.t=0,i.shed(t.x,t.z,e.packN)),t.hitT<=0)for(let o of i.state.players)!o.down&&Math.hypot(o.x-t.x,o.z-t.z)<e.reach&&(i.hurt(o,e.unit),t.hitT=e.period,t.state="hit");t.hitT===e.period&&i.ev({t:"blast",x:t.x,z:t.z,r:e.reach,w:"stomp"});let r=e.hurl;if((i.hurlT-=.1)<=0){let o=s0(i,t,r.range,!1,.6);o&&(i.hurlT=r.period,i.ev({t:"shot",foe:t.id,w:"acid",x:t.x,z:t.z,y:9,tx:o.x,tz:o.z,ft:r.flight}),i.blasts.push({t:r.flight,x:o.x,z:o.z,r:r.splash,w:"acid",dmg:r.unit,air:1,gate:-1}))}if(s<6){t.state="hit",r0(t,n.TOWER.x,n.TOWER.z),t.hitT<=0&&(i.hitTower(e.tower),t.hitT=e.period,i.ev({t:"blast",x:t.x,z:t.z,r:e.reach,w:"stomp"}));return}if(t.state==="hit"&&t.hitT>e.period-.6)return;let a=i0(i,t,e);t.state="walk",a>=0&&i.hitGate(a,e.gate)}};function Jx(i){let t=i.state.foes,e=0;for(let n of t)n.hp<=0||(n.hitT=Math.max(0,n.hitT-.1),G3[n.type](i,n,Hi[n.type]),t[e++]=n);t.length=e}function jx(i){let{L:t,state:e,rand:n,field:s}=i,r=t.GATES.length,a=new Array(r).fill(0),o=new Array(r).fill(-9),l=new Float32Array(r),c=null,h=null,u=0;function f(A,y){let M=[...Array(r).keys()].map(z=>({i:z,v:a[z]*3+(o[z]===y-1?2.5:0)+n()*2+(e.gates[z].broken?4:0)})).sort((z,U)=>z.v-U.v).slice(0,A).map(z=>z.i);for(let z of M)a[z]++,o[z]=y;return M}function d(A){let y=Math.min(A,Bn.waves)-1,M=f(Tn.hot[y],A),z=[];for(let[U,g]of[["brute",Tn.brutes],["spitter",Tn.spitters]]){let _=Math.round(g[y]*Math.sqrt(e.difficulty));for(let R=0;R<_;R++)z.push({type:U,gate:M[(R+(U==="brute"?0:1))%M.length],at:4+(Tn.surge-8)*(R+n())/_})}return z.sort((U,g)=>U.at-g.at),{wave:A,hot:M,rate:Tn.rate[y],trickle:Tn.trickle[y],runners:Tn.runners[y],foes:z,t:0,len:Tn.surge}}function x(A,y,M){let z=M?s.runners:s.walkers;for(let U=0;U<6&&y>0;U++){let g=A[Math.floor(n()*A.length)],_=Math.min(y,ye.cap-s.walkers[g]-s.runners[g]);_>0&&(z[g]+=_,y-=_,e.stats.spawned+=_)}return y}i.shed=(A,y,M)=>{let z=[];s.around(A,y,7,U=>{t.grid.walk[U]&&z.push(U)}),z.length&&x(z,M,!0)};function p(){u=0;for(let A of e.gates)A.broken&&(u+=.6/r);for(let A of e.zones)A.dark&&(u+=.8/e.zones.length)}function m(A){if(!A||(A.t+=.1,A.t>A.len))return;let y=Math.max(Tn.mood[1],Tn.mood[0]-u*Tn.mood[2]),M=Tn.swell[0]+Tn.swell[1]*Math.sin(Math.min(1,A.t/A.len)*Math.PI);for(let z=0;z<r;z++){let U=(A.hot.includes(z)?A.rate:A.trickle)*Tn.flow*e.difficulty*M*y*(e.gates[z].broken?Tn.spent:1);l[z]=Math.min(Tn.pendingMax,l[z]+U*.1);let g=Math.sin(A.t*.42+z)>.2?1.65:.12,_=l[z]*Math.min(1,A.runners*g);l[z]=x(t.gateCells[z].spawn,_,!0)+x(t.gateCells[z].spawn,l[z]-_,!1)}for(;A.foes?.length&&A.foes[0].at<=A.t;){let z=A.foes.shift();a0(i,z.type,z.gate)}}function v(A,y){e.phase=A,e.phaseT=0,e.phaseLen=y}function b(){c=h,h=null,e.wave++,v("wave",Bn.wave),e.gates.forEach((A,y)=>{A.hot=c.hot.includes(y)}),i.ev({t:"waveStart",wave:e.wave,hot:[...c.hot]});for(let A of c.hot)i.say("hot",{gate:A})}function E(){let A=-1,y=0;for(let M=0;M<r;M++){let z=t.GATES[M],U=n()*.3;e.gates.forEach((g,_)=>{(t.GATES[_].side===z.side||!1)&&(U+=(g.broken?1:1-g.hp/g.maxHp)*(_===M?1.5:.5))}),t.zones.forEach((g,_)=>{let R=Math.hypot((g.rect[0]+g.rect[2])/2-z.x,(g.rect[1]+g.rect[3])/2-z.z);e.zones[_].dark&&R<110&&(U+=.6*(1-R/110))}),U>A&&(A=U,y=M)}return y}function T(){let A=E(),y=t.GATES[A].side,M=Tn.boss;v("boss",Bn.bossMax),i.boss=a0(i,"boss",A,Math.sqrt(e.difficulty)),e.stats.bossGate=A,e.gates.forEach((z,U)=>{z.hot=t.GATES[U].side===y}),c=null,h=null,i.ev({t:"waveStart",wave:e.wave+1,hot:[A],boss:!0}),i.say("boss",{gate:A,side:y}),I(A,M)}function I(A,y){let M=[...Array(r).keys()].filter(U=>U!==A).sort((U,g)=>a[U]-a[g]||U-g),z=[A,...M.slice(0,y.hot-1)];for(let U of z)a[U]++;c={wave:9,hot:z,rate:y.rate,trickle:y.trickle,runners:y.runners,foes:[],t:0,len:y.every}}return{hotCount:a,step(){e.phaseT+=.1,p();let A=e.phaseLen-e.phaseT,y=e.wave>=Bn.waves;if(e.phase==="boss"){c&&c.t>c.len&&I(e.stats.bossGate,Tn.boss),m(c);return}let M=e.phase==="wave"&&!y?A+Bn.lull:A;if(!h&&!y&&M<=Tn.lead&&(h=d(e.wave+1)),e.phase==="wave"&&y&&M<=Tn.lead&&!h&&(h={wave:9,hot:[],rate:0,trickle:3,runners:0,foes:[],t:0,len:Tn.lead}),m(c),m(h),!(A>0))if(e.phase==="muster")b();else if(e.phase==="wave"){if(i.ev({t:"waveEnd",wave:e.wave}),y){T();return}v("lull",Bn.lull),e.gates.forEach(z=>{z.hot=!1}),Bn.offerAfter.includes(e.wave)&&i.offer(Bn.offerAfter.indexOf(e.wave))}else b()}}}var V3=[0,.09,-.09,.2,-.2],W3=[0,.03,-.03,.07,-.07];function ka(i,t,e,n,s){let r=Math.hypot(n-t,s-e),a=Math.ceil(r/3);for(let o=1;o<a;o++)if(i.grid.solid[i.cellOf(t+(n-t)*o/a,e+(s-e)*o/a)])return!1;return!0}function yf(i,t,e,n,s){let r=null,a=1e9;for(let o of i.state.foes){let l=o.x-t.x,c=o.z-t.z,h=Math.hypot(l,c);h>e+(o.type==="boss"?5:0)||h>=a||Math.abs(ta(Math.atan2(l,c)-t.aim))>n+1/Math.max(3,h)||!s&&!ka(i.L,t.x,t.z,o.x,o.z)||(r=o,a=h)}return r}function Qx(i,t,e,n,s=2){let r=0,a=0,o=1e9;for(let l of V3){let c=Math.sin(t.aim+l),h=Math.cos(t.aim+l);for(let u=s;u<=e&&u<o-4;u+=2.5){let f=t.x+c*u,d=t.z+h*u,x=i.L.cellOf(f,d);if(x<0||!n&&i.L.grid.solid[x])break;if(i.field.walkers[x]+i.field.runners[x]>.6){r=f,a=d,o=u;break}}if(l===0&&o<1e9)break}return o<1e9?[r,a,o]:null}var ia=i=>Math.max(-319,Math.min(319,i)),Ko=(i,t,e,n,s,r=0)=>i.ev({t:"shot",slot:t.slot,w:e,x:t.x,z:t.z,y:t.y,tx:ia(n),tz:ia(s),ft:r});function Ac(i,t,e,n,s=3){let r=Math.sin(e),a=Math.cos(e),{walkers:o,runners:l}=i.field,{solid:c}=i.L.grid,h=-1,u=n;for(let f=s;f<=n;f+=2){let d=i.L.cellOf(t.x+r*f,t.z+a*f);if(d<0||c[d]){u=f-1;break}h<0&&o[d]+l[d]>.6&&(h=f)}for(let f of i.state.foes){let d=f.x-t.x,x=f.z-t.z,p=d*r+x*a;p>s&&p<u&&Math.abs(d*a-x*r)<Hi[f.type].r+1.5&&(h<0||p<h)&&(h=p)}return{at:h,wall:u}}function q3(i,t,e){let n=e.mag/e.use*e.period,s=n+e.change;if((t.busy>0||i.changing)&&(t.clock=(t.clock+.1)%s),t.busy-=.1,i.changing=0,i.ammo>0)for(let r=0;r<e.men;r++)(t.clock-r*e.stagger+s)%s>=n&&(i.changing|=1<<r)}var X3=i=>{let t=0;for(;i;i&=i-1)t++;return t},Y3={anvil(i,t,e,n){if(t.reload>0||t.ammo<1)return 0;let s=yf(i,t,n.range,.1),r=0,a=null;if(s&&(r=Math.atan2(s.x-t.x,s.z-t.z),a=Ac(i,t,r,n.range),a.at<0&&(a=null)),!a)for(let b of W3){r=t.aim+b;let E=Ac(i,t,r,n.range);if(E.at>0&&(!a||E.at<a.at-8)&&(a=E,a.a=r),b===0&&a)break}if(!a)return .2;r=a.a??r;let o=Math.sin(r),l=Math.cos(r),c=Math.min(n.pierce,a.wall-a.at),h=t.x+o*a.at,u=t.z+l*a.at;if(!s&&i.field.mass(h,u,o,l,c,n.half)<n.least)return .2;let f=ia(h+o*c),d=ia(u+l*c),x=n.n*i.up(t,"n"),p=n.foe*i.up(t,"foe"),m=c/Math.max(1,Math.ceil(c/15));i.ev({t:"shot",slot:t.slot,w:"cannon",x:t.x,z:t.z,y:t.y,tx:f,tz:d,ft:0,from:a.at}),i.ev({t:"blast",x:f,z:d,r:n.r,w:"cannon"});let v=i.field.mass(h,u,o,l,c,n.half);if(v>0)for(let b=0;b<c-.1;b+=m){let E=i.field.mass(h+o*b,u+l*b,o,l,m,n.half);i.kill(h+o*(b+m/2),u+l*(b+m/2),m/2,x*E/v,t.slot,"cannon",[h+o*b,u+l*b,o,l,m,n.half])}i.kill(f,d,n.r,n.burst*i.up(t,"n"),t.slot,"cannon");for(let b of i.state.foes){let E=b.x-h,T=b.z-u,I=E*o+T*l,A=Hi[b.type].r;(I>-A&&I<c+A&&Math.abs(E*l-T*o)<A+n.half||Math.hypot(b.x-f,b.z-d)<A+n.r*.6)&&i.hitFoe(b,p,t.slot)}return t.ammo--,t.reload=n.period*i.up(t,"period"),0},rain(i,t,e,n){if(t.reload>0||t.ammo<1||e.ripple)return 0;let[s,r]=tv(t,n),a=1,o=0,l=0;for(let c of i.state.foes)Math.hypot(c.x-s,c.z-r)<14&&Math.hypot(c.x-t.x,c.z-t.z)>n.min&&(a=1e9,o=c.x,l=c.z);return a<1e9&&(i.field.around(s,r,14,(c,h)=>{let u=i.field.walkers[c]+i.field.runners[c],f=u*(1-h/40),d=i.L.cellX(c),x=i.L.cellZ(c);f>a&&Math.hypot(d-t.x,x-t.z)>=n.min&&(a=f,o=d,l=x)}),a<=1||i.field.count(o,l,n.r)<n.least)?.2:(e.ripple={x:o,z:l,n:n.count,every:n.every,t:0,skill:!1},n.period*i.up(t,"period"))},wick(i,t,e,n){let s=t.ammo<1,r=ae.wick.sidearm,a=s?r.range:n.range,o=yf(i,t,a,.6),l=o?[o.x,o.z]:Qx(i,t,a);if(!l)return 0;e.busy=n.period+.1;let c=s?n.men:n.men-X3(t.changing),h=c/n.men*(s?r.n:1),u=s?r.w:n.w;return Ko(i,t,u,l[0],l[1]),o&&i.hitFoe(o,n.foe*h*i.up(t,"foe"),t.slot),i.kill(l[0],l[1],n.r,n.n*h*i.up(t,"n")*(o?.5:1),t.slot,u),s||(t.ammo=Math.max(0,t.ammo-c*n.use)),n.period},owl(i,t,e,n){if(t.hot||t.ammo<1)return 0;let s=yf(i,t,n.range,.35,!0),r=s?[s.x,s.z]:Qx(i,t,n.range,!0,4);if(!r)return 0;Ko(i,t,"gun",r[0],r[1]);let a=n.n*i.up(t,"n")/2,o=Math.sin(t.aim)*4,l=Math.cos(t.aim)*4;return i.kill(r[0],r[1],n.r,a,t.slot,"gun"),i.kill(r[0]+o,r[1]+l,n.r,a,t.slot,"gun"),i.hitFoes(r[0],r[1],2,n.foe*i.up(t,"foe"),t.slot),t.ammo=Math.max(0,t.ammo-n.use),t.heat+=n.heat*i.up(t,"heat"),t.heat>=1&&(t.heat=1,t.hot=!0),n.period}},tv=(i,t)=>{let e=Math.max(t.min,Math.min(t.range,i.aimR));return[i.x+Math.sin(i.aim)*e,i.z+Math.cos(i.aim)*e]};function $3(i,t,e){let n=ae.rain.main,s=Math.hypot(e.x-t.x,e.z-t.z),r=i.rand()*6.283,a=Math.sqrt(i.rand())*(n.spread+n.scatter*i.up(t,"scatter")*s)*(e.skill?ae.rain.ability.wide:1),o=ia(e.x+Math.sin(r)*a),l=ia(e.z+Math.cos(r)*a),c=n.flight+s/n.velocity;Ko(i,t,"rocket",o,l,c),t.ammo--,i.blasts.push({t:c,x:o,z:l,r:n.r*i.up(t,"r")*(e.skill?i.up(t,"ar"):1),n:n.n*i.up(t,"n")*(e.skill?i.up(t,"an"):1),foe:n.foe*i.up(t,"foe")*(e.skill?i.up(t,"an"):1),slot:t.slot,w:"rocket"})}var ev=(i,t)=>{t.gat>0&&(t.gat=0,i.ev({t:"gatling",slot:t.slot,on:!1}))};function _f(i,t){ev(i,t),i.priv[t.slot].ripple=null}function nv(i,t,e){let n=ae[t.kind],s=n.main;if(e.t1-=.1,e.t2-=.1,t.kind==="rain"?t.reload>0?(e.speed<1&&(t.reload-=.1),t.reload<=1e-6&&(t.reload=0,t.spare--,t.ammo=n.load.ammo)):t.ammo<1&&t.spare>0&&(t.reload=s.swap*i.up(t,"period")):t.reload>0&&(t.reload-=.1,t.reload<1e-6&&(t.reload=0)),t.beltT>0?(t.beltT-=.1,t.beltT<=1e-6&&(t.beltT=0,t.spare--,t.belt=n.load.belt)):n.side&&t.belt<n.side.use&&t.spare>0&&(t.beltT=n.side.change),t.kind==="wick"&&q3(t,e,s),e.safe>0){e.ripple=null;return}if(e.ripple){let r=e.ripple;for(r.t-=.1;r.n>0&&t.ammo>0&&r.t<=1e-6;)$3(i,t,r),r.n--,r.t+=r.every;(r.n<=0||t.ammo<1)&&(e.ripple=null)}if(t.gat>0){Z3(i,t,e);return}if(e.t1<=1e-6&&(e.t1=Y3[t.kind](i,t,e,s)||0),n.side&&e.t2<=1e-6&&t.belt>=n.side.use&&t.beltT<=0){let r=n.side,a=.5,o=0,l=0;i.field.around(t.x,t.z,r.range,(c,h)=>{let u=(i.field.walkers[c]+i.field.runners[c])*(1.3-h/r.range);u>a&&(h<10||ka(i.L,t.x,t.z,i.L.cellX(c),i.L.cellZ(c)))&&(a=u,o=i.L.cellX(c),l=i.L.cellZ(c))}),a>.5&&(Ko(i,t,"mg",o,l),i.kill(o,l,r.r,r.n*i.up(t,"side"),t.slot,"mg"),i.hitFoes(o,l,2,r.foe,t.slot),e.t2=r.period,t.belt-=r.use)}if(n.crush&&(e.t3-=.1)<=1e-6&&e.speed>n.crush.speed){let r=n.crush;if(e.t3=r.period,i.field.at(t.x,t.z)+i.field.at(t.x+Math.sin(t.ry)*4,t.z+Math.cos(t.ry)*4)>.3){let a=t.x+Math.sin(t.ry)*2,o=t.z+Math.cos(t.ry)*2;i.kill(a,o,r.r,r.n,t.slot,r.w),i.hitFoes(a,o,r.r,r.foe,t.slot)}}}function Z3(i,t,e){let n=ae.wick.ability;if(t.gat-=.1,e.t1=Math.max(e.t1,0),t.gat<=1e-6){ev(i,t),t.gat=0;return}if(e.t2>1e-6)return;e.t2=n.period,e.sweep+=2.4;let s=t.aim+Math.sin(e.sweep)*n.half,r=Math.sin(s),a=Math.cos(s),o=Ac(i,t,s,n.range);if(o.at<0)return;for(let[c,h]of[[1,.6],[6,.4]])o.at+c<o.wall&&i.kill(t.x+r*(o.at+c),t.z+a*(o.at+c),n.r,n.n*i.up(t,"an")*h,t.slot,n.w);let l=yf(i,t,n.range,n.half);l&&i.hitFoe(l,n.foe,t.slot)}function iv(i,t){let e=ae[t.kind],n=e.ability,s=Math.sin(t.aim),r=Math.cos(t.aim),a=i.priv[t.slot];if(t.kind==="rain"?t.ammo<1||t.reload>0:t.charges<1)return!1;if(t.kind!=="rain"&&t.charges--,t.cd=n.cd*i.up(t,"cd"),t.kind==="anvil"){Ko(i,t,"canister",t.x+s*n.range,t.z+r*n.range);let o=n.n;for(let[l,c]of[[7,5],[18,8],[34,12]])ka(i.L,t.x,t.z,t.x+s*l,t.z+r*l)&&(o-=i.kill(t.x+s*l,t.z+r*l,c,o,t.slot,"canister"));for(let l of i.state.foes){let c=l.x-t.x,h=l.z-t.z;Math.hypot(c,h)<n.range+3&&Math.abs(ta(Math.atan2(c,h)-t.aim))<n.half&&i.hitFoe(l,n.foe,t.slot)}}else if(t.kind==="rain"){let[o,l]=tv(t,e.main),c=Math.hypot(o-t.x,l-t.z);a.ripple={x:o,z:l,n:t.ammo,every:n.every,t:0,skill:!0},i.ev({t:"salvo",slot:t.slot,tx:ia(o),tz:ia(l),r:(e.main.spread+e.main.scatter*i.up(t,"scatter")*c)*n.wide+e.main.r*i.up(t,"r")*i.up(t,"ar"),n:t.ammo,ft:e.main.flight+c/e.main.velocity})}else if(t.kind==="wick")t.gat=n.time*i.up(t,"time"),a.t2=0,a.sweep=0,i.ev({t:"gatling",slot:t.slot,on:!0});else{Ko(i,t,"strike",t.x+s*n.len,t.z+r*n.len,1);for(let o=0;o<n.count;o++){let l=8+(n.len-8)*o/(n.count-1);i.blasts.push({t:.35+o*.1,x:t.x+s*l,z:t.z+r*l,r:n.r,n:n.n/n.count*1.5,foe:n.foe,slot:t.slot,w:"strike"})}}return!0}function sv(i){let t=0,e=i.blasts;for(let n of e){if(n.t-=.1,n.t>0){e[t++]=n;continue}if(i.ev({t:"blast",x:n.x,z:n.z,r:n.r,w:n.w}),n.w==="acid"){for(let s of i.state.players)!s.down&&Math.hypot(s.x-n.x,s.z-n.z)<n.r+1&&i.hurt(s,s.y>5?n.dmg*n.air:n.dmg);n.gate>=0&&i.hitGate(n.gate,n.gateDmg),n.towerDmg&&i.hitTower(n.towerDmg);continue}i.kill(n.x,n.z,n.r,n.n,n.slot,n.w),i.hitFoes(n.x,n.z,n.r*.7,n.foe,n.slot)}e.length=t}var o0=["ammo","spare","belt","charges"],za=(i,t)=>ae[i.kind].load[t]??0;function Rc(i,t=1){for(let e of o0)i[e]=Math.floor(za(i,e)*t+1e-6);i.reload=i.beltT=i.gat=0,i.changing=0}var sa=i=>i.kind==="rain"?(i.ammo+i.spare*za(i,"ammo"))/(za(i,"ammo")*(1+za(i,"spare"))):i.ammo/za(i,"ammo"),Na=i=>o0.every(t=>i[t]>=za(i,t))&&!(i.kind==="rain"&&i.reload>0),l0=(i,t)=>i.depots.findIndex(e=>e.air===(t.kind==="owl")&&Math.hypot(e.x-t.x,e.z-t.z)<e.r),Fa=(i,t)=>t.always?i.tower.hp>0:!i.zones[t.zone].dark;function Jo(i,t){t.depots.forEach((e,n)=>{let s=i.depots[n]??={on:!0,serving:0,waiting:0};s.on=Fa(i,e),s.serving=s.waiting=0});for(let e of xr)i.slots[e]=cc[e];for(let e of i.players)if(e.bot||i.slots[e.kind]--,e.supply){let n=l0(t,e);n>=0&&i.depots[n][e.supply===1?"serving":"waiting"]++}}function rv(i){let{L:t,state:e,lines:n}=i;for(let s of e.players){let r=i.priv[s.slot],a=s.down?-1:l0(t,s),o=t.depots[a];r.sated>=0&&(sa(s)<Kr.again||Math.hypot(t.depots[r.sated].x-s.x,t.depots[r.sated].z-s.z)>Kr.leave)&&(r.sated=-1);let l=a>=0&&Fa(e,o)&&r.speed<Kr.speed&&(r.sated<0&&!Na(s)||s.hp<s.maxHp);r.line>=0&&(r.line!==a||!l)&&(n[r.line].splice(n[r.line].indexOf(s.slot),1),r.line=-1,s.supply=0),l&&r.line<0&&(n[a].push(s.slot),r.line=a,r.part.fill(0))}n.forEach((s,r)=>s.forEach((a,o)=>{let l=e.players[a];l.supply=o<Kr.bays?1:2,l.supply===1&&K3(i,l,i.priv[a],r)}))}function K3(i,t,e,n){if(t.hp=Math.min(t.maxHp,t.hp+t.maxHp*Kr.mend*.1),e.sated>=0)return;let s=t.kind==="rain"&&t.reload>0;o0.forEach((r,a)=>{let o=za(t,r);if(t[r]>=o||s&&r==="ammo")return;e.part[a]+=o/Kr.time*.1;let l=Math.floor(e.part[a]+1e-6);l>0&&(e.part[a]-=l,t[r]=Math.min(o,t[r]+l))}),s&&(t.reload=Math.max(.1/2,t.reload-Kr.rack*.1)),t.belt>0&&(t.beltT=0),Na(t)&&(e.sated=n,t.bot&&i.kinds.reclaim(t))}function av(i){let{state:t,L:e}=i,n=c=>t.players.reduce((h,u)=>h+(u.kind===c),0),s=[],r=(c,h,u)=>{let f=c.kind;i.refit(c,h),i.ev({t:"kind",slot:c.slot,kind:h,was:f,by:u})};function a(c,h){if(h===c.kind)return!0;let u=c.kind;if(n(h)>=cc[h]){let f=t.players.filter(d=>d.bot&&d!==c&&d.kind===h).map(d=>({o:d,v:(d.gate===c.gate?4:0)+(d.down?2:0)+1-sa(d)})).sort((d,x)=>x.v-d.v||d.o.slot-x.o.slot)[0];if(!f)return!1;r(f.o,"wick",c.slot)}if(r(c,h,c.slot),t.phase==="muster"&&cc[u]<t.players.length){let f=t.players.find(d=>d.bot&&d!==c&&d.gate===c.gate&&d.kind==="wick");f&&r(f,u,c.slot)}return!0}let o=c=>c.down||Math.hypot(c.x-e.TOWER.x,c.z-e.TOWER.z)<xs.swapR||e.depots.some(h=>Fa(t,h)&&Math.hypot(h.x-c.x,h.z-c.z)<h.r),l=(c,h,u)=>i.ev({t:"refused",slot:c.slot,kind:h,why:u});return{take:a,refuse:l,ask(c,h){let u=s.findIndex(f=>f.slot===c);u>=0&&s.splice(u,1),s.push({slot:c,kind:h})},step(){for(let{slot:c,kind:h}of s.splice(0)){let u=t.players[c];u.bot||h===u.kind||(o(u)?a(u,h)||l(u,h,"full"):l(u,h,"place"))}},reclaim(c){if(c.kind==="wick"){for(let h of xr)if(n(h)<cc[h]){r(c,h,c.slot);return}}}}}var is=160,J3={anvil:[6,0],wick:[9,5],rain:[58,2],owl:[22,5]},j3=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];function ov(i,t){let{L:e,state:n,field:s,rand:r}=i,a=e.GATES,o=([g,_])=>g+(_-g)*Math.max(0,Math.min(1,(t-.5)*2)),l={out:new Float32Array(10),inn:new Float32Array(10),need:new Float32Array(10),hands:new Float32Array(10),away:new Float32Array(10),zhands:new Float32Array(e.zones.length),core:0},c=new Float32Array(1600),h=new Int32Array(e.zones.length).fill(-1),u=[],f=a.map(g=>e.MID.reduce((_,R)=>Math.hypot(R[0]-g.x,R[1]-g.z)<Math.hypot(_[0]-g.x,_[1]-g.z)?R:_)),d=[];for(let g=-30;g<=30;g++)for(let _=-30;_<=30;_++){let R=Math.hypot(_,g)*4;R<=120&&d.push([_,g,R])}d.sort((g,_)=>g[2]-_[2]||g[1]-_[1]||g[0]-_[0]);let x=()=>({task:{type:"gate",i:0},nextT:0,cmd:{mx:0,mz:0,ax:0,az:0,ability:!1,run:!1,ping:0,pick:0},tx:0,tz:0,tn:0,back:!1,post:0}),p=n.players.map(g=>{let _=x();return _.task.i=_.post=g.gate,_.nextT=Math.floor(r()*20),_}),m=Int8Array.from({length:1600},(g,_)=>{let R=-1,C=75;return a.forEach((G,X)=>{let D=Math.hypot(G.x-(_%40*16-312),G.z-((_/40|0)*16-312));D<C&&(C=D,R=X)}),R}),v=()=>(r()+r()+r()-1.5)*1.15;function b(){c.fill(0);let{walkers:g,runners:_}=s;for(let R of s.route.order){let C=g[R]+_[R];C>.2&&(c[((R/is|0)>>2)*40+(R%is>>2)]+=C)}l.zhands.fill(0);for(let R of n.players)!R.down&&R.bot&&p[R.slot].task.type==="hold"&&l.zhands[p[R.slot].task.i]++;l.away.fill(0);for(let R of n.players)!R.down&&R.bot&&p[R.slot].task.type==="supply"&&l.away[p[R.slot].post]++;l.hands.fill(0);for(let R of n.players)if(!R.down){let C=p[R.slot].task,G=R.bot?C.type==="gate"?C.i:-1:a.findIndex(X=>Math.hypot(X.x-R.x,X.z-R.z)<60);G>=0&&l.hands[G]++}for(a.forEach((R,C)=>{let G=S=>s.count(R.x+R.d[0]*S,R.z+R.d[1]*S,14);l.out[C]=G(14)+G(40)*.6,l.inn[C]=G(-16)+G(-46)+(n.gates[C].broken?s.count(f[C][0],f[C][1],26)*.7:0);let X=0;for(let S of n.foes)Math.hypot(S.x-R.x,S.z-R.z)<70&&(X+=S.type==="boss"?150:25);let D=n.gates[C];l.need[C]=l.out[C]*.4+l.inn[C]*1.1+X+(D.broken?i.calm?80:45:(1-D.hp/D.maxHp)*90)+(D.hot?25:0)}),l.core=n.zones[e.CORE_ZONE].crowd;u.length&&u[0].t<i.tick;)u.shift()}function E(g,_){let R=e.depots[_],C=Math.hypot(R.x-g.x,R.z-g.z);if(g.kind!=="owl"){let D=e.cellOf(g.x,g.z),S=n0(e,R.x,R.z)[D];S<65535&&(C=Math.max(C,S*Zx))}let G=0;for(let D of n.players)D!==g&&D.bot&&!D.down&&p[D.slot].task.type==="supply"&&p[D.slot].task.i===_&&G++;let X=n.depots[_];return C/ae[g.kind].speed+Math.max(0,Math.max(G,X.serving+X.waiting)-2)*4+Math.min(40,s.count(R.x,R.z,14)*.6)}function T(g){let _=-1,R=1e9;return e.depots.forEach((C,G)=>{if(C.air!==(g.kind==="owl")||!Fa(n,C))return;let X=E(g,G);X<R&&(R=X,_=G)}),_}function I(g,_){if(Na(g))return!1;let R=sa(g),C=_.post,G=Gi.go*(g.kind==="rain"?.55:1),X=_.task.type==="boss",D=i.calm||n.phase==="muster"||!n.gates[C].hot&&l.out[C]<25&&l.inn[C]<10;if(g.kind==="rain"&&g.reload>0&&R>Gi.low||R>=Gi.low&&X)return!1;let S=i.boss?o(Gi.eve):Gi.top;if(R>=G&&!(D&&(R<S||!g.charges&&ae[g.kind].load.charges)))return!1;if(X||n.gates[C].broken)return!0;if(l.away[C]>0)return!1;for(let w of n.players)if(w!==g&&w.bot&&!w.down&&p[w.slot].post===C&&p[w.slot].task.type!=="boss"&&sa(w)<Math.min(R-.05,Gi.go))return!1;return!0}function A(g,_){if(_.task.type==="gate"&&(_.post=_.task.i),_.task.type==="supply"?!Na(g):I(g,_)){let H=T(g);if(H>=0){_.task.type==="relight"&&(h[_.task.i]=-1),_.task.type!=="supply"&&l.away[_.post]++,_.task={type:"supply",i:H};return}}let R=ae[g.kind],C=i.boss,G=Math.hypot(g.x-e.TOWER.x,g.z-e.TOWER.z);if(_.task.type==="relight"&&(h[_.task.i]=-1),n.phase==="boss"&&C&&(n.phaseT>Bn.hush*.6||g.kind==="rain")){let H=Math.hypot(g.x-C.x,g.z-C.z);if(g.slot*7%30/30<o(Gi.rally)||H<60){_.task={type:"boss",i:0};return}}let X=0;for(let H of n.players)!H.down&&H!==g&&Math.hypot(H.x-e.TOWER.x,H.z-e.TOWER.z)<G&&X++;if(g.kind!=="rain"&&l.core>25&&X<3+l.core/14){_.task={type:"tower",i:0};return}let D=-1e9,S=g.gate,w=R.speed/8;for(let H=0;H<a.length;H++){let F=a[H],$=Math.hypot(g.x-F.x,g.z-F.z),O=_.task.type==="gate"&&_.task.i===H,Y=l.hands[H]-(O?1:0),q=l.need[H]/(1+Y*.8)-$*.2/w+(O?24:0)+(H===g.gate?42-(t-.5)*56:0)+v()*12;for(let Z of u)Z.gate===H&&(q+=40);Y<1&&H===g.gate&&(q+=25),q>D&&(D=q,S=H)}let P=i.calm,k=-1;for(let H=0;H<e.zones.length;H++){let F=n.zones[H],$=e.zones[H];if($.ring===2||F.crowd<20||F.dark&&!P&&F.crowd>120||F.dark&&F.crowd>260)continue;let O=_.task.type==="hold"&&_.task.i===H,Y=l.zhands[H]-(O?1:0),q=(F.dark?P?140:45:75)*Math.min(1.6,.5+F.crowd/vn.crowd)/(1+Y*.7)-Math.hypot(g.x-$.relay[0],g.z-$.relay[1])*.25/w+(O?20:0)+v()*10;q>D&&(D=q,k=H)}let B=P?vn.lullMax*1.5:vn.relightMax;if(R.relay&&(P||l.need[S]<70))for(let H=0,F=P?g.kind==="wick"?190:110:130*R.relay*t;H<e.zones.length;H++){let $=n.zones[H];if(!$.dark||$.crowd>B||h[H]>=0)continue;let O=e.zones[H].relay;if(C&&Math.hypot(C.x-O[0],C.z-O[1])<60)continue;let Y=Math.hypot(g.x-O[0],g.z-O[1]);Y<F&&(F=Y,_.task={type:"relight",i:H},h[H]=g.slot),_.task.type==="relight"&&_.task.i!==H&&h[H]===g.slot&&(h[H]=-1)}_.task.type==="relight"&&h[_.task.i]===g.slot||(_.task=k>=0?{type:"hold",i:k}:{type:"gate",i:S})}function y(g,_){let R=_.task,C=g.slot%2?1:-1,[G,X]=J3[g.kind];if(R.type==="supply"){let P=e.depots[R.i];return[P.x,P.z]}if(R.type==="relight"){let P=e.zones[R.i].relay;return[P[0],P[1]]}if(R.type==="hold"){let P=e.zones[R.i].relay,k=Math.hypot(P[0],P[1])||1,B={anvil:3,wick:5,rain:70,owl:15}[g.kind],H=(g.slot%5-2)*2.5;return[P[0]-P[0]/k*B+P[1]/k*H,P[1]-P[1]/k*B-P[0]/k*H]}if(R.type==="boss"){let P=i.boss,k=Math.atan2(e.TOWER.x-P.x,e.TOWER.z-P.z)+(g.slot%7-3)*.3,B={anvil:60,wick:46,rain:105,owl:72}[g.kind];return[P.x+Math.sin(k)*B,P.z+Math.cos(k)*B]}if(R.type==="tower"){let P=g.slot*2.4;return[e.TOWER.x+Math.sin(P)*27,e.TOWER.z+Math.cos(P)*27]}let D=a[R.i];if(n.gates[R.i].broken&&l.inn[R.i]>(i.calm?120:35)+22*l.hands[R.i]&&g.kind!=="owl"){let P=f[R.i];return[P[0]-D.d[0]*(4+G*.5)-D.d[1]*X*C*.8,P[1]-D.d[1]*(4+G*.5)-D.d[0]*X*C*.8]}if(g.kind==="rain"&&g.reload<=0&&n.gates[R.i].hp<n.gates[R.i].maxHp&&l.out[R.i]<60)return[D.x-D.d[0]*13+D.d[1]*X*C,D.z-D.d[1]*13+D.d[0]*X*C];let w=g.kind==="anvil"?(g.slot%3?5:0)*C:X*C;return[D.x-D.d[0]*G+D.d[1]*w,D.z-D.d[1]*G+D.d[0]*w]}function M(g,_,R){R.mx=R.mz=0,R.run=!1;let C=_.task.type==="supply",[G,X]=y(g,_),D=C?5.5:2,S=H=>_.back?H>15:C?H>14:H>(_.tn>0?75:35);if(g.kind!=="owl"){let H=s.count(g.x,g.z,7),F=g.hp/g.maxHp,$={anvil:110,wick:34,rain:12}[g.kind]*(.4+F)*o(Gi.nerve);F<(t>.7?.35:.2)?_.back=!0:F>.75&&(_.back=!1),(_.back||H>$)&&(G=e.TOWER.x,X=e.TOWER.z+18,_.back||(D=0))}else{let H=n.foes.find(Y=>Y.type==="spitter"&&Math.hypot(Y.x-g.x,Y.z-g.z)<26);g.hp/g.maxHp<.35?_.back=!0:g.hp/g.maxHp>.8&&(_.back=!1),_.back?(G=e.depots[5].x,X=e.depots[5].z):H&&t>.7&&(G=g.x*2-H.x,X=g.z*2-H.z);let F=G-g.x,$=X-g.z,O=Math.hypot(F,$);if(R.run=S(O),O>(C?5:3)){let Y=Math.min(1,O/10)/O;R.mx=F*Y,R.mz=$*Y}return}let w=G-g.x,P=X-g.z,k=Math.hypot(w,P);if(k<D||g.kind==="rain"&&g.reload>0&&!_.back&&D&&!C)return;if(R.run=S(k),k>14||!ka(e,g.x,g.z,G,X)){let H=n0(e,G,X),F=e.cellOf(g.x,g.z),$=F%is,O=F/is|0,Y=H[F],q=-1;for(let[Z,rt]of j3){let J=(O+rt)*is+$+Z;H[J]<Y&&(!Z||!rt||e.grid.nav[F+Z]&&e.grid.nav[F+rt*is])&&(Y=H[J],q=J)}if(q>=0)w=e.cellX(q)-g.x,P=e.cellZ(q)-g.z;else if(!e.grid.nav[F]){let Z=1e9;s.around(g.x,g.z,9,(rt,J)=>{e.grid.nav[rt]&&J<Z&&(Z=J,w=e.cellX(rt)-g.x,P=e.cellZ(rt)-g.z)})}k=Math.hypot(w,P)||1,R.mx=w/k,R.mz=P/k;return}let B=Math.min(1,k/5)/k;R.mx=w*B,R.mz=P*B}function z(g,_){let R=ae[g.kind],C=R.main,{walkers:G,runners:X}=s,D=C.range,S=g.kind==="owl",w=0,P=0,k=0,B=0;for(let H of n.foes){let F=Math.hypot(H.x-g.x,H.z-g.z),$={anvil:H.type==="spitter"?6:16,wick:26,rain:H.type==="brute"?12:26,owl:H.type==="spitter"?26:12}[g.kind]+(H.type==="boss"?30:0);if(F>C.range||C.min&&F<C.min)continue;let O=$*(1.2-.5*F/C.range);O>w&&(g.kind==="rain"||S||ka(e,g.x,g.z,H.x,H.z))&&(w=O,P=H.x,k=H.z,B=12)}if(g.kind==="anvil"){let H=a[_.post],F=Math.atan2(H.d[0],H.d[1]),$=_.task.type==="gate",O=r();for(let Y=0;Y<28;Y++){let q=$?F+(Y+O-14)*.085:(Y+O)/28*Math.PI*2,Z=Ac(i,g,q,C.range);if(Z.at<0)continue;let rt=Math.sin(q),J=Math.cos(q),ot=s.mass(g.x+rt*Z.at,g.z+J*Z.at,rt,J,Math.min(C.pierce,Z.wall-Z.at),C.half),xt=Math.min(ot,60)*.5*(1.3-.5*Z.at/C.range);xt>w&&(w=xt,P=g.x+rt*(Z.at+4),k=g.z+J*(Z.at+4),B=Math.max(1,ot))}}else if(g.kind==="rain"){let H=-1,F=0,$=_.task.type==="gate"?_.task.i:-1;for(let O=0;O<1600;O++){let Y=c[O];if(Y<6)continue;let q=O%40*16-312,Z=(O/40|0)*16-312,rt=Math.hypot(q-g.x,Z-g.z);if(rt<C.min+6||rt>C.range)continue;let J=m[O],ot=Math.min(Y,110)*.4*(1.15-rt/600)*(Math.max(Math.abs(q),Math.abs(Z))<184?1.5:1)*(J<0?1:(J===$?1.35:1)+Math.min(1,l.need[J]/200))*(.8+.4*r());ot>w&&(w=ot,H=O,F=Y)}if(H>=0){let O=0;for(let Y=0;Y<4;Y++)for(let q=0;q<4;q++){let Z=((H/40|0)*4+Y)*is+H%40*4+q,rt=G[Z]+X[Z];rt>O&&(O=rt,P=e.cellX(Z),k=e.cellZ(Z))}B=F}}else{let H=g.kind==="wick"&&g.ammo<1?R.sidearm.range:D,F=e.cellOf(g.x,g.z),$=F%is,O=F/is|0;for(let[Y,q,Z]of d){if(Z>H)break;let rt=$+Y,J=O+q;if(rt<0||J<0||rt>=is||J>=is)continue;let ot=J*is+rt,xt=G[ot]+X[ot];if(xt<.8)continue;let st=xt*(1.5-Z/H)*(.75+.5*r());st>w&&(S||ka(e,g.x,g.z,e.cellX(ot),e.cellZ(ot)))&&(w=st,P=e.cellX(ot),k=e.cellZ(ot),B=xt)}}if(_.tn=B,B>0){let H=o(Gi.error)*(g.kind==="rain"?1.4:.6);_.tx=P+v()*H,_.tz=k+v()*H}}function U(g,_){if(g.cd>0||g.gat>0||(g.kind==="rain"?g.ammo<6||g.reload>0:g.charges<1)||!_.tn||r()>.12+(t-.5)*.6)return!1;let R=s.count(_.tx,_.tz,12),C=Math.hypot(_.tx-g.x,_.tz-g.z),G=.9;if(Math.abs(Math.atan2(Math.sin(Math.atan2(_.tx-g.x,_.tz-g.z)-g.aim),Math.cos(Math.atan2(_.tx-g.x,_.tz-g.z)-g.aim)))>.35)return!1;let D=n.foes.some(S=>S.hp>300&&Math.hypot(S.x-_.tx,S.z-_.tz)<10);return g.kind==="anvil"?C<40&&s.count(g.x+Math.sin(g.aim)*24,g.z+Math.cos(g.aim)*24,14)>70*G||D&&C<45:g.kind==="rain"?R>95*G||D:g.kind==="wick"?C<60&&s.count(_.tx,_.tz,14)>55*G:s.count(g.x+Math.sin(g.aim)*34,g.z+Math.cos(g.aim)*34,18)>52*G||D&&C<55}return{intel:l,step(){i.tick%5===1&&b()},reset(g){let _=Object.assign(p[g.slot],x());_.task.i=_.post=g.gate},job:g=>p[g.slot].task,heard(g,_){if(_!==1)return;let R=0,C=1e9;a.forEach((G,X)=>{let D=Math.hypot(G.x-g.x,G.z-g.z);D<C&&(C=D,R=X)}),u.push({gate:R,t:i.tick+200})},cmd(g){let _=p[g.slot],R=_.cmd;if(R.ability=!1,R.pick=0,g.down)return _.back=!1,_.task.type==="supply"&&(_.task={type:"gate",i:_.post}),R;if(g.offer>=0&&i.priv[g.slot].offerT<.5&&(R.pick=r()<.5?1:2),_.task.type==="supply"&&(Na(g)||!Fa(n,e.depots[_.task.i]))&&(_.nextT=i.tick),i.tick>=_.nextT&&(A(g,_),_.nextT=i.tick+Math.round((1+(1.2-t)*3)*(.8+r()*.4)/.1)),(i.tick+g.slot)%3===0&&M(g,_,R),(i.tick+g.slot*3)%Math.round(o(Gi.think))===0&&z(g,_),_.tn>0)R.ax=_.tx-g.x,R.az=_.tz-g.z,(i.tick+g.slot)%5===0&&!R.run&&(R.ability=U(g,_));else{let C=a[_.task.type==="gate"?_.task.i:g.gate];R.ax=C.d[0]*30,R.az=C.d[1]*30}return R}}}var bf=["Ash","Birch","Cedar","Dune","Ember","Flint","Gale","Heron","Iris","Jade","Kite","Lark","Moss","Nettle","Onyx","Pike","Quill","Reed","Sable","Thorn","Umber","Vale","Wren","Yarrow","Zinc","Brook","Clover","Drift","Fern","Slate"];function Q3(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Mf=()=>({mx:0,mz:0,ax:0,az:0,ability:!1,run:!1,ping:0,pick:0});function c0({seed:i=1,players:t=30,difficulty:e=1,botSkill:n=Gi.skillNormal}={}){let s=Q3(i),r=new xf(_t),a=vf(_t),o={tick:0,time:0,phase:"muster",wave:0,phaseT:0,phaseLen:Bn.muster,seed:i,difficulty:e,field:{walkers:r.walkers,runners:r.runners,flow:null,flowVersion:0},zones:_t.zones.map(()=>({light:1,dark:!1,relayProgress:0,crowd:0})),gates:_t.GATES.map(()=>({hp:Kn.hp,maxHp:Kn.hp,broken:!1,hot:!1})),tower:{hp:Uu,maxHp:Uu,beam:0},players:[],foes:[],depots:[],slots:{},flares:[],stats:{spawned:0,killed:0,alive:0,gatesBroken:0,gatesRebuilt:0,zonesLost:0,zonesLit:0,foesKilled:0,deaths:0,repaired:0,bossGate:-1,bossInPlaza:!1,bossHurt:0}},l={L:_t,T:a,state:o,field:r,rand:s,tick:0,events:[],blasts:[],priv:[],lines:_t.depots.map(()=>[]),nextId:1,hold:new Float32Array(_t.zones.length),hurlT:0,calm:!1,done:!1};l.ev=g=>{l.events.push(g)},l.say=(g,_={})=>{let R=g+(_.gate??"")+"/"+(_.zone??"");(c.get(R)??-1e9)>l.tick-100||(c.set(R,l.tick),l.ev({t:"callout",code:g,..._}))};let c=new Map;l.up=(g,_)=>{let R=g.upgrades,C=1;return R[0]>=0&&(C*=Jr[g.kind][0][R[0]][_]??1),R[1]>=0&&(C*=Jr[g.kind][1][R[1]][_]??1),C};let h=(g,_)=>{let R=g.offer;if(R<0||_!==0&&_!==1)return;g.upgrades[R]=_,g.offer=-1;let C=ae[g.kind].hp*l.up(g,"hp");g.hp+=C-g.maxHp,g.maxHp=C};l.offer=g=>{for(let _ of o.players)_.offer=g,l.priv[_.slot].offerT=_.bot?2+s()*6:Bn.offerTime,l.ev({t:"offer",slot:_.slot,pick:g,options:Jr[_.kind][g].map(R=>R.id)})},l.kill=(g,_,R,C,G,X,D=null)=>{let S=D?r.strip(...D,C):r.cull(g,_,R,C);if(S<=0)return 0;o.stats.killed+=S;let w=o.players[G];return w&&(w.kills+=S,w.score+=S),S>.05&&l.ev({t:"kills",x:g,z:_,r:R,n:S,slot:G,w:X}),S},l.hitFoe=(g,_,R)=>{if(g.hp<=0)return;if(g.type==="boss"){let X=0;for(let D of o.zones)X+=D.dark;_*=(1-Hi.boss.gloom*X/o.zones.length)*(o.stats.bossInPlaza?Hi.boss.shell:1)}let C=Math.min(g.hp,_);g.hp-=C;let G=o.players[R];G&&(G.score+=C*Ou.foe,G.foeDmg+=C),g.type==="boss"&&(o.stats.bossHurt+=C),g.hp<=0&&(G&&G.elites++,o.stats.foesKilled++,l.ev({t:"foeDie",id:g.id,type:g.type,x:g.x,z:g.z,slot:R}))},l.hitFoes=(g,_,R,C,G)=>{for(let X of o.foes)Math.hypot(X.x-g,X.z-_)<R+Hi[X.type].r&&l.hitFoe(X,C,G)},l.hurt=(g,_)=>{g.down||_<=0||(g.hp-=_,l.priv[g.slot].hurtT=l.tick,g.hp<=0&&(g.hp=0,g.down=!0,g.respawnT=xs.time,g.heat=0,g.supply=0,g.run=!1,g.deaths++,_f(l,g),o.stats.deaths++,l.ev({t:"playerDown",slot:g.slot,x:g.x,z:g.z})))},l.hitGate=(g,_)=>{let R=o.gates[g];if(R.broken||_<=0)return;let C=R.hp;_=Math.min(_,C),R.hp=C-_,(l.tick%10===0||_>20)&&l.ev({t:"gateHit",gate:g,dmg:_,hp:R.hp}),C>R.maxHp*Kn.low&&R.hp<=R.maxHp*Kn.low&&l.say("gateLow",{gate:g}),R.hp<=0&&(R.hp=0,R.broken=!0,u(g,!1),o.stats.gatesBroken++,l.ev({t:"gateBreak",gate:g,x:_t.GATES[g].x,z:_t.GATES[g].z}),l.say("gateBroken",{gate:g}))},l.hitTower=g=>{let _=o.tower,R=_.hp/_.maxHp;_.hp=Math.max(0,_.hp-g);let C=_.hp/_.maxHp;R>.5&&C<=.5&&l.say("towerHalf"),R>.2&&C<=.2&&l.say("towerLow")},l.dim=(g,_)=>{let R=o.zones[g];return R.dark||(R.light-=_,l.hold[g]>0&&(R.light=Math.max(.1,R.light)),R.light>0)?!1:(R.light=0,R.dark=!0,l.hold[g]=vn.hold+.5,R.relayProgress=0,o.stats.zonesLost++,l.ev({t:"zoneDark",zone:g}),l.say("zoneLost",{zone:g}),l.stale=!0,!0)};let u=(g,_)=>{for(let R of _t.gateCells[g].wall)r.shut[R]=_?r.shut[R]|1:r.shut[R]&-2},f=(g,_,R,C)=>{g.x=_,g.z=R,g.y=ae[g.kind].y,g.ry=g.aim=C},d=g=>{let _=l.priv[g.slot];g.heat=0,g.hot=!1,g.stamina=1,g.winded=g.run=!1,_.t1=_.t2=_.t3=_.busy=_.safe=0,_.clock=ae.wick.main.men-.99,_.ripple=null};l.refit=(g,_)=>{let R=g.down?0:g.hp/g.maxHp,C=g.down?1:sa(g);_f(l,g),g.kind=_,g.maxHp=ae[_].hp*l.up(g,"hp"),g.hp=g.maxHp*R,g.y=ae[_].y,g.cd=ae[_].ability.cd/2,Rc(g,C),d(g),_!=="owl"&&!_t.unitFree(g.x,g.z,ae[_].r)&&x(g)};let x=g=>{let _=g.slot/t*Math.PI*2;f(g,_t.TOWER.x+Math.sin(_)*xs.ring,_t.TOWER.z+Math.cos(_)*xs.ring,_)};for(let g=0;g<t;g++){let _=Math.floor(g/3)%_t.GATES.length,R=To[_%To.length][g%3],C=ae[R].hp,G={slot:g,kind:R,x:0,z:0,y:0,ry:0,aim:0,aimR:30,hp:C,maxHp:C,down:!1,respawnT:0,cd:0,heat:0,hot:!1,ammo:0,spare:0,belt:0,charges:0,reload:0,beltT:0,gat:0,changing:0,supply:0,stamina:1,winded:!1,run:!1,bot:!0,name:bf[g%bf.length],gate:_,kills:0,score:0,foeDmg:0,elites:0,deaths:0,upgrades:[-1,-1],offer:-1};l.priv[g]={cmd:Mf(),t1:0,t2:0,t3:0,hurtT:-999,offerT:0,pingT:0,tap:!1,speed:0,safe:0,busy:0,clock:0,sweep:0,ripple:null,line:-1,sated:-1,part:new Float32Array(4)},o.players.push(G),Rc(G),d(G);let X=_t.GATES[_],D=lp.behind+lp.gap*(g%3),S=X.x-X.d[0]*D,w=X.z-X.d[1]*D;_t.unitFree(S,w,ae[R].r)?f(G,S,w,Math.atan2(X.d[0],X.d[1])):x(G)}for(let g=0;g<_t.GATES.length;g++)u(g,!0);let p=()=>{r.reroute(o.zones.map(g=>g.dark)),o.field.flow=r.flow,o.field.flowVersion=r.version,l.stale=!1};p(),l.kinds=av(l),Jo(o,_t);let m=jx(l),v=l.bots=ov(l,n);function b(g){let _=l.priv[g.slot],R=ae[g.kind],C=g.bot?v.cmd(g):_.cmd;if(g.offer>=0&&(_.offerT-=.1,C.pick===1||C.pick===2?h(g,C.pick-1):_.offerT<=0&&h(g,s()<.5?0:1)),C.ping>=1&&C.ping<=4&&l.tick>_.pingT&&(_.pingT=l.tick+15,l.ev({t:"ping",slot:g.slot,kind:C.ping|0,x:g.x,z:g.z}),v.heard(g,C.ping|0)),g.bot||(C.ping=0,C.pick=0),g.down){g.respawnT-=.1,g.respawnT<=0&&(g.down=!1,g.respawnT=0,g.bot&&l.kinds.reclaim(g),g.hp=g.maxHp,Rc(g),d(g),x(g),l.ev({t:"playerUp",slot:g.slot,x:g.x,z:g.z})),_.tap=!1;return}let{x:G,z:X}=g;if(Object.assign(g,Uo(g,C,.1,_t)),_.speed=Math.hypot(g.x-G,g.z-X)/.1,_.safe=g.run?Sa.holster:Math.max(0,_.safe-.1),g.cd=Math.max(0,g.cd-.1),g.kind==="owl"&&(g.heat=Math.max(0,g.heat-R.cool*.1),g.hot&&g.heat<R.reset&&(g.hot=!1)),(C.ability||_.tap)&&g.cd<=0&&_.safe<=1e-6&&g.gat<=0&&iv(l,g),(_.safe<=1e-6||g.run)&&(_.tap=!1),nv(l,g,_),g.kind!=="owl"){let D=0;r.around(g.x,g.z,4,(S,w)=>{D+=(r.walkers[S]+r.runners[S])*(w<2.9?1:.25)}),D>.3&&l.hurt(g,Math.min(ye.biteMax,D*ye.bite)*.1)}l.tick-_.hurtT>cp.after/.1&&(g.hp=Math.min(g.maxHp,g.hp+g.maxHp*cp.rate*.1))}function E(){let g=l.calm;for(let _=0;_<o.gates.length;_++){let R=o.gates[_],C=_t.GATES[_],G=_t.gateCells[_];if(!R.broken){let S=0;for(let w of G.front)S+=r.walkers[w]+r.runners[w];S>.5&&l.hitGate(_,S*ye.gnaw*r.ebb*.1)}if(R.hp>=R.maxHp)continue;let X=0;for(let S of o.players){let w=ae[S.kind];if(S.down||!w.repair||Math.hypot(S.x-C.x,S.z-C.z)>Kn.repairRange)continue;let P=R.broken||o.phase==="lull"||o.phase==="muster"||!R.hot,k=P||S.kind==="wick"?w.repair*l.up(S,"repair"):0;X+=k,S.score+=k*Kn.repair*.1*Ou.repair}if(!X||R.broken&&(r.count(C.x-C.d[0]*5,C.z-C.d[1]*5,Kn.clearR)>(g?Kn.lullClearN:Kn.clearN)||o.foes.some(S=>Math.hypot(S.x-C.x,S.z-C.z)<14)))continue;let D=Math.min(R.maxHp-R.hp,X*(R.broken?Kn.rebuild:Kn.repair)*(g?Kn.lull:1)*.1);R.hp+=D,o.stats.repaired+=D,R.broken&&R.hp>=R.maxHp*Kn.sealAt&&(R.broken=!1,u(_,!0),o.stats.gatesRebuilt++,l.ev({t:"gateRepaired",gate:_}))}}let T=new Float32Array(256),I=new Float32Array(o.zones.length);function A(){let _=.1*5;if(l.tick%5)return;let R=l.calm,C=R?vn.lullMax:vn.relightMax;T.fill(0);let{walkers:G,runners:X}=r,D=_t.grid.zone,S=_t.grid.outside;for(let w of r.route.order)if(!S[w]){let P=G[w]+X[w];P>0&&(T[D[w]]+=P)}o.zones.forEach((w,P)=>{l.hold[P]=Math.max(0,l.hold[P]-_);let k=_t.zones[P],B=k.ring===2?vn.crowdCore:vn.crowd,H=w.crowd=T[P];if(I[P]=H>1?r.count(k.relay[0],k.relay[1],vn.relayR):0,!w.dark){let O=Math.max(H/B,I[P]/vn.relayCrowd);O>=1?l.dim(P,_*(R?vn.lullFall:1)/vn.fall*Math.min(2,O)):O<vn.calm&&(w.light=Math.min(1,w.light+_/vn.recover));return}let F=0,$=[];if(H<=C)for(let O of o.players){let Y=ae[O.kind];!O.down&&Y.relay&&Math.hypot(O.x-k.relay[0],O.z-k.relay[1])<vn.relightR&&(F+=Y.relay*l.up(O,"relay"),$.push(O))}if(w.relayProgress=Math.max(0,Math.min(1,w.relayProgress+(F?Math.min(3,F)*(R?vn.lull:1)*_/vn.relight:-_/6))),w.relayProgress>=1&&l.hold[P]<=0){w.dark=!1,l.hold[P]=vn.hold,w.light=1,w.relayProgress=0,o.stats.zonesLit++,l.stale=!0;for(let O of $)O.score+=Ou.relight/$.length;l.ev({t:"zoneLit",zone:P,slot:$[0].slot})}})}function y(){let g=o;l.tick=++g.tick,g.time=g.tick*.1;let _=g.tower.beam;if(g.tower.beam=(_+Math.PI*2*.1/ye.beamPeriod)%(Math.PI*2),l.done){g.phaseT+=.1;for(let C of g.players)C.down||Object.assign(C,Uo(C,C.bot?Mf():l.priv[C.slot].cmd,.1,_t));return}r.sweep(_,_+Math.PI*2*.1/ye.beamPeriod,g.tick),m.step(),l.calm=g.phase==="lull"||g.phase==="boss"&&g.phaseT<Bn.hush,r.toll=(l.calm?ye.lullToll:1)*(1+ye.glare*g.zones.reduce((C,G)=>C+G.dark,0)/g.zones.length),r.ebb=l.calm?ye.ebb:1,z(),l.kinds.step(),v.step();for(let C of g.players)b(C);rv(l),sv(l),Jx(l),l.stale&&p(),r.step(g.tick);for(let C of g.players)!C.down&&C.kind!=="owl"&&r.pull(C.x,C.z);E(),A();let R=0;for(let C of r.foot)R+=r.walkers[C]+r.runners[C];R>.5&&l.hitTower(R*ye.tower*.1),g.phase==="boss"&&g.phaseT>Bn.bossMax&&l.hitTower(Uu*Bn.burn*.1),Jo(g,_t),g.stats.alive=g.stats.spawned-g.stats.killed,g.tower.hp<=0?U("lost"):g.phase==="boss"&&l.boss&&l.boss.hp<=0&&U("dawn")}let M=[];function z(){for(let g of M)r.shut[g]&=-3;M=[];for(let g of o.players)g.kind==="anvil"&&!g.down&&r.around(g.x,g.z,ae.anvil.block-2,_=>{r.shut[_]|=2,M.push(_)})}let U=g=>{o.phase=g,o.phaseT=0,o.phaseLen=0,l.done=!0;for(let _ of o.gates)_.hot=!1;for(let _ of o.players)_f(l,_),_.supply=0;Jo(o,_t),l.ev({t:g})};return{state:o,step:y,drainEvents(){let g=l.events;return l.events=[],g},join(g,{name:_,kind:R}={}){let C=o.players[g];return C?(C.bot=!1,_&&(C.name=String(_).slice(0,16)),xr.includes(R)&&R!==C.kind&&(l.kinds.take(C,R)?(C.cd=0,C.down||(C.hp=C.maxHp,Rc(C))):l.kinds.refuse(C,R,"full")),l.priv[g].cmd=Mf(),Jo(o,_t),!0):!1},leave(g){let _=o.players[g];return _?(_.bot=!0,_.name=bf[g%bf.length],l.priv[g].cmd=Mf(),v.reset(_),Jo(o,_t),!0):!1},input(g,_){let R=l.priv[g],C=o.players[g];if(!R||!C||C.bot||!_)return;let G=R.cmd;G.mx=+_.mx||0,G.mz=+_.mz||0,G.ax=+_.ax||0,G.az=+_.az||0,G.ability=!!_.ability,G.run=!!_.run,_.ability&&(R.tap=!0),_.ping>=1&&_.ping<=4&&(G.ping=_.ping|0),(_.pick===1||_.pick===2)&&(G.pick=_.pick),xr.includes(_.kind)&&l.kinds.ask(g,_.kind)},fieldTotal:()=>r.total(),debug:l}}var tS=[1,2,0,9,3,4,8,5,6,7];function eS(i){for(let t of tS)for(let e=0;e<3;e++)if(To[t%To.length][e]===i)return t*3+e;return 3}var Cc=class{constructor({name:t,kind:e="anvil",seed:n=Math.random()*1e9|0,watch:s=!1,skip:r=0,slot:a=null}){this.sim=c0({seed:n,players:30}),this.state=this.sim.state,this.me=a??eS(e),this.stepMs=.1*1e3,this.stateTime=0,this.cost=0,this.acc=0,this.queue=[],this.local=!0;for(let o=Math.round(r/.1);o>0;o--)this.sim.step(),o%50===0&&this.sim.drainEvents();r&&this.sim.drainEvents(),s||this.sim.join(this.me,{name:t,kind:e})}tick(t){for(this.acc+=Math.min(t,.25),this.cost=0;this.acc>=.1;){this.acc-=.1;let e=performance.now();this.sim.step(),this.cost+=performance.now()-e,this.stateTime=performance.now();for(let n of this.sim.drainEvents())this.queue.push(n)}}events(){let t=this.queue;return this.queue=[],t}input(t){this.sim.input(this.me,t)}close(){this.queue=[]}};async function lv(i){if(location.protocol!=="file:"&&!i.watch&&!i.skip&&window.LastStreetNet?.connect)try{let t=await window.LastStreetNet.connect({name:i.name,kind:i.kind});if(t)return t}catch(t){console.warn("online play not available, playing locally:",t?.message??t)}return new Cc(i)}ko();Ji();on();vr();Ji();br();wp();var h0=(i,t,e)=>Math.min(e,Math.max(t,i)),Ar=(i,t,e)=>i+(t-i)*e,u0=i=>i*i*(3-2*i),wf=Math.PI*2;_s.time==="day"&&(Ju.fragmentShader=Ju.fragmentShader.replace("gl_FragColor=vec4(vC*r*r*r*wetN,0.);return;","gl_FragColor=vec4(vC*r*r*r*step(.4,vC.r)*.5,0.);return;").replace("gl_FragColor=vec4(vC*e*e*pow(max(1.-q.y,0.),1.6)*smoothstep(0.,.05,q.y),0.);return;","discard;").replace(/if\(k<3\.5\)\{[^\n]*\n/,`if(k<3.5)discard;
`).replace("gl_FragColor=vec4(vC*(pow(1.-r,3.)+.9*exp(-r*r*60.)),0.);return;","gl_FragColor=vec4(vC*(.10*pow(1.-r,3.)+.8*exp(-r*r*70.)),0.);return;").replace("gl_FragColor=vec4(vC*wetN,0.);}","gl_FragColor=vec4(vec3(.95,.62,.22)*.8,.75*clamp(vC.r*2.2,0.,1.));}"));function cv(i){let t=i.children.find(n=>n.isMesh&&n.geometry.isInstancedBufferGeometry&&n.renderOrder===3&&n.geometry.attributes.b&&n.geometry.attributes.a);if(!t){console.warn("daylight: identity rings not found");return}let e=t.material;e.blending=ms,e.needsUpdate=!0,e.vertexShader=e.vertexShader.replace("q=position.xz*(1.+w)","q=position.xz*(1.+w*2.4)").replace("(b.r<.1?.72:b.r<.2?.55:1.)","(b.r<.1?.95:b.r<.2?.7:1.15)"),e.fragmentShader=`varying vec2 q;varying vec4 c;varying float w;void main(){float r=length(q),e=abs(r-1.),k=1.-smoothstep(w*.55,w*.95,e),d=dot(q/max(r,.01),vec2(sin(c.w),cos(c.w)));k=max(k,step(.2,max(c.g,c.r))*smoothstep(.93,.95,d)*(1.-smoothstep(w*.8,w*1.5,abs(r-1.-w*.8))));
    float edge=1.-smoothstep(w*1.1,w*2.3,e);vec3 h=c.r>1.?vec3(1.,.30,.02):c.r<.1?vec3(.02,.60,.80):vec3(.86,.85,.80);float a=max(k,edge*.52);gl_FragColor=vec4(h*k/max(a,.001),a);}`}function hv({scene:i,stage:t,fx:e,world:n,sun:s,hemi:r}){let{renderer:a,rig:o}=t,l=e.uT,c=Jn(17);t.bloom.strength=.1,t.bloom.threshold=1.7;let h=_r.clone().multiplyScalar(420),u=new Q(0,0,-30),f=!0,d=9;function x(){s.position.copy(u).add(h),s.target.position.copy(u),s.target.updateMatrixWorld()}i.add(s.target),x(),Object.assign(s.shadow.camera,{left:-262,right:262,top:190,bottom:-170,near:60,far:800}),s.shadow.camera.updateProjectionMatrix(),s.shadow.mapSize.set(t.tier.shadow,t.tier.shadow*.75),s.shadow.bias=-4e-4,s.shadow.normalBias=.16,s.shadow.radius=1.4;let p=132,m=[[0,0],[5,0],[-5,0],[0,5],[0,-5]],v=new Uint8Array(p*p*5),b=new Float32Array(p*p*5),E=new Uint8Array(p*p),T=new Rn(E,p,p,gs);T.unpackAlignment=1,T.minFilter=T.magFilter=je,T.needsUpdate=!0,ti.tDust.value=T;let I=_t.zones.map(Pt=>Math.max(...[[0,1],[2,1],[0,3],[2,3]].map(([Mt,Tt])=>Math.hypot(Pt.rect[Mt]-Pt.relay[0],Pt.rect[Tt]-Pt.relay[1])))+8);for(let Pt=0;Pt<p;Pt++)for(let Mt=0;Mt<p;Mt++)m.forEach(([Tt,V],L)=>{let et=-264+(Mt+.5)*4+Tt,vt=-264+(Pt+.5)*4+V,ct=_t.zoneAt(et,vt),ut=(Pt*p+Mt)*5+L;v[ut]=ct,b[ut]=ct===255?0:Math.hypot(et-_t.zones[ct].relay[0],vt-_t.zones[ct].relay[1])/I[ct]});let A=new Float32Array(27),y=new Float32Array(27),M=new Uint8Array(27).fill(1),z=!0,U=0;function g(){z=!1;for(let Pt=0,Mt=0;Pt<p*p;Pt++){let Tt=0;for(let V=0;V<5;V++,Mt++){let L=v[Mt];if(L===255)continue;let et=A[L];Tt+=M[L]?et:h0((b[Mt]-(1-et)*1.35)/.35+1,0,1)}E[Pt]=Tt*51}T.needsUpdate=!0}let _=[],R=Math.round(5+9*t.tier.dust);for(let Pt of _t.zones){let[Mt,Tt,V,L]=Pt.rect,et=Math.round(R*(V-Mt)*(L-Tt)/3400);for(let vt=0;vt<et;vt++)_.push([c.range(Mt-3,V+3),c.range(4,12),c.range(Tt-3,L+3),c.range(13,23),0,c(),0,c()])}for(let[Pt,Mt,Tt]of Op)for(let V=0,L=Math.round(12+16*t.tier.dust);V<L;V++)_.push([Pt+c.range(-1,1),1,Mt+c.range(-1,1),Tt,1,(V+c()*.5)/L,46*Tt,c()]);let C=new Zn;C.setAttribute("position",new re([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),C.setIndex([0,1,2,0,2,3]),C.setAttribute("a0",new $n(new Float32Array(_.flatMap(Pt=>Pt.slice(0,4))),4)),C.setAttribute("a1",new $n(new Float32Array(_.flatMap(Pt=>Pt.slice(4))),4)),C.instanceCount=_.length;let G={uT:l,map:{value:Gp()},tDust:ti.tDust,uDBox:ti.uDBox,uK:{value:1}},X=new Ie(C,new we({transparent:!0,depthWrite:!1,depthTest:!1,blending:Ni,blendSrc:Ti,blendDst:Fi,uniforms:G,vertexShader:`attribute vec4 a0,a1;uniform float uT,uK;uniform sampler2D tDust;uniform vec4 uDBox;varying vec2 q,uv2;varying vec4 c;
      void main(){vec3 p=a0.xyz;float s,a;vec3 k;
      if(a1.x<.5){float d=texture2D(tDust,(p.xz-uDBox.xy)*uDBox.zw).r;if(d<.03){gl_Position=vec4(2.,2.,2.,1.);return;}
        float t=fract(uT*(.030+.02*a1.w)+a1.y);p.xz+=vec2(.86,-.5)*(t-.5)*26.;s=a0.w*(.8+.4*t);a=d*sin(t*3.1416)*.30*uK;k=mix(vec3(.118,.074,.040),vec3(.205,.135,.078),a1.w);}
      else{float t=fract(uT*.034+a1.y);p.y+=a1.z*pow(t,.8);p.xz+=vec2(17.,-9.)*t*t*a0.w+vec2(sin(t*9.+a1.w*6.),cos(t*8.+a1.w*4.))*1.3*t;s=mix(1.6,10.5,pow(t,.75))*a0.w;a=smoothstep(0.,.05,t)*pow(1.-t,1.2)*.86;k=mix(vec3(.022,.018,.016),vec3(.115,.092,.076),smoothstep(.0,.8,t));}
      float r=a1.w*6.283+uT*(a1.w-.5)*.1,n=sin(r),o=cos(r);vec4 m=viewMatrix*vec4(p,1.);m.xy+=mat2(o,n,-n,o)*position.xy*s;q=mat2(o,n,-n,o)*position.xy;c=vec4(k,a);uv2=(position.xy*.5+.5)*.5+vec2(floor(a1.w*2.),floor(fract(a1.w*7.3)*2.))*.5;gl_Position=projectionMatrix*m;}`,fragmentShader:"varying vec2 q,uv2;varying vec4 c;uniform sampler2D map;void main(){float a=texture2D(map,uv2).a*c.a;gl_FragColor=vec4(c.rgb*(.70+.62*smoothstep(-.8,.8,q.y*.6-q.x*.8))*a,a);}"}));X.frustumCulled=!1,X.layers.set(1),X.renderOrder=2,i.add(X);let D=new ps(-1,1,1,-1,1,420),S=new ks,w=new Yn({side:tn}),P=2048,k=1536;S.matrixWorldAutoUpdate=!0,D.up.set(0,1,0);let B=new an(P,k,{depthBuffer:!0,generateMipmaps:!1});B.depthTexture=new ds(P,k,Oi),B.depthTexture.compareFunction=Zl,B.depthTexture.minFilter=B.depthTexture.magFilter=je,a.setRenderTarget(B),a.clear(),a.setRenderTarget(null),ti.tSh.value=B.depthTexture;let H=new Q().crossVectors(new Q(0,1,0),_r).normalize(),F=new Q().crossVectors(_r,H),$=new oe().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5-4e-4,0,0,0,1),O=new Q,Y=new WeakSet,q=!1;function Z(Pt,Mt){let Tt=t.tier!==Ae&&o.map<.35;if(ti.uShK.value=Tt?1-u0(o.map/.35):0,!Tt||t.tier===t.tiers.mid&&(q=!q))return;let V=o.d*.268*t.W/t.H*1.16,L=o.d*.268*1.42,et=Math.abs(H.x)*V+Math.abs(H.z)*L,vt=Math.abs(F.x)*V+Math.abs(F.z)*L+2;O.copy(o.focus),O.z-=o.d*.05;let ct=2*et/P,ut=2*vt/k,St=O.dot(H),ht=O.dot(F);O.addScaledVector(H,Math.round(St/ct)*ct-St).addScaledVector(F,Math.round(ht/ut)*ut-ht),D.left=-et,D.right=et,D.top=vt,D.bottom=-vt,D.position.copy(O).addScaledVector(_r,230),D.lookAt(O),D.updateProjectionMatrix(),D.updateMatrixWorld(),ti.uShM.value.multiplyMatrices($,D.projectionMatrix).multiply(D.matrixWorldInverse);for(let ft of Pt)for(let Nt of ft.children)Y.has(Nt)||(Y.add(Nt),Nt.traverse(Lt=>{Lt.isMesh&&!Lt.material.transparent&&Lt.layers.enable(3)}));let dt=a.getRenderTarget(),It=a.shadowMap.autoUpdate,K=a.shadowMap.needsUpdate;a.shadowMap.needsUpdate=!1,a.setRenderTarget(B),a.clear(),S.children=Pt,S.overrideMaterial=w,D.layers.set(3),a.render(S,D);let gt=a.autoClear;a.autoClear=!1,S.children=[Mt.group],S.overrideMaterial=null,D.layers.set(4),a.render(S,D),a.autoClear=gt,S.children=[],a.setRenderTarget(dt),a.shadowMap.needsUpdate=K,a.shadowMap.autoUpdate=It}let rt=320,J=new Uint8Array(rt*rt),ot=new Rn(J,rt,rt,gs);ot.minFilter=ot.magFilter=je,ot.needsUpdate=!0,ti.tStain.value=ot;let xt=0;function st(Pt,Mt,Tt,V){let L=Math.max(1.6,Math.min(4,Tt))/2,et=(Pt+320)/2,vt=(Mt+320)/2;for(let ct=Math.max(0,Math.floor(vt-L));ct<=Math.min(rt-1,vt+L);ct++)for(let ut=Math.max(0,Math.floor(et-L));ut<=Math.min(rt-1,et+L);ut++){let St=Math.hypot(ut+.5-et,ct+.5-vt)/L;if(St<1){let ht=ct*rt+ut;J[ht]=Math.min(235,J[ht]+V*3.2*(1-St))}}xt=1}let bt=84,mt=nS(),Et=new hr(mt,_i.soft,bt*10),pt=[],zt=new Ke,kt=new Ft,Qt=new Uint16Array(10),Pe=new Float32Array(10);Et.receiveShadow=!0,Et.frustumCulled=!1,i.add(Et),_t.GATES.forEach((Pt,Mt)=>{let Tt=Pt.half+2.5,V=[];for(let L=0;L<bt;L++){let et=c.range(-1,1)*Tt,vt=2.6+Math.pow(c(),1.7)*13;V.push([Pt.x+Pt.d[0]*vt+Math.abs(Pt.d[1])*et,h0(.42-vt*.05,0,.4)*c(),Pt.z+Pt.d[1]*vt+Math.abs(Pt.d[0])*et,c()*wf,c.range(-.25,.25),c.range(.9,1.12),vt+c()*5])}V.sort((L,et)=>L[6]-et[6]),pt.push(V);for(let L=0;L<bt;L++)Et.setColorAt(Mt*bt+L,kt.set(["#6d4a3c","#4d4238","#5b3228","#6a5b48","#43413c","#74604c"][Math.floor(c()*6)]))});function Se(){let Pt=!1;for(let Mt=0;Mt<10;Mt++){let Tt=Math.floor(bt*(1-Math.exp(-Pe[Mt]/650)));if(Tt!==Qt[Mt]){Pt=!0;for(let V=Math.min(Tt,Qt[Mt]);V<Math.max(Tt,Qt[Mt]);V++)tt(Mt,V,V<Tt);Qt[Mt]=Tt}}Pt&&(Et.instanceMatrix.needsUpdate=!0)}function tt(Pt,Mt,Tt){let V=pt[Pt][Mt];Tt?(zt.position.set(V[0],V[1]+.02,V[2]),zt.rotation.set(V[4],V[3],V[4]*.6),zt.scale.setScalar(V[5])):(zt.position.set(0,-50,0),zt.scale.setScalar(1e-4)),zt.updateMatrix(),Et.setMatrixAt(Pt*bt+Mt,zt.matrix)}for(let Pt=0;Pt<10;Pt++)for(let Mt=0;Mt<bt;Mt++)tt(Pt,Mt,!1);let Ae=t.tiers.low,he=0,le=0;return{sky(Pt,Mt,Tt){let V=u0(Pt),L=u0(Mt),et=(ht,dt,It,K,gt)=>{ht.set(dt).lerp(kt.set(It),K),gt&&ht.lerp(kt.set(gt),L)},vt=Ci.won,ct=Ci.lost,ut=Tt*(1-V);et(i.background,Ci.bg,vt.haze,V,ct.haze),et(i.fog.color,Ci.haze,vt.haze,V,ct.haze),i.fog.color.multiplyScalar(1-.3*ut*(1-L)),ti.uHaze.value.copy(i.fog.color),ti.uPall.value.setRGB(.128,.081,.044).multiplyScalar(1-.32*o.map),et(s.color,Ci.sun,vt.sun,V),r.color.set(Ci.sky),r.groundColor.set(Ci.soil),s.intensity=Ar(Ar(Ci.sunK,vt.sunK,V),ct.sunK,L)*(1-.2*ut),r.intensity=Ar(Ci.hemi,ct.hemi,L);let St=t.look;St.ex.value=Ar(Ar(Ci.ex,vt.ex,V),ct.ex,L),St.day.value=1,St.sat.value=Ar(Ci.sat,vt.sat,V)*(1-.25*L)*(1-.08*ut),i.fog.density=Ar(Ar(Ci.fogK,vt.fogK,V),ct.fogK,L)*(1+.2*ut)*190/o.d},zones(Pt,Mt,Tt,V){for(let L=0;L<27;L++){let et=_t.zones[L],[vt,ct,ut,St]=et.rect,ht=Math.hypot((vt+ut)/2-_t.TOWER.x,(ct+St)/2-_t.TOWER.z),dt=Pt[L].dark?1:Pt[L].light<.75?Math.round((.75-Pt[L].light)*.55*12)/12:0;if(Tt==="dawn"&&(dt=V>.6+ht/60?0:dt),Tt==="lost"&&(dt=V>.6+ht/90?1:dt),y[L]=dt,dt===A[L])continue;let It=dt>A[L],K=A[L]<.5;It?M[L]=1:A[L]>.95&&(M[L]=0);let gt=Mt/(It?dt===1?2.6:5:Tt==="dawn"?3.4:2.1);A[L]=It?Math.min(dt,A[L]+gt):Math.max(dt,A[L]-gt),z=!0}z&&(U^=1)&&g()},level:Pt=>A[Pt],jump(Pt){Pt.forEach((Mt,Tt)=>{A[Tt]=Mt.dark?1:0,M[Tt]=1}),g()},kick(Pt,Mt,Tt,V,L){let[et,vt,ct]=_s.dustColor;for(let ut of Mt)if(ut.shown&&ut.kind!=="wick"&&(ut.kind==="owl"?ut.y-(ut.floor??0)<17:ut.speed>2)&&Math.random()<Pt*(ut.kind==="owl"?7:5+ut.speed))if(ut.kind==="owl"){let St=Math.random()*wf;e.put(Pa,ut.x+Math.cos(St)*3.5,(ut.floor??0)+.4,ut.z+Math.sin(St)*3.5,Math.cos(St)*6,.5,Math.sin(St)*6,1.1,1,3.2,et,vt,ct,0,2)}else{let St=Math.random()<.5?-1.4:1.4;e.put(Pa,ut.x-Math.sin(ut.ry)*3+Math.cos(ut.ry)*St,.5,ut.z-Math.cos(ut.ry)*3-Math.sin(ut.ry)*St,Math.random()-.5,.9,Math.random()-.5,1.5,.9,3.1,et,vt,ct,0,1)}if(!((le+=Pt)<.05||o.map>.4)){le=0;for(let ut=0;ut<9;ut++){let St=o.focus.x+(Math.random()*2-1)*o.radius*1.7,ht=o.focus.z+(Math.random()*2-1)*o.radius*1.3,dt=_t.cellOf(St,ht);if(dt<0)continue;let It=Tt.walkers[dt]+Tt.runners[dt];It>4&&Math.random()<It/13&&e.put(Pa,St,.6,ht,.9,.7,-.5,2.2,1.4,4.4,et*.9,vt*.88,ct*.84,0,.4)}}},kill(Pt){st(Pt.x,Pt.z,Pt.r??2,Pt.n);for(let Mt=0;Mt<10;Mt++){let Tt=_t.GATES[Mt],V=(Pt.x-Tt.x)*Tt.d[0]+(Pt.z-Tt.z)*Tt.d[1];if(V>0&&V<26&&Math.abs((Pt.x-Tt.x)*Tt.d[1])+Math.abs((Pt.z-Tt.z)*Tt.d[0])<Tt.half+6){Pe[Mt]+=Pt.n;break}}},past(Pt){J.fill(0),Pe.fill(Pt/14);for(let Mt of _t.GATES)for(let Tt=0;Tt<70*h0(Pt/9e3,0,1);Tt++){let V=2+Math.pow(Math.random(),1.6)*22,L=(Math.random()*2-1)*(Mt.half+2);st(Mt.x+Mt.d[0]*V+Math.abs(Mt.d[1])*L,Mt.z+Mt.d[1]*V+Math.abs(Mt.d[0])*L,3+Math.random()*2,14)}Se()},cleared(Pt,Mt){let[Tt,V,L]=_s.dustColor;for(let et=0;et<3;et++)for(let vt=0,ct=26;vt<ct;vt++){let ut=(vt+Math.random())/ct*wf,St=16+et*9+Math.random()*6;e.put(Pa,Pt+Math.cos(ut)*3,.8+Math.random()*2,Mt+Math.sin(ut)*3,Math.cos(ut)*St,.8+Math.random()*1.4,Math.sin(ut)*St,1.5+Math.random()*.9,1.6,6.5,Tt,V,L,0,1,et*.12)}},crushed(Pt){let[Mt,Tt,V]=_s.dustColor;for(let L=0;L<9;L++){let et=Math.random()*wf;e.put(Pa,Pt.x+Math.cos(et),.6,Pt.z+Math.sin(et),Math.cos(et)*4,1.2,Math.sin(et)*4,1,.8,2.4,Mt,Tt,V,0,2)}f=!0},moved(){f=!0},frame(Pt){he+=Pt,d+=Pt,he>.4&&(he=0,Se(),xt&&(xt=0,ot.needsUpdate=!0)),f&&d>.3&&(f=!1,d=0,a.shadowMap.needsUpdate=!0),G.uK.value=Ar(1,.8,o.map)},castShadows:Z,placeSun:x}}function nS(){let i=new ys,t="#d6b89a",e="#ffffff",n="#8a8078";return i.box("soft",e,0,0,0,.5,.26,.72),i.box("soft",t,.05,.02,.52,.24,.24,.28,.3),i.box("soft",n,-.16,0,-.72,.19,.18,.86,.16),i.box("soft",n,.2,0,-.68,.19,.18,.84,-.3),i.box("soft",t,-.52,0,.3,.66,.12,.14,.4),i.box("soft",e,.5,0,.12,.62,.13,.15,-.7),i.geometry("soft")}var wi=new URLSearchParams(location.search),wn=i=>document.getElementById(i),iS=Ao.A.pal,m0=160,Ir=m0*m0,Ff=Math.PI*2,Ic=matchMedia("(pointer:coarse)").matches,If=wi.get("bots")==="1"||wi.has("t")||wi.get("go")==="1",si=(i,t,e)=>Math.min(e,Math.max(t,i)),Pr=(i,t,e)=>i+(t-i)*e,el=i=>i*i*(3-2*i),Pc=i=>{let t=Math.sin(i*127.1)*43758.5453;return t-Math.floor(t)},jo=()=>new Promise(i=>setTimeout(i));document.documentElement.lang=ff?"zh-CN":"en";document.title=Wt.title;Xt&&document.body.classList.add("daylight");var ri=No[wi.get("tier")]?wi.get("tier"):Ic?"mid":"high",uv=No[wi.get("tier")]!==void 0,en=Q1(ri),{scene:Dn,camera:Lf,rig:Be,renderer:Hn,look:Qs}=en;en.resize();addEventListener("resize",en.resize);var Cn=Xx();for(let i of["pointerdown","keydown"])addEventListener(i,()=>Cn.start(),{passive:!0});var ii={bg:"#0a1018",fog:"#101a26",sky:"#6f8fb5",soil:"#1b1a1c",hemi:.95,sun:"#8fb2e0",sunK:.95,ex:1.5,fogK:.0018},Rr={bg:"#a9bccb",fog:"#a3b6c6",sky:"#c4d8ea",soil:"#6a665f",hemi:1.75,sun:"#ffd2a0",sunK:3.9,ex:1.12,fogK:.0012};Dn.background=new Ft(ii.bg);Dn.fog=new Ml(ii.fog,ii.fogK);var As=new Fl(ii.sky,ii.soil,ii.hemi),di=new Ol(ii.sun,ii.sunK);Dn.add(As,di);di.position.set(170,230,-120);di.castShadow=!0;Object.assign(di.shadow.camera,{left:-300,right:300,top:300,bottom:-300,near:10,far:700});di.shadow.mapSize.setScalar(en.tier.shadow);di.shadow.bias=-5e-4;di.shadow.normalBias=.12;Hn.shadowMap.autoUpdate=!1;Hn.shadowMap.needsUpdate=!0;var fv=[new Ft,new Ft],Sf=(i,t,e,n)=>i.copy(fv[0].set(t)).lerp(fv[1].set(e),n),dv=!1,pi=null,Df=0;function sS(i,t){if(Xt)return pi.sky(i,t,Df);let e=el(i);Sf(Dn.background,ii.bg,Rr.bg,e),Sf(Dn.fog.color,ii.fog,Rr.fog,e),Sf(As.color,ii.sky,Rr.sky,e),Sf(As.groundColor,ii.soil,Rr.soil,e),As.intensity=Pr(ii.hemi,Rr.hemi,e)*(1-.55*t);let n=i>.42;n!==dv&&(dv=n,di.position.set(...n?[250,120,-90]:[170,230,-120]),Hn.shadowMap.needsUpdate=!0),di.color.set(n?Rr.sun:ii.sun),di.intensity=(n?Rr.sunK*el(si((i-.42)/.5,0,1)):ii.sunK*(1-el(si(i/.42,0,1))))*(1-.5*t),Qs.ex.value=Pr(ii.ex,Rr.ex,e)*(1-.15*t),Qs.day.value=e,Qs.sat.value=Pr(.92,1,e),_n.uDay.value=e,Kp.value=1-e,Dn.fog.density=Pr(ii.fogK,Rr.fogK,e)*190/Be.d,Fe.rain.k.value=.1*(1-.8*Be.map)*(1-si(i*1.7,0,1))}var Fe,gv,as,An,nl,Ts,ss,ln=null,We=0,Js=!If,Cs=-1,tl="",Tf=!1,g0=-1,Rs={sim:0,horde:0,actors:0,hud:0,draw:0,all:0},xv=new Uint8Array(Ir),Af=new Uint8Array(Ir),Qo=new Float32Array(Ir).fill(1),ra=[],x0="",rS=new Int16Array(Ir).fill(-1),vv=Array.from({length:360},()=>[]),f0=new Float32Array(360).fill(-99),Rf=null;for(let i=0;i<Ir;i++)if(_t.grid.walk[i]){let t=_t.cellX(i)-_t.TOWER.x,e=_t.cellZ(i)-_t.TOWER.z;if(Math.hypot(t,e)<ye.beamRange){let n=rS[i]=Math.floor((Math.atan2(t,e)+Math.PI)/Ff*360)%360;vv[n].push(i)}}var Es={walkers:null,runners:null,flow:null,camera:Lf,events:[],time:0,height:1080,shut:Af,zoneDark:xv,pace:Qo},rs={on:!1,walkers:new Float32Array(Ir),runners:new Float32Array(Ir)};function Cf(){nl?.dispose(),nl=Px({scene:Dn,materials:_i,palette:iS,tier:ri,walk:_t.grid.walk,blocked:(i,t)=>as.fleet.solid(i,t),groundY:ji,speed:{walker:ye.walker,runner:ye.runner},cap:ye.cap,seed:7})}var v0=class{constructor(t){this.i=t,this.on=!0,this.t=-99}turn(t,e){t!==this.on&&(this.on=t,this.t=e)}level(t,e=1){let n=t-this.t,s=Pc(Math.floor(t*17)+this.i*13.7);return this.on?n<.55?s>.62?.75:.05:n<2?1+.95*Math.exp(-(n-.55)*3.4):e<.6&&s>e*.75+.5?.35:1:n<1.15?s>n*.95?1-.45*n:.03:0}};function yv(i){i.zones.forEach((n,s)=>{ra[s].turn(!n.dark,We),as.relays[s].userData.setLit(!n.dark)}),i.gates.forEach((n,s)=>{let r=ra[Ta+s];r.turn(!n.broken,We),r.k=n.hp/n.maxHp>.55?1:.6;let a=n.broken?"broken":n.hp/n.maxHp>.55?"ok":"hurt",o=as.gates[s].userData;o.state!==a&&(o.setState(a),pi?.moved())});let t=i.zones.map(n=>+n.dark).join("");if(t!==x0){x0=t;for(let n=0;n<Ir;n++){let s=_t.grid.zone[n];xv[n]=_t.grid.outside[n]||s===255||i.zones[s].dark?1:0}}Af.fill(0),i.gates.forEach((n,s)=>{if(!n.broken)for(let r of _t.gateCells[s].wall)Af[r]=1});for(let n of i.players)if(n.kind==="anvil"&&!n.down){let s=Math.floor((n.x+316)/4),r=Math.floor((n.z+316)/4);for(let a=r;a<r+3;a++)for(let o=s;o<s+3;o++)Math.hypot(o*4-318-n.x,a*4-318-n.z)<ae.anvil.block&&(Af[a*m0+o]=1)}let e=Math.floor((i.tower.beam+Math.PI)/Ff*360)%360;if(Rf!==null)for(let n=Rf,s=0;s<12&&(f0[n]=f0[(n+180)%360]=We,n!==e);n=(n+1)%360,s++);if(Rf=e,Qo.fill(1),i.phase!=="lost"){for(let n=0;n<360;n++)if(We-f0[n]<ye.beamLinger)for(let s of vv[n])Qo[s]=ye.beam}for(let n of i.flares)for(let s=n.z-n.r;s<=n.z+n.r;s+=4)for(let r=n.x-n.r;r<=n.x+n.r;r+=4){let a=_t.cellOf(r,s);a>=0&&Math.hypot(r-n.x,s-n.z)<n.r&&(Qo[a]=Math.min(Qo[a],ye.flare*(Qo[a]<1?ye.beam:1)))}}function aS(i,t){Xt&&(pi.zones(i.zones,t,tl,We-Cs),Df+=((i.phase==="boss"?1:0)-Df)*Math.min(1,t*.25));let{power:e}=as,n=We-Cs,s=tl==="dawn"?si(n/10,0,1):0,r=tl==="lost"?si(n/3.5,0,1):0;sS(s,r);for(let u=0;u<27;u++){let f=ra[u].level(We,i.zones[u].light);if(s>0&&(f*=s>.5+.35*Pc(u*3.3)?0:1),r>0){let[d,x,p,m]=_t.zones[u].rect,v=Math.hypot((d+p)/2-_t.TOWER.x,(x+m)/2-_t.TOWER.z),b=n-.6-v/110;b>0&&(f=b<.6&&Pc(Math.floor(We*17)+u)>b*1.6?.7:0)}e.set(u,f)}for(let u=0;u<10;u++)e.set(Ta+u,ra[Ta+u].level(We)*ra[Ta+u].k*(r>.7||s>.7?0:1));let a=i.tower.hp/i.tower.maxHp,o=tl==="lost"?n<1.4?Pc(Math.floor(We*15))>n*.7?.9:.05:0:(a<.25&&Pc(Math.floor(We*13))>.86?.4:1)*(1-.9*el(si((s-.55)/.35,0,1)));e.set(Aa,o),e.flush();let l=(performance.now()-M0)/100,c=i.tower.beam+(Cs<0?Math.min(1,l):0)*Ff*.1/ye.beamPeriod,h=o*(1-el(si(s*2,0,1)));Fe.beams.position.set(...as.beacon),Fe.beams.rotation.y=c,Fe.beams.visible=h>.01,Fe.beamK.value=h*Pr(1,.6,Be.map),_n.uBeam.value.set(Math.sin(c),Math.cos(c),5*h,0)}var M0=0,js=(i,t,e=1.6)=>Math.abs(i-Be.focus.x)<Be.radius*1.9*e&&Math.abs(t-Be.focus.z)<Be.radius*1.4*e;function oS(i,t){let e=ln.me,n=An.units[e],s=(a,o)=>Math.hypot(a-n.x,o-n.z);Es.events.length=0;for(let a of y0)Es.events.push(a);y0.length=0;let r=0;for(let a of t)switch(a.t){case"kills":a.type="kills",Es.events.push(a),pi?.kill(a);break;case"shot":{(js(a.tx,a.tz)||js(a.x,a.z))&&(r=An.shot(a)||0),Cn.shot(a.w,s(a.x,a.z),a.slot===e),a.slot===e&&(a.w==="canister"||a.w==="cannon")&&(Be.shake=Math.max(Be.shake,a.w==="cannon"?.35:.9));break}case"blast":{let o=s(a.x,a.z),l=js(a.x,a.z,1.2),c=a.w==="cannon"?r/260:0,h=()=>{l&&Fe.blast(a.x,a.z,a.r,a.w),Cn.shot(a.w==="acid"?"acid":"blast",o*(a.w==="cannon"?1.3:1),!1)};c?Fe.later(c,h):h(),a.w!=="cannon"&&(Be.shake=Math.max(Be.shake,si(1-o/(a.w==="stomp"?90:40),0,.7)));break}case"gateHit":if(js(_t.GATES[a.gate].x,_t.GATES[a.gate].z)){let o=_t.GATES[a.gate],l=(Math.random()-.5)*(o.half*2+4),c=o.x+o.d[0]*1.6+o.d[1]*l,h=o.z+o.d[1]*1.6+o.d[0]*l;for(let u=0;u<4;u++)Fe.put(3,c,1,h,(Math.random()-.5)*7+o.d[0]*-3,3+Math.random()*5,(Math.random()-.5)*7+o.d[1]*-3,.5,.05,.05,1.6,1,.5,-20);Fe.put(Pi,c,.8,h,0,1.2,0,1.1,1,3,.1,.09,.08,0,1)}break;case"gateBreak":{_0.add(a.gate);let o=_t.GATES[a.gate],l=o.half+3;Cn.crash(),Be.shake=Math.max(Be.shake,si(1.3-s(o.x,o.z)/80,0,1.2));for(let c=0;c<5;c++){let h=(c/4-.5)*2*l,u=o.x+Math.abs(o.d[1])*h+o.d[0],f=o.z+Math.abs(o.d[0])*h+o.d[1];Fe.later(c*.07,()=>{js(u,f)&&Fe.boom(u,.4,f,.8,12,.7)});for(let d=0;d<5;d++)Fe.put(Pi,u,1,f,-o.d[0]*(4+d*2)+Math.random(),1.5,-o.d[1]*(4+d*2)+Math.random(),2.6,2,7,.1,.085,.07,0,1.2)}break}case"gateRepaired":_0.delete(a.gate)&&Ts.call("gateRepaired",a);break;case"zoneDark":Cn.lightOff();break;case"zoneLit":{let o=_t.zones[a.zone],[l,c]=o.relay;if(We-(kf[a.zone]??-99)<9)break;if(kf[a.zone]=We,Ts.call("zoneLit",a),Cn.lightOn(),Xt){pi.cleared(l,c),Fe.wave(l,c,46,1.6,.9,.6,.2);break}Fe.wave(l,c,46,1.6,1.5,.75,.2),Fe.wave(l,c,24,1.1,1.8,1,.3),Fe.light(l,8,c,70,2600,1,.62,.25,1.3),Fe.put(Qi,l,5,c,0,0,0,.9,6,13,2.6,1.5,.5);for(let h=0;h<90;h++){let u=Math.random()*Ff,f=Math.sqrt(Math.random())*30;Fe.put(sx,l+Math.cos(u)*f,.3,c+Math.sin(u)*f,0,3+Math.random()*6,0,1.6+Math.random()*1.6,.22,.32,2.2,1.15,.35,0,.6,f/34+Math.random()*.3)}break}case"waveStart":d0.clear(),a.boss||Cn.alarm();break;case"waveEnd":Ts.call("waveEnd",a);break;case"callout":Ts.call(a.code,a),a.code==="boss"||a.code==="bossPlaza"?Cn.roar():a.code!=="hot"&&Cn.alarm();break;case"foeSpawn":a.type!=="boss"&&!d0.has(a.type+a.gate)&&(d0.add(a.type+a.gate),Ts.call(a.type,a));break;case"foeDie":if(a.type==="boss"){for(let o=0;o<9;o++)Fe.later(o*.32,()=>Fe.boom(a.x+(Math.random()-.5)*9,3+Math.random()*4,a.z+(Math.random()-.5)*9,1.5,18));Be.shake=1,Cn.crash()}else js(a.x,a.z)&&Fe.boom(a.x,1,a.z,.5,6,.6);break;case"playerDown":js(a.x,a.z)&&An.down(a),a.slot===e&&(Cn.crash(),Be.shake=1.1);break;case"playerUp":js(a.x,a.z)&&An.up(a);break;case"ping":{let o=i.players[a.slot];Ts.ping(a,o),a.kind<3?Fe.wave(a.x,a.z,14,1.4,1.5,.3,.2):Fe.wave(a.x,a.z,10,1.2,.2,.9,1.2),(a.slot===e||o.gate===i.players[e].gate||!o.bot)&&Cn.ping(a.kind);break}case"offer":a.slot===e&&Cn.click();break;case"dawn":case"lost":lS(a.t,i);break;case"match":_v();break;case"net":Ts.net(a.status);break}}var y0=[],d0=new Set,_0=new Set,kf={};function _v(){_0.clear();for(let i in kf)delete kf[i];An.reset(),Ts.clear(),Cs=-1,tl="",rs.on=!1,g0=-1,Rf=null,x0="",M0=performance.now();for(let i of ra)i.on=!0,i.t=We-99;Hn.shadowMap.needsUpdate=!0,document.body.classList.remove("over","done"),Pf=!0,Cn.reset(),ss.reset()}var Pf=!0;function lS(i,t){if(Cs>=0)return;if(Cs=We,tl=i,i==="dawn"?Cn.dawn():Cn.lost(),Ts.clear(),document.body.classList.add("done"),i==="dawn"){An.fall((a,o)=>1+Math.hypot(a-_t.TOWER.x,o-_t.TOWER.z)/60),rs.on=!0,rs.walkers.set(t.field.walkers),rs.runners.set(t.field.runners);for(let a=0;a<Ir;a++){let o=rs.walkers[a]+rs.runners[a];if(o<.3)continue;let l=_t.cellX(a),c=_t.cellZ(a);Fe.later(1+Math.hypot(l-_t.TOWER.x,c-_t.TOWER.z)/45+Math.random()*1.5,()=>{rs.walkers[a]=rs.runners[a]=0,y0.push({type:"kills",x:l,z:c,r:2,n:o})})}}if(Js)return;let e=t.players[ln.me],n=wn("end");n.className=i==="dawn"?"won":"lost",n.querySelector("h2").textContent=i==="dawn"?Wt.won:Wt.lost,n.querySelector("p").textContent=i==="dawn"?Wt.wonSub:Wt.lostSub;let s=a=>Math.round(a).toLocaleString("en-US");n.querySelector(".sum").innerHTML=[[s(e.kills),Wt.youEnd],[s(t.stats.killed),Wt.teamEnd],[`${t.zones.filter(a=>!a.dark).length}/27`,Wt.litEnd]].map(([a,o])=>`<div><b>${a}</b><span>${o}</span></div>`).join("");let r=ln;setTimeout(()=>{ln===r&&Cs>=0&&(document.body.classList.remove("play"),document.body.classList.add("over"))},i==="dawn"?9e3:4500)}var pv=0,Ef=0;function Cr(i,t=!0){let e=performance.now();We+=i,ln.tick?.(i);let n=ln.state,s=ln.me,r=ln.events(),a=performance.now();if(s<0)return;_n.uClk.value=We%1e3,Ep(We),n.tick!==g0&&(g0=n.tick,M0=performance.now(),yv(n),An.sync(n,s,We)),oS(n,r);let o=n.players[s],l=An.units[s];if(!Js&&!o.bot){let v=An.me.live?An.me:o;(ss.read(v.x,v.z,o.kind,o.down)||We-pv>.045)&&(pv=We,ln.input(ss.cmd)),An.me.live&&An.predict(ss.cmd,i,We)}else Js||ss.read(l.x,l.z,o.kind,!0);if(Js){let v=We*.05;Be.wantMap=!1,Be.update(i,4+Math.sin(v)*26,-118+Math.cos(v*.7)*22,Pf)}else{let v=si((o.bot?o.aimR:Math.hypot(ss.cmd.ax,ss.cmd.az))*.2,0,15)*(o.down?0:1);Be.wantMap=Tf,ss.cam.update(i,l.x+Math.sin(l.aim)*v,l.z+Math.cos(l.aim)*v-(l.kind==="owl"?6:0),Pf)}Pf=!1,An.update(i,We,n,s,Be.focus,Be.radius,Lf);for(let v of An.units)if((v.kind==="anvil"||v.kind==="rain")&&v.speed>.5){as.fleet.shove(v.x,v.z,ae[v.kind].r)&&pi?.moved();let b=as.market?.crush(v.x,v.z,ae[v.kind].r);b&&pi.crushed(b)}for(let v of as.relays)Math.abs(v.position.x-Be.focus.x)<Be.radius*2.4&&Math.abs(v.position.z-Be.focus.z)<Be.radius*2?(v.visible||(v.visible=!0),v.userData.tick(We)):v.visible=!1;_n.uXr.value.set(l.x,l.z,62,si(1-Be.map*4,0,1)*(Xt?1:1-Qs.day.value)),Js&&_n.uXr.value.set(Be.focus.x,Be.focus.z,90,1);for(let v of n.flares){let b=1;for(let A of n.flares)A!==v&&(b+=Math.max(0,1-Math.hypot(A.x-v.x,A.z-v.z)/45));let E=si(v.t/1.5,0,1)*(Cs<0?1:si(1-(We-Cs)/1.5,0,1))/b,T=12+14*v.t/v.len,I=.88+.12*Math.sin(We*31)*Math.sin(We*17);Fe.hold(v.x,T,v.z,v.r*2.2,3400*E*I,1,.82,.6),E>0&&js(v.x,v.z)&&(Fe.put(Qi,v.x,T,v.z,0,0,0,.09,2.4*I,3,3*E,2.4*E,1.7*E),Math.random()<i*24&&Fe.put(Pi,v.x,T,v.z,.8,.6,0,2.2,.6,2.4,.4,.3,.22,0,.5))}if(!Js&&!o.bot&&!o.down&&o.kind==="rain"&&ss.cmd){let v=si(An.me.aimR,ae.rain.main.min,ae.rain.main.range),b=ae.rain.main.spread+2;Fe.ring(l.x+Math.sin(l.aim)*v,l.z+Math.cos(l.aim)*v,b,.034,.55,.24,.05)}aS(n,i);let c=performance.now();Es.walkers=rs.on?rs.walkers:n.field.walkers,Es.runners=rs.on?rs.runners:n.field.runners,Es.flow=n.field.flow,Es.time=We,Es.height=Hn.domElement.height,nl.update(i,Es),gv.update(Es,el(si(Be.map*2-1,0,1)),We);let h=performance.now();Fe.far.d=Be.d;let u=Fe.rain.c.value,f=si(Be.d/200,.5,3);u.copy(Be.focus),Fe.rain.box.value.set(125*f,70*f,85*f),Fe.rain.len.value=.95*Math.min(f,1.3);let d=Fe.update(We,Lf,Hn.domElement.height),x=n.zones[xc(l.x,l.z)]?.dark&&!Js&&Cs<0?1:0;Ef+=(x-Ef)*Math.min(1,i*1.5),Qs.vg.value=Xt?Pr(Pr(.42,1.15,Ef),.3,Be.map):Pr(Pr(.85,2.3,Ef),.3,Math.max(Be.map,Qs.day.value)),Qs.hurt.value=Cs>=0||Js||o.bot&&!If?0:si(1-(We-(l.hurt||-9))/.6,0,1)*.3+(o.down?.5:o.hp<o.maxHp*.3?.35+.12*Math.sin(We*6):0),Js||Ts.update(We,n,s,An,as.power.power,ss);let p=performance.now();Xt&&(pi.kick(i,An.units,Es,js,We),pi.frame(i),t&&pi.castShadows([An.root],nl)),t&&(d&&Fe.paint(Hn),en.render());let m=performance.now();Rs.sim=ln.cost??0,Rs.horde=h-c,Rs.actors=c-a+(performance.now()-m),Rs.hud=p-h,Rs.draw=m-p,Rs.all=m-e}var zf=tx(()=>{if(en.scale>.75)return en.setScale(en.scale>.9?.85:.7),"scale "+en.scale;if(ri!=="low"){ri=ri==="high"?"mid":"low";let i=en.bloom.enabled;return en.setTier(ri),en.bloom.enabled=i,Cf(),"horde "+ri}return en.bloom.enabled?(en.bloom.enabled=!1,"bloom off"):null},Ic?38:21);function Nf(){let i=Hn.getContext(),t=new Uint8Array(4);return Hn.setRenderTarget(null),i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,t),performance.now()}var Ua=!1;window.__bench=i=>{Ua=!0;for(let n=0;n<4;n++)Cr(1/60);let t=Nf();for(let n=0;n<i;n++)Cr(1/60);let e=(Nf()-t)/i;return Ua=!1,e};window.__benchDetail=i=>{Ua=!0;let t={sim:0,horde:0,actors:0,hud:0,draw:0,all:0},e=[],n=[],s=0,r=0;for(let l=0;l<i;l++){Cr(1/60);for(let c in t)t[c]+=Rs[c];e.push(Rs.all),n.push(Rs.sim),s+=Hn.info.render.calls,r+=Hn.info.render.triangles}for(let l in t)t[l]=+(t[l]/i).toFixed(3);let a=Nf();for(let l=0;l<i;l++)en.render();let o=(Nf()-a)/i;return Ua=!1,e.sort((l,c)=>l-c),{cpu:t,cpuP95:+e[Math.floor(i*.95)].toFixed(2),simStepMax:+Math.max(...n).toFixed(2),pictureOnly:+o.toFixed(2),calls:Math.round(s/i),tris:Math.round(r/i),horde:{...nl.stats,ms:void 0},tier:ri,scale:en.scale,size:[Hn.domElement.width,Hn.domElement.height]}};window.__step=(i=1/30,t=1,e=!0)=>{Ua=!0;for(let n=0;n<t;n++)Cr(i,e&&n===t-1);return w0()};window.__hold=i=>{Ua=i};function w0(){let i=ln.state,t=An.units[ln.me];return{tier:ri,scale:en.scale,phase:i.phase,wave:i.wave,time:i.time,me:ln.me,x:t.x,z:t.z,dark:i.zones.map((e,n)=>e.dark?n:-1).filter(e=>e>=0),gates:i.gates.map(e=>Math.round(e.hp)),tower:Math.round(i.tower.hp),alive:Math.round(i.stats.alive),horde:nl.stats,foes:i.foes.length,ms:zf.avg(),steps:zf.steps}}window.__info=w0;window.__sim=()=>ln.sim;window.__view=i=>Object.assign(Be,i);function cS(i){let t=i.getContext("2d"),e=t.getImageData(0,0,i.width,i.height),n=e.data,s=n[0]+5,r=n[1]+5,a=n[2]+5;for(let o=0;o<n.length;o+=4)n[o]=Math.max(0,n[o]-s),n[o+1]=Math.max(0,n[o+1]-r),n[o+2]=Math.max(0,n[o+2]-a),n[o+3]=Math.min(255,Math.max(n[o],n[o+1],n[o+2])*9);t.putImageData(e,0,0)}async function hS(){let i={},t=new Wn(26,en.W/en.H,1,60),e=en.composer.passes[0],n=Dn.background,s=[As.intensity,di.intensity,Dn.fog.density,Qs.vg.value],r=new Q(0,600,0);t.layers.enable(1),e.camera=t,Dn.background=new Ft(0),As.intensity=2.6,di.intensity=5,Dn.fog.density=0,Qs.vg.value=0,di.position.set(-120,230,160);let a=As.color.clone();Xt&&As.color.set("#cdbfa6");let{anvil:o,rain:l,wick:c,owl:h,TEAM:u}=await Promise.resolve().then(()=>(ko(),Qu)),f={anvil:[o,19,1,.75],rain:[l,21,1.2,.8],wick:[c,14,.9,.45],owl:[h,23,.1,.7]};for(let d of xr){let[x,p,m,v]=f[d],b=x(u.me);b.position.copy(r),b.rotation.y=v,d==="owl"&&(b.userData.setAltitude(.9),b.userData.spin(.3)),d==="wick"&&b.userData.pose(.4,"stand"),b.traverse(y=>{y.castShadow=!1,y.isMesh&&y.material.isShaderMaterial&&d==="owl"&&(y.visible=!1)}),Dn.add(b);let E=Math.min(1,en.W/en.H/1.35);t.position.set(0,r.y+m+Math.sin(.52)*p/E,Math.cos(.52)*p/E),t.lookAt(0,r.y+m,0),en.render();let T=document.createElement("canvas"),I=Hn.domElement.height,A=Math.min(Hn.domElement.width,I*4/3);T.width=480,T.height=360,T.getContext("2d").drawImage(Hn.domElement,(Hn.domElement.width-A)/2,(I-A*.75)/2,A,A*.75,0,0,480,360),Xt&&cS(T),i[d]=Xt?T.toDataURL("image/png"):T.toDataURL("image/jpeg",.85),b.removeFromParent(),await jo()}return e.camera=Lf,Dn.background=n,[As.intensity,di.intensity,Dn.fog.density,Qs.vg.value]=s,As.color.copy(a),Xt?pi.placeSun():di.position.set(170,230,-120),i}var uS=wi.has("seed")?+wi.get("seed"):void 0,fS=wi.has("slot")?+wi.get("slot"):null,mv=!1;async function p0(i,t){let e=await lv({kind:i,name:t,slot:fS,watch:wi.get("bots")==="1",...mv?{}:{seed:uS,skip:+(wi.get("t")??0)}});mv=!0,ln?.close(),ln=e,Js=!1,_v(),yv(ln.state),Xt&&(Df=0,pi.jump(ln.state.zones),pi.past(ln.state.stats.killed),as.market.reset(),pi.moved());for(let n of ra)n.t=We-99;if(b0("play"),ln.me<0)throw new Error("no seat")}var b0=i=>{document.body.className=i+(Xt?" daylight":"")};function dS(){let i=(t,e)=>{try{localStorage.setItem(t,e)}catch{}};for(let t of["night","day"]){let e=Object.assign(document.createElement("button"),{type:"button",textContent:Wt.time[t]}),n=t==="day"===Xt;e.setAttribute("role","radio"),e.setAttribute("aria-checked",n),wn("time").append(e),e.onclick=()=>{if(i("ls.time",t),n)return;let s=document.querySelector("[name=kind]:checked")?.value;s&&i("ls.kind",s),i("ls.name",wn("nick").value.trim());let r=new URLSearchParams(location.search);r.set("time",t),location.search=r.toString()}}}async function pS(){let i=window.__load={},t=performance.now(),e=h=>{let u=performance.now();i[h]=Math.round(u-t),t=u},n=wn("start");n.querySelector("h1").textContent=Wt.title,n.querySelector("p").textContent=Wt.sub,wn("enter").textContent=Wt.loading,wn("again").textContent=Wt.again,wn("nick").placeholder=Wt.name,wn("nick").value=localStorage.getItem("ls.name")??"",wn("hint").textContent=Ic?Wt.touch:Wt.keys,If&&b0("play"),dS(),await jo(),await jo(),e("page"),Fe=rx(Dn,{dust:en.tier.dust}),as=J1(Dn,Hn);for(let h=0;h<38;h++)ra.push(new v0(h));gv=Ix(Dn),await jo(),e("city"),An=px(Dn,Fe,()=>ri),Xt&&(cv(Dn),pi=hv({scene:Dn,stage:en,fx:Fe,world:as,sun:di,hemi:As}));for(let h of An.warm())await jo();Cf(),e("models");let s=await hS();e("faces"),wn("kinds").innerHTML=xr.map((h,u)=>`<label><input type="radio" name="kind" value="${h}" ${h===(localStorage.getItem("ls.kind")??"anvil")?"checked":""}><img alt="" src="${s[h]}"><b>${Wt.kind[h]}</b><span>${Wt.role[h]}</span><i></i></label>`).join(""),Ts=Nx({stage:en,faces:s,input:()=>ss,on:{mute:()=>Cn.toggle(),muted:()=>Cn.muted,map:()=>{Tf=!Tf}}}),ss=qx(en,{sl:wn("sl"),sr:wn("sr"),ability:wn("ab")},{map:h=>{Tf=h}}),Xt&&pi.moved(),If?await p0(wi.get("kind")??"anvil",wi.get("name")??localStorage.getItem("ls.name")??Wt.you):ln=new Cc({seed:11,watch:!0,skip:96,slot:3}),e("session");let r=An.showcase(Be.focus);if(Cr(1/60),Hn.shadowMap.needsUpdate=!0,Cr(1/60),r(),Fe.blast(Be.focus.x,Be.focus.z,4,"cannon"),Fe.tracer(0,1,0,1,1,1,10,1,1,1,1),Cr(1/60),await jo(),e("shaders"),!uv){let h=()=>(window.__bench(4),Math.min(window.__bench(6),window.__bench(6),window.__bench(6))),u=h();u>(Ic?26:10)&&(ri=ri==="high"?"mid":"low",en.setTier(ri),Cf(),Cr(1/60),u=h(),u>(Ic?26:13)&&ri==="mid"&&(ri="low",en.setTier(ri),Cf()))}e("probe"),document.body.classList.add("ready"),wn("enter").disabled=!1,wn("enter").textContent=Wt.enter;let a=async()=>{if(wn("enter").disabled)return;wn("enter").disabled=!0;let h=document.querySelector("[name=kind]:checked")?.value??"anvil",u=wn("nick").value.trim();localStorage.setItem("ls.kind",h),localStorage.setItem("ls.name",u),Cn.start(),Cn.click(),await p0(h,u||Wt.you),wn("enter").disabled=!1};wn("enter").onclick=a,wn("nick").addEventListener("keydown",h=>{h.key==="Enter"&&a()}),wn("again").onclick=()=>{let h=ln.state.players[ln.me];if(Cn.click(),ln.local)p0(h.kind,h.name);else if(b0("play ready"),ln.state.phase==="dawn"||ln.state.phase==="lost")return};let o=performance.now(),l=0,c=wi.get("perf")==="1"&&document.body.appendChild(Object.assign(document.createElement("pre"),{style:"position:fixed;left:8px;bottom:50px;color:#fff;font:12px monospace;pointer-events:none"}));requestAnimationFrame(function h(u){requestAnimationFrame(h);let f=u-o;o=u,!Ua&&(Cr(Math.min(.1,Math.max(.001,f/1e3))),!uv&&l>30&&zf.frame(f),++l===5&&(window.__ready=w0()),c&&l%15===0&&(c.textContent=`${zf.avg().toFixed(1)} ms \xB7 cpu ${Rs.all.toFixed(1)} \xB7 horde ${Rs.horde.toFixed(1)} \xB7 ${ri} \xD7${en.scale}`))})}pS().catch(i=>{throw console.error(i),wn("enter").textContent=String(i.message??i),i});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
