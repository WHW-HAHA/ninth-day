def patch(p, reps):
    s=open(p,encoding='utf-8').read()
    for a,b in reps:
        assert s.count(a)==1,(p,a[:80],s.count(a)); s=s.replace(a,b)
    open(p,'w',encoding='utf-8',newline='\n').write(s)
patch('src/night.js',[
("pn=floor((xw?vWP.x:vWP.z)*.5)","pn=floor((xw?vWP.x:vWP.z)*.5+.3)"),
("  cloth: std(","  tower: std({ roughness: 0.8 }, { color: 'diffuseColor.rgb*=mix(.7,1.1,fbm(vec3(vWP.x*1.6,vWP.y*.3,vWP.z*1.6)));', emit: 'totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.82,.58)*mix(.62,.30,smoothstep(10.,38.,vWP.y))*(.55+.45*abs(normal.z));' }),\n  cloth: std("),
("new THREE.CylinderGeometry(0.12, r, len, 40, 1, true)","new THREE.CylinderGeometry(0.12, r, len, 128, 1, true)"),
("s: 1.2 + (1 - p[3]) * 2.6","s: 1.9 + (1 - p[3]) * 2.4"),
("z: e[2], s: 5, c: HOT[0], a: 1 }], true);\n}\nexport function cone","z: e[2], s: 3.2, c: HOT[0], a: 1 }], true);\n}\nexport function cone"),
])
patch('src/district.js',[
("pos: [-262, 205, 300], look: [-2, 0, 22], fov: 36, fog: 0.00125, exposure: 1.5","pos: [-222, 232, 292], look: [0, 0, 14], fov: 38, fog: 0.00105, exposure: 1.75, beam: 0.62"),
("pos: [-42, 45, -128], look: [3, 0, -184], fov: 34, fog: 0.0055","pos: [-13, 40, -128], look: [3, 0, -188], fov: 38, fog: 0.005, exposure: 1.4, beam: 0.62"),
("pos: [-74, 40, 84], look: [4, 13, -4], fov: 40, fog: 0.0042","pos: [-74, 44, 84], look: [6, 13, -4], fov: 40, fog: 0.0036, exposure: 1.45, beam: 2.75"),
("    if (!dark && R() < 0.3) { const s = R() < 0.5 ? -1 : 1;","    const sign = R() < 0.3, s = R() < 0.5 ? -1 : 1, neon = R.pick(P.neon);            // always draw the same numbers, lit or dark\n    if (!dark && sign) {"),
("b.box('glow', R.pick(P.neon), s * w / 2","b.box('glow', neon, s * w / 2"),
("rubble(b, P, R, 100, -30","const RB = rng(5); rubble(b, P, RB, 100, -30"),("rubble(b, P, R, 78, -100","rubble(b, P, RB, 78, -100"),
("up3(z0), dn3(z1), 3 + Math.floor(R() * 4), {","up3(z0), dn3(z1), z0 > 140 ? 2 : 3 + Math.floor(R() * 4), {"),
("up3(z0), dn3(z1), 3 + Math.floor(R() * 5), {","up3(z0), dn3(z1), z0 > 140 ? 2 : 3 + Math.floor(R() * 5), {"),
("b.add('wall', 'cyl', i % 2 ?","b.add('tower', 'cyl', i % 2 ?"),
("b.add('metal', 'cone', '#a34632'","b.add('tower', 'cone', '#a34632'"),
("const a = 0.62; cone(fx, BEACON, [BEACON[0] + s * Math.cos(a) * 230, 22, BEACON[2] - s * Math.sin(a) * 230], '#ffeec4', 22, 0.75);","const a = view.beam; cone(fx, BEACON, [BEACON[0] + s * Math.cos(a) * 240, 40, BEACON[2] - s * Math.sin(a) * 240], '#ffeec4', 11, 0.34);"),
("VKEY === 'top' ? 1.1 : 0.7","VKEY === 'top' ? 1.1 : 0.95"),
])
s=open('src/district.js',encoding='utf-8').read(); assert s.count("team, x, 0.1, z,")==3; s=s.replace("team, x, 0.1, z,","team, x, 0.26, z,"); open('src/district.js','w',encoding='utf-8',newline='\n').write(s)
