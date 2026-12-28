// Three art directions. Same keys everywhere, so geometry code never knows which style it is building.
const TEAM = { orange: '#ff7a1a', cyan: '#19c3e6', lime: '#a6e22e', pink: '#ff4f9a' };

export const STYLES = {
  A: {
    name: '雨夜写实', outer: true, team: TEAM,
    pal: {
      walls: ['#8d8375', '#7a5546', '#6f7674', '#8a7a62', '#5f666b', '#75695f'], trim: '#a39a8b', shutter: '#3f5650', roof: '#4b4a49', concrete: '#77756f',
      asphalt: '#2c2e31', patch: '#1f2124', lane: '#b9b4a4', side: '#5d5d5b', curb: '#7c7a74', paving: '#6a655e', joint: '#3b3936',
      glass: '#10161c', lit: ['#ffb765', '#ffd092', '#ff9a4a'], neon: ['#ff5a3c', '#39d5ff', '#ffcf6b'], sign: ['#ff5a3c', '#ff5a3c', '#ffd9a8', '#ff5a3c', '#ff5a3c'], lamp: '#ffb060', litRate: 0.13,
      metal: '#6d7274', dark: '#1d1f21', tank: '#5a4a3c', solar: '#1a2740', rust: '#6b3a22', awning: ['#7d2f28', '#2f5a5c', '#8a6a2c'], white: '#b8b2a6',
      tyre: '#141416', tail: '#7a1510', cars: ['#7b2a22', '#8b8c8a', '#2d4a5c', '#a08a4c', '#3b3d3f'], bus: '#a8792c', wood: '#5a4431', trunk: '#3a2d22', leaf: ['#2f3d27', '#3a4a2c', '#28351f'],
      sand: ['#8d7f63', '#7c7058', '#978a70'], crate: '#6d5a3a', barrier: ['#8b8982', '#b5562a'], rubble: ['#8d8375', '#6f6a62', '#7a5546', '#55524d'], water: '#1b2a30',
      vehicle: '#6b705f', vehicleDark: '#26292a', head: '#fff2d8', sensor: '#7dffb0', uniform: '#59604f', uniformDark: '#3a3f37', skinHuman: '#a87f63',
      skinDead: ['#8f9a86', '#a3a392', '#7d8a7c', '#98907f'], hair: '#5a5450', shirts: ['#6b3d38', '#48586a', '#8b8574', '#4b5a45', '#7a6a4a', '#38383e', '#9a9488', '#5d4660'], trousers: ['#2b3140', '#3a352f', '#24262a', '#4b463c'], eyes: '#ffd27a',
      boss: ['#6d4a48', '#7c5650', '#5a3f42'], bossDark: '#1c1012', bone: '#b9ab8e', sac: '#ffb03a',
    },
  },
  B: {
    name: '桌面沙盘', outer: false, team: TEAM,
    pal: {
      walls: ['#ead9b5', '#d98a66', '#a9c0a4', '#efc77e', '#8fb3bd', '#e3b2a0'], trim: '#f6efdf', shutter: '#3f8a80', roof: '#b9a48a', concrete: '#c9c0b0',
      asphalt: '#6b6a6c', patch: '#5e5d60', lane: '#f3e6b8', side: '#cfc3ae', curb: '#e6dcc9', paving: '#dcc6a0', joint: '#bda680',
      glass: '#4f7f93', lit: ['#ffdf8f', '#ffe9b0'], neon: ['#e8503a', '#2f9fb8', '#f2b632'], sign: ['#e8503a', '#fff3da', '#e8503a', '#fff3da', '#e8503a'], lamp: '#fff1c4', litRate: 0.05,
      metal: '#b7bdbd', dark: '#3d3a3b', tank: '#c0683c', solar: '#34507a', rust: '#a4552d', awning: ['#d9432f', '#2d8f8a', '#e8a22c'], white: '#fbf6ea',
      tyre: '#38363a', tail: '#d23a2a', cars: ['#d2412f', '#f1ead9', '#3c8fb0', '#f0b93a', '#6da86a'], bus: '#f2b22e', wood: '#a87646', trunk: '#8a5f3b', leaf: ['#7fa64a', '#94b956', '#6a9440'],
      sand: ['#dcc592', '#cdb582', '#e6d2a4'], crate: '#c79a58', barrier: ['#ece6d8', '#e8643a'], rubble: ['#ead9b5', '#c9c0b0', '#d98a66', '#b9a48a'], water: '#5fb7c4',
      vehicle: '#8a9a6a', vehicleDark: '#4a5040', head: '#fff6d6', sensor: '#7dffb0', uniform: '#7f8f5c', uniformDark: '#5d6b45', skinHuman: '#e0a883',
      skinDead: ['#a3b795', '#b5c3a3', '#93a988', '#c0c6a8'], hair: '#7a6f66', shirts: ['#c4554a', '#5a7fa6', '#e3d6b8', '#7a9a62', '#d9a24a', '#5a5762', '#b98aa8', '#6fa8a4'], trousers: ['#4a5a7a', '#6a5a48', '#4a484e', '#8a7a5c'], eyes: '#fff7d0',
      boss: ['#a65a5c', '#b96d68', '#8f4c55'], bossDark: '#4a2028', bone: '#f3e4bd', sac: '#ffc23c',
    },
  },
  C: {
    name: '墨线漫画', outer: true, team: { orange: '#ff8a00', cyan: '#00c2e0', lime: '#b4e600', pink: '#ff3f8e' },
    pal: {
      walls: ['#efe0c2', '#d9694a', '#6fa39c', '#e9b44c', '#3f6f78', '#c9b79a'], trim: '#fbf1da', shutter: '#2f5a5c', roof: '#d6c4a0', concrete: '#d8cab0',
      asphalt: '#b7a78c', patch: '#a59579', lane: '#fff6df', side: '#e2d3b4', curb: '#fbf1da', paving: '#e9d9b8', joint: '#b9a582',
      glass: '#22304a', lit: ['#ffd34d', '#ffd34d'], neon: ['#ff3b2f', '#ffd34d', '#ff3b2f'], sign: ['#ff3b2f', '#fff6df', '#ff3b2f', '#fff6df', '#ff3b2f'], lamp: '#ffd34d', litRate: 0.1,
      metal: '#cfd2c4', dark: '#232338', tank: '#d9694a', solar: '#2c3f66', rust: '#d9694a', awning: ['#ff3b2f', '#2f7f86', '#e9b44c'], white: '#fff6df',
      tyre: '#1b1b2c', tail: '#ff3b2f', cars: ['#ff5a3c', '#fff6df', '#3f8f9c', '#e9b44c', '#8a8a9c'], bus: '#ffc233', wood: '#b07a4a', trunk: '#6a4632', leaf: ['#5f8a5a', '#76a066', '#4a7450'],
      sand: ['#e9d9a8', '#dcc88f', '#f3e6bd'], crate: '#d29a4a', barrier: ['#fff6df', '#ff5a3c'], rubble: ['#efe0c2', '#d8cab0', '#d9694a', '#c9b79a'], water: '#5fb3b8',
      vehicle: '#7f9a78', vehicleDark: '#2b3344', head: '#fff6df', sensor: '#00ffc8', uniform: '#8aa57c', uniformDark: '#4c6656', skinHuman: '#f0b48c',
      skinDead: ['#c6e3a8', '#d3e8b4', '#b4d79a'], hair: '#4a4a66', shirts: ['#8f7fc0', '#6f8fc4', '#b86f9a', '#7f86b8', '#c98a7a', '#6c6a9c', '#8fb0c4'], trousers: ['#4a4a78', '#565690', '#3f4a70'], eyes: '#fffbe0',
      boss: ['#a8325a', '#c03f62', '#8a2a52'], bossDark: '#2a0f26', bone: '#fff0c4', sac: '#ffd000',
    },
  },
};
