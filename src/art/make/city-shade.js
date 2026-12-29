// 城市模式的着色片段（C-079；STYLE 0.2「干净、平、成块」）：墙、金属、地面在城市里的表面，昼夜共用一套，明暗由灯光决定。
// 第八街区的沙漠着色（泥砖洞、朝上的面积黄沙、大片污渍、沙地贴图）不适合城市，城市关卡的材质改用这里的片段。
// 只用 look.js 着色前言里昼夜都有的东西：vWP（世界坐标）、vWN（世界法线）、fbm()、vn()；不采样任何贴图。
//
// 接入（由接入的人在 src/game/look.js 里做，本文件不改游戏）：
//   import { cityShade } from '../art/make/city-shade.js';
//   const CS = cityShade();
//   城市关卡里：wall / tower 的 color 换成 CS.wall.color（tower 原有的洗光 emit 保留）；metal 换成 CS.metal.color；
//   ground 换成 BLOOD_READ + CS.ground.color + BLOOD（血迹读写照旧），rough 用 CS.ground.rough；其余选项（xray、power）不变。
//   同时：outside() 的场地边界按城市给；白昼地面不再采样沙地贴图（DU.tGround / DU.tStain）。
// 预览页 tools/shanghai-page.js 就是这样用的：surface(new THREE.MeshStandardMaterial({ vertexColors: true }), CS.wall, { xray: true })。
const HASH = 'fract(sin(dot(floor(pj),vec2(12.9898,78.233)))*43758.5453)';
export function cityShade(o = {}) {
  const pw = (o.panelW ?? 4.8).toFixed(2), ph = (o.panelH ?? 3.6).toFixed(2), slab = (o.slab ?? 6).toFixed(2);
  return {
    // 墙：预制混凝土大板。立面有板缝、每块板深浅略不同、锈水痕只在板缝边上、墙脚 2.4 米以内发暗；屋面是方格缝，没有积沙。
    wall: { color: `if(abs(normalize(vWN).y)<.5){vec2 pj=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)/${pw},vWP.y/${ph}),pq=abs(fract(pj)-.5);
      diffuseColor.rgb*=(1.-.30*max(step(.488,pq.x),step(.482,pq.y)))*(.93+.14*${HASH})*mix(.97,1.03,fbm(vWP*.83));
      float rs=smoothstep(.72,.86,fbm(vec3(vWP.x*1.7,vWP.y*.09,vWP.z*1.7)+5.))*max(step(.44,pq.x),step(.42,pq.y));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.66,.48,.36),rs*.5);
      diffuseColor.rgb*=1.-.32*(1.-smoothstep(0.,2.4,vWP.y));
    }else{vec2 pj=vWP.xz/${pw},pq=abs(fract(pj)-.5);diffuseColor.rgb*=(1.-.16*max(step(.49,pq.x),step(.49,pq.y)))*(.95+.08*${HASH})*mix(.96,1.04,fbm(vWP*.36));}` },
    // 金属：涂装的钢。很淡的深浅，锈只有零星几点。
    metal: { color: 'diffuseColor.rgb*=mix(.84,1.10,fbm(vWP*2.2));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.085,.035),smoothstep(.70,.80,fbm(vWP*2.6+4.))*.25);', rough: 'roughnessFactor*=.85+.4*fbm(vWP*1.3);' },
    // 地面：混凝土大板和沥青。板缝一格 ${slab} 米，每块板深浅略不同，零星水渍；没有裂纹网、没有沙。
    ground: { color: `{vec2 pj=vWP.xz/${slab},pq=abs(fract(pj)-.5);vec2 pw2=fwidth(pj);float jt=max(smoothstep(.5-pw2.x*1.5-.006,.5,pq.x),smoothstep(.5-pw2.y*1.5-.006,.5,pq.y))*(1.-smoothstep(.05,.25,max(pw2.x,pw2.y)));
      diffuseColor.rgb*=(1.-.34*jt)*(.94+.10*${HASH})*mix(.92,1.06,fbm(vWP*vec3(.5,1.,.5)));diffuseColor.rgb*=1.-.18*smoothstep(.60,.74,fbm(vWP*.21+31.));}`, rough: 'roughnessFactor=mix(.55,.9,fbm(vWP*vec3(.33,1.,.33)+20.));' },
  };
}
