import { layoutOf } from 'file:///E:/last-street/src/shared/layout.js';
const H=744,d=H/(2*Math.tan(Math.PI/12)*10.4*(H/1080)**.4),P=55*Math.PI/180,ey=d*Math.sin(P),ez=d*Math.cos(P);
for(const city of ['block8','shanghai','tokyo']){const L=layoutOf(city),N=L.grid.n,W=L.grid.walk,B=L.solids.filter(b=>b.h>3);
 const hid=(b,ex,eyy,ezz,x,y,z)=>{let t0=0,t1=1;const D=[ex-x,eyy-y,ezz-z];let o,q;if(b.f){const[fx,fz]=b.f,u=x-b.x,v=z-b.z;o=[u*fz-v*fx,u*fx+v*fz];q=[D[0]*fz-D[2]*fx,D[0]*fx+D[2]*fz];}else{o=[x-(b.x0+b.x1)/2,z-(b.z0+b.z1)/2];q=[D[0],D[2]];}
  const w=b.f?b.w/2:(b.x1-b.x0)/2,e=b.f?b.d/2:(b.z1-b.z0)/2;for(const[a,s,m]of[[o[0],q[0],w],[o[1],q[1],e]]){if(Math.abs(s)<1e-9){if(Math.abs(a)>m)return false;continue;}let p=(-m-a)/s,r=(m-a)/s;if(p>r)[p,r]=[r,p];t0=Math.max(t0,p);t1=Math.min(t1,r);}t1=Math.min(t1,(b.h-y)/D[1]);return t1>t0;};
 let seed=5;const R=()=>(seed=seed*16807%2147483647)/2147483647,home=[];for(let c=0;c<N*N;c++)if(W[c]&&L.zoneAt(L.cellX(c),L.cellZ(c))<255)home.push(c);
 const res=[];let hiddenStart=0,tot=0,late=0;const spots=250;let bad=0,worst=0;
 for(let k=0;k<spots;k++){const c=home[(R()*home.length)|0],px=L.cellX(c),pz=L.cellZ(c),ex=px,ezz=pz+ez,near=B.filter(b=>Math.hypot((b.x0+b.x1)/2-px,(b.z0+b.z1)/2-pz)<140);
  const g=near.map(b=>{let h=0,m=0;if(hid(b,ex,ey,ezz,px,1,pz)){m=1;h++}for(let i=0;i<8;i++){const x=px+4*Math.sin(i*Math.PI/4),z=pz+4*Math.cos(i*Math.PI/4),cc=L.cellOf(x,z);if(cc>=0&&!L.grid.solid[cc]&&hid(b,ex,ey,ezz,x,1,z))h++;}return{b,h,m}}).filter(o=>o.h).sort((a,b)=>b.m-a.m||b.h-a.h).slice(0,2).map(o=>o.b),solid=near.filter(b=>!g.includes(b));
  const dist=new Map([[c,0]]),par=new Map(),Q=[c];while(Q.length){let bi=0;for(let i=1;i<Q.length;i++)if(dist.get(Q[i])<dist.get(Q[bi]))bi=i;const a=Q.splice(bi,1)[0],da=dist.get(a);if(da>40)continue;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const t=a+i+j*N;if(!W[t]||(i&&j&&(!W[a+i]||!W[a+j*N])))continue;const q=da+4*Math.hypot(i,j);if(q<(dist.get(t)??1e9)){if(!dist.has(t))Q.push(t);dist.set(t,q);par.set(t,a);}}}
  const vis=a=>!solid.some(b=>hid(b,ex,ey,ezz,L.cellX(a),1.6,L.cellZ(a)));let sb=99;for(const[a0,q]of dist){if(q<26||q>31)continue;tot++;let a=a0,last=-1;while(a!==c){if(!vis(a)){last=dist.get(a);break;}a=par.get(a);}
   if(last<0)continue;hiddenStart++;
   // from start inwards: nearest hidden cell on the path
   let m=99;a=a0;while(a!==c){if(!vis(a))m=Math.min(m,dist.get(a));a=par.get(a);}res.push(m);sb=Math.min(sb,m);}
  if(sb<=12)bad++;if(sb<=6)worst++;}
 res.sort((a,b)=>a-b);const sh=x=>(100*res.filter(v=>v<=x).length/tot).toFixed(1);console.log(city,'cam d',d.toFixed(0),'paths',tot,'hidden somewhere %',(100*hiddenStart/tot).toFixed(0),'last hidden within 6/8/12/16/20 m, % of all paths',[6,8,12,16,20].map(sh).join(' '),'spots with a path <=12:',(100*bad/spots).toFixed(0)+'%','<=6:',(100*worst/spots).toFixed(0)+'%');}
