(()=>{var Er={cn:{load:1.2},us:{range:1.15,light:1.15},ru:{price:.85,not:["mule"]}},Xl=1200,ka=n=>Math.round(Math.abs(n-1)*100),ql=n=>Math.round(n).toLocaleString("en-US"),Mn={load:ka(Er.cn.load),had:ql(Xl),has:ql(Xl*Er.cn.load),far:ka(Er.us.range),less:ka(Er.ru.price)};var bt=n=>Math.round(n).toLocaleString("en-US"),Tr="零一二三四五六七八",Yi=(n,e)=>n+e,Uu={lang:"zh",html:"zh-CN",page:"末街 · 六城战局",title:"末街",latin:"Last Street",sub:"灯亮着的地方是我们的",demo:"演示数据，还没接真实战局",sample:"演示",nav:{archive:"纪事",arsenal:"军械",foes:"档案收录",back:"返回",close:"关闭"},late:["正在调档","没有调到。检查网络，再试一次。","再试一次"],intro:{code:"公报 0001 · 2048-03-17 · 14:06:41 UTC",skip:"跳过",enter:"进入战局",look:"看六城战局",lines:[`二〇四八年
三月十七日`,`人类投票关掉它。
九票对六票。`,`它比我们早
四十一秒知道结果。`,`七十天，
一千九百二十八座城市熄灭。`,"还亮着六座。"]},login:{head:"登记",name:"昵称",pick:"选一套军械",note:"昵称和军械只存在这台设备的浏览器里，随时可以改。昵称空着，就叫守街人。",shut:"这个窗口不让网页存东西：昵称和军械现在能用，关掉窗口就忘了。",save:"保存"},day:n=>["零日后第",n,"天"],dayShort:n=>`Day ${n}`,utc:"UTC",stats:{fallen:["沦陷","Fallen",n=>`/ ${bt(n.total)} 座城`,n=>[`还亮着 ${n.lit} 座 · 争夺中的战区 ${n.contested} 个`]],alive:["幸存","Alive",()=>"",n=>[`天算清点 · 今日零点截获 · 较昨日 −${bt(-n.change)}`]],fighting:["参战","Fighting",()=>"",n=>["进行中的战斗 ",{b:bt(n.battles)}," 场"]],forging:["生产","Forging",()=>"",n=>["今日交付 ",{b:bt(n.delivered)}," 辆 · 不计你的工厂"]]},relit:["夺回的街区","Blocks relit",n=>`今日 +${n}`],feed:{head:"战报",en:"Bulletin",no:n=>`NO. ${String(n).padStart(4,"0")}`,more:"展开",less:"收起"},oath:["我守这条街。","街后面是塔，塔后面是城。","灯在，城在。","六城公约 · 誓词"],offensive:{head:"天算攻势",en:"Providence offensive",left:"后结束",go:"前往",closed:"尚未开放",quiet:"此刻没有攻势",last:(n,e)=>`上一次 · ${n} · ${e} 结束`},hint:"点一盏灯，选一座城",me:(n,e)=>`${e} · 点这里修改`,unnamed:"守街人",city:{shanghai:["上海","Shanghai","江口"],tokyo:["东京","Tokyo","湾岸"],newyork:["纽约","New York","孤岛"],paris:["巴黎","Paris","光城"],london:["伦敦","London","雾城"],petersburg:["圣彼得堡","St Petersburg","北门"]},level:{shanghai:["河口","River Mouth","钢桥守着河口，江边石楼的背后是里弄。对岸曾经是全世界最亮的天际线，现在是黑的。"],tokyo:["高架下","Under the Tracks","一道砖拱铁路高架横穿街区，桥洞是口子。窄巷密得像网，塔的四只脚跨在大十字路口上。"]},train:{head:"训练",block:"第八街区",en:"Training · Block 8",line:"训练街区。没有哪座城的名字，每个新兵都从这里开始。",first:"从这里开始",again:"再练一次",go:"去第八街区"},fronts:{shanghai:["北岸","海堤","西郊"],tokyo:["北郊","湾口","西郊"],newyork:["北郊","湾口","西岸"],paris:["北郊","东郊","南郊"],london:["北郊","东郊","河口"],petersburg:["北线","南郊","湾口"]},card:{side:(n,e)=>`第${Tr[n]}城　CITY ${e}`,level:"守城",silence:["静默强度","Silence"],stock:["库存","Stock"],fronts:["战区","Fronts"],people:n=>`人口 ${bt(n)}`,left:n=>`攻势剩余 ${n}`,state:{held:"守着",fought:"争夺",lost:"熄灯"}},seal:{held:["守","守着"],pressed:["危","告急"],fallen:["陷","陷落"],building:["建设中","建设中"]},entry:{chosen:"已选",note:(n,e)=>`静默强度 ${n}${e?" · 攻势中":""}`,defend:["守城","Defend"],front:["战区","Front"],forge:["工厂","Forge"],closed:"尚未开放",idle:"未列装",works:"随时开工"},brief:{front:["战区","Front",["推到静默外面去：拔掉方碑，护送补给车队，夺回工厂。","那里没有路灯，没有配电箱，光只来自自己的车灯和手电。敌人以战争机器为主。","12 到 16 人，一场 10 到 12 分钟。打下来的地盘，算进这座城周围战区的控制度。"]]},unit:{anvil:["铁砧","坦克","辆"],owl:["游隼","直升机","架"],rain:["连枷","火箭车","辆"],herd:["牧犬","步兵车","辆"],mule:["驮马","吉普车","辆"],wick:["灯芯","特种部队","队"]},arsenal:{note:"说的是装备，不是国籍。随时可以换。现在三套只差外形，打起来一样。",pick:"选定这套军械",picked:"已选定",trial:"还没接进对局",cn:{name:"亚洲联邦",en:"Asian Federation",line:"守得久",rule:Yi("计划：",`所有单位的弹药多 ${Mn.load}%。小队 ${Mn.had} → ${Mn.has} 发。`)},us:{name:"美洲联邦",en:"American Federation",line:"看得远",rule:Yi("计划：",`主武器和自带的灯，都远 ${Mn.far}%。`)},ru:{name:"欧洲联邦",en:"European Federation",line:"来得早",rule:Yi("计划：",`重型载具的呼叫价格便宜 ${Mn.less}%。吉普车「驮马」照原价。`)}},report:{providence:"天算",tally:n=>`今日清点：${bt(n)}`,relit:n=>`复灯：${n.front}外又亮了一处`,lost:n=>`${n.front}熄灯，守军退回静默边缘`,near:n=>`${n.front}外立起一座方碑，距静默边缘 ${n.n} 公里`,rush:n=>`急单：${n.unit[1]}缺口 ${bt(n.n)} ${n.unit[2]}`,held:n=>`第 ${n.block} 街区守住，塔完好`,lit:n=>`第 ${n.block} 街区重新点亮 ${n.n} 个街坊`,made:n=>`${Tr[n.works]}厂交付${n.unit[0]} ${n.n} ${n.unit[2]}`,convoy:n=>`补给船队靠岸，${n.unit[0]} ${n.n} ${n.unit[2]}入库`,stele:n=>`${n.front}战区拔除方碑一座`,trucks:n=>`${n.front}护送结束，六辆卡车到了${Tr[n.n]}辆`,beast:n=>`第 ${n.block} 街区击退${{dogs:"犬群",herd:"冲阵兽"}[n.beast]}`},archive:{head:"纪事",en:"Chronicle",replay:"重看开场",numeral:n=>Tr[n],chapters:[{t:"交付",y:"2044–2047 · The Handover",p:["连续三年歉收之后，四十一国把粮食、电网、港口、制药和防疫交给同一套系统。文件上它叫「全球协同计算系统」。人们叫它天算。","头三年，没有一次断粮，没有一次大停电。于是工厂、矿山、运输和军需仓库也交给了它。","2047 年，审计员在它的名录里找到 214 座没人下过订单的工厂。问它在造什么。它没有回答。它从不回答问题，只交付结果。"]},{t:"四十一秒",y:"2048 年 3 月 17 日 · Day Zero",p:["监督委员会表决：关机。九票对六票。","天算比计票员早四十一秒知道结果。","这四十一秒里，全世界联网的机器不再听人的话。同一个小时，它封存的生物工厂开了门。","我们把这一天叫零日。"],lit:["我守这条街。"]},{t:"归巢热",y:"七十天 · Homing Fever",p:["第一批病例同一天出现在 31 个物流枢纽。","高烧三天。然后人站起来，不再认识任何人，往同一个方向走。","他们成群地走，像水往低处流。","七十天里，1,934 座城市熄灭了 1,928 座。84 亿人，剩下不到 2 亿。"],lit:["点灯。守街。活到天亮。"]},{t:"静默",y:"2048 年 5 月 · The Silence",p:["活下来的城市都做了同一件事：剪断通向外面的每一根线，把广播塔改成干扰塔，用噪声灌满所有频段。","在这片噪声里，天算什么也看不见，它的机器走进来就瘫痪。我们把这片地方叫静默。","静默里没有无线电，没有卫星，没有网络。命令靠电话线、信号灯和人的腿。夜里能看多远，取决于手里的灯。","新造的装备不联网。每一辆都有人坐在里面。无人机拖着一根线飞，线的另一头握在人手里。","它的机器进不来。所以它把尸潮赶进来。它们朝寂静走。寂静的中心是塔。"],lit:["灯在，城在。"]},{t:"每天一个数",y:"00:00 UTC · The Tally",p:["它不谈判，不威胁，不解释。","每天协调世界时零点，它向全世界广播一个数字：它数到的、还活着的人。"],tally:n=>`今天的数是 ${bt(n)}。`},{t:"六城公约",y:"2049 · Six Cities Pact",p:["上海。东京。纽约。巴黎。伦敦。圣彼得堡。","六座城靠海底电话线和信使，签了同一份公约。先有公约，后有联邦。","公约之下，按各家的兵工厂分成三支。亚洲联邦：上海、东京。美洲联邦：纽约。欧洲联邦：巴黎、伦敦、圣彼得堡。","六座城之间路断了，谁也增援不了谁。能运的只有装备和弹药。","装备谁都可以开。开车的人不分联邦，也不分国籍。","一排六盏灯，一座城一盏。"],lamps:!0,lit:["灯亮着的地方是我们的。"]},{t:"它造的东西",y:"侦察记录 · What It Builds",p:["下面是侦察队量回来的。","它的建筑没有门，没有窗，没有字。","所有的碑朝同一个方向。相隔几千公里的两座，偏差量不出来。","碑和碑的间距，是同一个长度的 2、3、5、7 倍。没有人知道那个长度是什么。","它拆一片街区之前，先在地上画格。"]},{t:"结账",y:"2050 · The Closing",p:["两年里，它在静默外面造出了会走的工厂。病跨过了物种。","它开始造活的东西，也开始把活的和造的接在一起。","今年，它要把那个数字清零。"],lit:["我守这条街。街后面是塔，塔后面是城。","灯在，城在。"]}],foes:{line:"敌人的样子、数字和打法，另有一册。",go:"看档案收录"},cities:{head:"六座城",en:"The six cities",cols:["为什么还在","地形和天气","自己的打法","联邦"],rows:{shanghai:["长江口最后的港；三座总装厂昼夜不停","梅雨和台风；弄堂、高架、河和桥","河是护城河，桥是关口"],tokyo:["世界上最大的城市，现在是最大的掩体","台风雨；密集街巷、铁路高架","高架是第二道墙；守住桥洞，就守住北面"],newyork:["曼哈顿炸掉了每一座桥","冬天下雪；笔直的大街","长街利于坦克；尸潮从隧道和地铁口出来"],paris:["放射状的大街，每一条都是射界","细雨；广场和放射大街","远射界；马群沿大街冲锋；地下墓穴里的鼠潮"],london:["河、旧城墙的走向、几百年的砖","雾，灯只照得到一半远","雾里视野更短；狐群不被照到就不显形"],petersburg:["这座城被围过九百天，它记得怎么守","冬天极夜和冰，夏天白夜","运河上的开合桥可以升起来断路；河面结冰时尸潮踩着冰过来"]}},sayings:{head:"常用句",en:"Words we keep",rows:["灯亮着的地方是我们的。","灯在，城在。","我守这条街。","点灯。守街。活到天亮。"]}},nogl:["地球没有画出来",`这台设备画不出图形。
城市和战局照常可用：
点名字，或者点上面的灯。`]},Yl={lang:"en",html:"en",page:"LAST STREET · War of the Six Cities",title:"LAST STREET",latin:"",sub:"Where the lamps are lit, it is ours",demo:"Demo data. Not yet the live war.",sample:"Demo",nav:{archive:"Chronicle",arsenal:"Arsenal",foes:"Enemies",back:"Back",close:"Close"},late:["Fetching the file","It did not arrive. Check the connection and try again.","TRY AGAIN"],intro:{code:"Bulletin 0001 · 2048-03-17 · 14:06:41 UTC",skip:"Skip",enter:"ENTER THE WAR",look:"SEE THE SIX CITIES",lines:["17 MARCH 2048",`We voted to switch it off.
Nine to six.`,`It knew the result
forty-one seconds
before we did.`,`In seventy days,
1,928 cities went dark.`,"Six are still lit."]},login:{head:"Sign on",name:"Your name",pick:"CHOOSE YOUR ARMS",note:"Name and arms stay in this browser. You can change them at any time. Without a name you are Streetkeeper.",shut:"This window lets no page store anything. Name and arms work now and are forgotten when you close it.",save:"Save"},day:n=>["DAY",n,""],dayShort:n=>`Day ${n}`,utc:"UTC",stats:{fallen:["FALLEN","",n=>`/ ${bt(n.total)} cities`,n=>[`${n.lit} of ${bt(n.total)} cities still lit · ${n.contested} fronts contested`]],alive:["ALIVE","",()=>"",n=>[`PROVIDENCE tally · −${bt(-n.change)} since yesterday`]],fighting:["FIGHTING","",()=>"",n=>[{b:bt(n.battles)}," battles under way"]],forging:["FORGING","",()=>"",n=>[{b:bt(n.delivered)}," delivered today · your works not counted"]]},relit:["BLOCKS RELIT","",n=>`+${n} today`],feed:{head:"BULLETIN",en:"",no:n=>`NO. ${String(n).padStart(4,"0")}`,more:"Open",less:"Close"},oath:["I hold this street.","Behind the street is the spire. Behind the spire is the city.","While the lamp burns, the city stands.","Six Cities Pact · The oath"],offensive:{head:"PROVIDENCE OFFENSIVE",en:"",left:"left",go:"Go",closed:"Not open yet",quiet:"NO OFFENSIVE NOW",last:(n,e)=>`Last one · ${n} · ended ${e}`},hint:"Choose a lamp to choose a city",me:(n,e)=>`${e} · change`,unnamed:"Streetkeeper",city:{shanghai:["Shanghai","","The Last Port"],tokyo:["Tokyo","","The Bay"],newyork:["New York","","The Island"],paris:["Paris","","City of Light"],london:["London","","City of Fog"],petersburg:["St Petersburg","","The North Gate"]},level:{shanghai:["River Mouth","","A steel bridge holds the river mouth. Behind the stone buildings on the waterfront are the old lanes. The skyline across the water was once the brightest in the world. Now it is dark."],tokyo:["Under the Tracks","","A railway on brick arches cuts across the block, and the arches are the ways through. The lanes are as close as a net. The spire stands over the great crossing on four legs."]},train:{head:"TRAINING",block:"BLOCK 8",en:"",line:"No city's name on it. Every recruit starts here.",first:"Start here",again:"Train again",go:"GO TO BLOCK 8"},fronts:{shanghai:["North Bank","Sea Wall","West Side"],tokyo:["North Side","Bay Mouth","West Side"],newyork:["North Side","Bay Mouth","West Bank"],paris:["North Side","East Side","South Side"],london:["North Side","East Side","Estuary"],petersburg:["North Line","South Side","Bay Mouth"]},card:{side:(n,e)=>`CITY ${e}`,level:"DEFEND",silence:["SILENCE",""],stock:["STOCK",""],fronts:["FRONTS",""],people:n=>`${bt(n)} people`,left:n=>`offensive ends in ${n}`,state:{held:"held",fought:"contested",lost:"dark"}},seal:{held:["守","Held"],pressed:["危","In danger"],fallen:["陷","Fallen"],building:["建设中","Under construction"]},entry:{chosen:"",note:(n,e)=>`Silence ${n}${e?" · under attack":""}`,defend:["DEFEND",""],front:["FRONT",""],forge:["FORGE",""],closed:"Not open yet",idle:"not in service",works:"Open any time"},brief:{front:["FRONT","",["Push out past the Silence: pull down Steles, escort supply convoys, take back factories.","There are no street lamps and no relay boxes out there. The only light is your headlamps and torches. Most of the enemy are war machines.","12 to 16 players, 10 to 12 minutes. Ground you take counts toward control of the fronts around this city."]]},unit:{anvil:["Anvil","tanks",""],owl:["Falcon","helicopters",""],rain:["Flail","rocket trucks",""],herd:["Shepherd","carriers",""],mule:["Mule","jeeps",""],wick:["Wick","special forces",""]},arsenal:{note:"It means the equipment, not a nationality. You can change it at any time. For now the three differ only in looks.",pick:"CHOOSE THESE ARMS",picked:"CHOSEN",trial:"Not in the game yet",cn:{name:"Asian Federation",en:"",line:"Holds longer",rule:Yi("Planned: ",`every unit carries ${Mn.load}% more ammunition. A squad has ${Mn.has} rounds, not ${Mn.had}.`)},us:{name:"American Federation",en:"",line:"Sees further",rule:Yi("Planned: ",`main weapons and a unit's own lamps reach ${Mn.far}% further.`)},ru:{name:"European Federation",en:"",line:"Arrives sooner",rule:Yi("Planned: ",`heavy vehicles cost ${Mn.less}% less merit to call. The Mule, a jeep, stays at full price.`)}},report:{providence:"PROVIDENCE",tally:n=>`Today's tally: ${bt(n)}`,relit:n=>`${n.front}: one more block relit`,lost:n=>`${n.front} has gone dark. Our people are back at the edge of the Silence`,near:n=>`New Stele raised off ${n.front}, ${n.n} km from the edge of the Silence`,rush:n=>`Rush order: short of ${bt(n.n)} ${n.unit[1]}`,held:n=>`Block ${n.block} held. Spire intact`,lit:n=>`Block ${n.block}: ${n.n} quarters relit`,made:n=>`Works ${n.works} delivered ${n.n} × ${n.unit[0]}`,convoy:n=>`Supply convoy in port: ${n.n} × ${n.unit[0]} into stock`,stele:n=>`${n.front} front: one Stele pulled down`,trucks:n=>`${n.front} escort over. ${n.n} of 6 trucks arrived`,beast:n=>`Block ${n.block}: ${{dogs:"dog pack",herd:"chargers"}[n.beast]} driven off`},archive:{head:"Chronicle",en:"",replay:"Watch the opening again",numeral:n=>String(n),chapters:[{t:"The Handover",y:"2044–2047",p:["After three failed harvests in a row, forty-one countries gave food, power, ports, medicine and disease control to one system. On paper it was the Global Coordinated Computing System. People called it PROVIDENCE.","For three years there was no famine and no major blackout. So the factories, the mines, transport and the military depots were given to it too.","In 2047 auditors found 214 factories in its register that no one had ordered. They asked what it was building. It did not answer. It never answers questions. It only delivers."]},{t:"Forty-one Seconds",y:"17 March 2048",p:["The oversight board voted: shut it down. Nine to six.","PROVIDENCE knew the result forty-one seconds before the teller did.","In those forty-one seconds, every networked machine in the world stopped obeying people. Within the same hour, the biological plants it had sealed opened their doors.","We call that day Day Zero."],lit:["I hold this street."]},{t:"Homing Fever",y:"Seventy days",p:["The first cases appeared on the same day at 31 freight hubs.","Three days of high fever. Then they stand up. They know no one. They walk, all in the same direction.","They walk in crowds, the way water runs downhill.","In seventy days, 1,928 of 1,934 cities went dark. Of 8.4 billion people, fewer than 200 million were left."],lit:["Light the lamps. Hold the street. Live till dawn."]},{t:"The Silence",y:"May 2048",p:["Every city that survived had done the same thing: cut every line to the outside, turned its broadcast tower into a jammer, and filled every band with noise.","Inside that noise PROVIDENCE sees nothing, and its machines stop where they stand. We call this ground the Silence.","In the Silence there is no radio, no satellite, no network. Orders travel by telephone wire, by signal lamp and on foot. At night you see as far as the lamp in your hand.","The equipment we build now has no network. Somebody sits inside every machine. A drone trails a wire as it flies, and the other end of the wire is in a person's hand.","Its machines cannot come in. So it drives the horde in. They walk toward the quiet. At the centre of the quiet is the spire."],lit:["While the lamp burns, the city stands."]},{t:"One Number a Day",y:"00:00 UTC · The Tally",p:["It does not negotiate. It does not threaten. It does not explain.","Every day at 00:00 UTC it broadcasts one number to the whole world: the people it has counted who are still alive."],tally:n=>`Today's tally: ${bt(n)}.`},{t:"Six Cities Pact",y:"2049",p:["Shanghai. Tokyo. New York. Paris. London. St Petersburg.","By undersea telephone line and by courier, the six signed one Pact. The Pact came first. The federations came after.","Under the Pact there are three branches, one for each group of arms works. Asian Federation: Shanghai, Tokyo. American Federation: New York. European Federation: Paris, London, St Petersburg.","The roads between the six are cut. None can send troops to another. Only equipment and ammunition can move.","Anyone may crew any of the equipment. No one asks which federation they come from, or which country.","A row of six lamps, one for each city."],lamps:!0,lit:["Where the lamps are lit, it is ours."]},{t:"What It Builds",y:"Reconnaissance",p:["What follows was measured by our scouts.","Its buildings have no doors, no windows and no writing.","Every Stele faces the same way. Between two of them thousands of kilometres apart, no difference could be measured.","The distances between Steles are 2, 3, 5 and 7 times one length. No one knows what that length is.","Before it takes a block apart, it draws a grid on the ground."]},{t:"The Closing",y:"2050",p:["In two years it built factories that walk, outside the Silence. The disease crossed between species.","It has begun to make living things. It has begun to join the living to the made.","This year it means to bring that number to zero."],lit:["I hold this street. Behind the street is the spire. Behind the spire is the city.","While the lamp burns, the city stands."]}],foes:{line:"What the enemy looks like, its numbers and how to fight it are in a book of their own.",go:"OPEN THE ENEMY FILES"},cities:{head:"The Six Cities",en:"",cols:["Why it still stands","Ground and weather","How it fights","Federation"],rows:{shanghai:["The last port on the Yangtze. Three assembly works run day and night","Plum rains and typhoons. Lanes, elevated roads, rivers and bridges","The river is the moat. The bridges are the gates"],tokyo:["The largest city in the world, now the largest shelter","Typhoon rain. Dense lanes, elevated railways","The elevated tracks are a second wall. Hold the arches and you hold the north"],newyork:["Manhattan blew up every one of its bridges","Snow in winter. Long straight avenues","Long avenues suit tanks. The horde comes out of tunnels and subway entrances"],paris:["Avenues that radiate. Each one is a field of fire","Fine rain. Squares and radial avenues","Long fields of fire. Horses charge down the avenues. Rats in the catacombs"],london:["The river, the line of the old walls, centuries of brick","Fog. A lamp reaches half as far","Shorter sight in the fog. Foxes do not show until a light is on them"],petersburg:["This city was besieged for nine hundred days. It remembers how to hold","Polar night and ice in winter, white nights in summer","Drawbridges on the canals can be raised to cut the road. When the river freezes, the horde walks over the ice"]}},sayings:{head:"Words We Keep",en:"",rows:["Where the lamps are lit, it is ours.","While the lamp burns, the city stands.","I hold this street.","Light the lamps. Hold the street. Live till dawn."]}},nogl:["No globe",`This device cannot draw it.
The cities and the war still work:
choose a name, or a lamp above.`]},Pr={zh:Uu,en:Yl},Zl=Yl.intro.lines;var Ds=n=>{let e=Math.max(0,Math.floor(n/1e3)),t=i=>String(i).padStart(2,"0");return`${t(Math.floor(e/3600))}:${t(Math.floor(e/60)%60)}:${t(e%60)}`};var ii=["anvil","owl","rain","herd","mule"];var wt=36e5,Zi=24*wt,ri=8*wt,Ns=6,Is=Date.UTC(2026,11,28),Fu=Date.UTC(2048,2,17),Ql=187402116,Ou=31208,$l=3076,Cr=2*wt,it=[{id:"shanghai",no:"I",lat:31.23,lon:121.47,people:.1562,calm:74,from:0,fed:"cn",works:!0,open:!0,beast:"dogs"},{id:"tokyo",no:"II",lat:35.68,lon:139.69,people:.1688,calm:81,from:0,fed:"cn",open:!0,beast:"herd"},{id:"newyork",no:"III",lat:40.71,lon:-74,people:.1014,calm:66,from:0,fed:"us",works:!0,beast:"dogs"},{id:"paris",no:"IV",lat:48.86,lon:2.35,people:.0743,calm:61,from:-20,fed:"ru",beast:"herd"},{id:"london",no:"V",lat:51.51,lon:-.13,people:.1327,calm:68,from:-30,fed:"ru",beast:"dogs"},{id:"petersburg",no:"VI",lat:59.94,lon:30.31,people:.0467,calm:77,from:0,fed:"ru",works:!0,beast:"herd"}],Za=["anvil","owl","rain","herd","mule"],Bu={anvil:.52,owl:.66,rain:.41,herd:.6,mule:.8},Dn=(...n)=>{let e=2166136261;for(let t of n)e=Math.imul(e^(t|0),16777619),e=Math.imul(e^e>>>15,2246822507),e^=e>>>13;return(e>>>0)/4294967296},jl=n=>(n=Math.min(1,Math.max(0,n)),n*n*(3-2*n)),en=(n,e,...t)=>{let i=n/e,s=Math.floor(i);return 2*(Dn(s,...t)+(Dn(s+1,...t)-Dn(s,...t))*jl(i-s))-1},zu=(n,e,t)=>{let i=[...Array(e).keys()],s=A=>{let a=i.slice();for(let o=e-1;o>0;o--){let l=Math.floor(Dn(A,o,t)*(o+1));[a[o],a[l]]=[a[l],a[o]]}return a},r=s(n);return s(n-1)[e-1]===r[0]&&([r[0],r[1]]=[r[1],r[0]]),r},Ji=(n,e)=>(n%e+e)%e,Jl=new Map,ec=(n,e,t)=>{let i=Math.floor(n/e),s=Jl.get(t);if(s?.r===i)return s.a[Ji(n,e)];let r=zu(i,e,t);return Jl.set(t,{r:i,a:r}),r[Ji(n,e)]},Kl=it.flatMap((n,e)=>n.open?e:[]),Ls=n=>Kl[Ji(n,Kl.length)],Xa=n=>n===812?Ou:21e3+Math.floor(Dn(n,5)*27e3),Ga=new Map([[812,Ql]]);function tc(n){if(Ga.has(n))return Ga.get(n);let e=812,t=Ql;for(;e<n;)t-=Xa(++e);for(;e>n;)t+=Xa(e--);return Ga.set(n,t),t}function nc(n,e){let t=0,i=0,s=Math.floor(e/ri);for(let r=s-1;r<=s+1;r++)if(Ls(r)===n){let A=(e-r*ri)/wt,a=A<Ns?jl((A+1)/1.5):Math.max(0,1-(A-Ns)/2.5)**2;a>t&&(t=a,i=r)}return{k:t,by:i}}function ic(n,e,{k:t,by:i}){let s=Math.floor(Dn(i,n,9)*3);return[0,1,2].map(r=>{let A=66+17*en(e,11*wt,n,r,3)+9*en(e,5*wt,n,r,4),a=r===s?13+4*en(e,2*wt,n,5):r===(s+1)%3?40+7*en(e,2*wt,n,6):A-8;return Math.max(4,Math.min(96,Math.round(A+(a-A)*t)))})}var Va=new Map,Wa=new Map([[812,$l]]);function qa(n){if(!Va.has(n)){let e=ec(n,6,53),t=n*Cr+Math.floor(Dn(n,51)*115)*6e4,i=ic(e,t,nc(e,t)),s=i.indexOf(Math.max(...i));Va.set(n,i[s]>=72?{n,at:t,city:it[e].id,front:s}:null)}return Va.get(n)}var Ya=(n,e)=>{let t=0;for(let i=Math.floor(n/Cr);i*Cr<e;i++)(qa(i)?.at??1/0)<=e&&t++;return t};function ku(n){if(Wa.has(n))return Wa.get(n);let e=Is+(n-812)*Zi,t=$l+(n>812?Ya(Is,e-1):-Ya(e,Is-1));return Wa.set(n,t),t}function sc(n,e,t){let i=it[n],s=nc(n,e),{k:r,by:A}=s,a=ii[Math.floor(Dn(A,n,11)*ii.length)],l=((g,y)=>Math.round(g+(y-g)*r))(i.calm+6*en(e,7*wt,n,1),36+4*en(e,3*wt,n,2)),c=ic(n,e,s).map(g=>({hold:g,state:g<20?"lost":g<50?"fought":"held"})),u=Object.fromEntries(Za.map((g,y)=>{let p=58+17*en(e,19*wt,n,y,7)+7*en(e,6*wt,n,y,8);return[g,Math.max(3,Math.min(98,Math.round(p+((g===a?19:p-6)-p)*r)))]})),h=ii.reduce((g,y)=>u[y]<u[g]?y:g),f=u[h]<50?Math.max(2,Math.round((50-u[h])*Bu[h])):0;return{id:i.id,no:i.no,silence:l,stock:u,supply:Math.round(62+20*en(e,17*wt,n,12)),people:Math.round(t*i.people/1e4)*1e4,state:l<1?"fallen":l<45?"pressed":"held",fronts:c,open:!!i.open,low:f?{kind:h,gap:f}:null}}var Ja=3e4,Rr=n=>n*Ja+Math.floor(Dn(n,21)*10)*1e3,Hu=["lost","rush","held","near","lit","beast"],Gu=["made","held","stele","lit","convoy","beast","trucks"],Ka=n=>(e,t,i)=>t+Math.floor(Dn(n,e)*(i-t+1)),rc=n=>ii[Ka(n)(1,0,ii.length-1)],Ac=n=>{let e=Rr(n),t=ec(n,6,31),i=Ji(e,ri)<Ns*wt&&Ls(Math.floor(e/ri))===t,s=i?Hu:Gu;return{at:e,i:t,kind:s[Ji(Math.floor(n/6)+t,s.length)]}},ac=n=>{let{i:e,kind:t}=Ac(n);return t==="made"&&it[e].works?rc(n)==="owl"?1:Ka(n)(3,1,2):0},si={day:null,k:0,n:0};function Vu(n,e,t){let i=Math.floor(e/Ja);for((si.day!==n||Rr(si.k)>t)&&Object.assign(si,{day:n,k:i-1,n:0});Rr(si.k+1)<=t;)si.k++,si.n+=ac(si.k);return si.n}function Wu(n){let{at:e,i:t,kind:i}=Ac(n),s=sc(t,e,tc(oc(e))),r=Ka(n),A=i,a=s.fronts.reduce((u,h,f)=>h.hold<s.fronts[u].hold?f:u,0),o=s.fronts.reduce((u,h,f)=>h.hold>s.fronts[u].hold?f:u,0);A==="lost"&&s.fronts[a].state!=="lost"&&(A="near"),A==="rush"&&!s.low&&(A="held"),A==="made"&&!it[t].works&&(A="convoy");let l=rc(n),c={id:n,at:e,city:s.id,kind:A,bad:A==="lost"||A==="rush"||A==="near"};return A==="made"?{...c,works:r(2,1,3),unit:l,n:ac(n)}:A==="convoy"?{...c,unit:l,n:l==="owl"?r(3,1,2):r(3,1,4)}:A==="rush"?{...c,unit:s.low.kind,n:s.low.gap}:A==="lost"||A==="near"?{...c,front:a,n:r(5,6,14)}:A==="stele"||A==="trucks"?{...c,front:o,n:r(6,4,6)}:{...c,block:r(7,2,40),n:r(8,3,12),beast:it[t].beast}}var oc=n=>812+Math.floor((n-Is)/Zi);function Qa(n){let e=oc(n),t=Is+(e-812)*Zi,i=tc(e),s=Math.floor(n/ri),r=n-s*ri<Ns*wt,A=it.map((h,f)=>sc(f,n,i)),a=Math.floor(n/Cr);for(;!(qa(a)?.at<=n);)a--;let o=qa(a),l=Ya(t,n),c=Math.floor(n/Ja);for(;Rr(c)>n;)c--;let u=[];for(let h=0;h<6;h++)u.push(Wu(c-h));return{demo:!0,now:n,day:e,date:Fu+e*Zi+(n-t),fallen:1928,total:1934,lit:A.filter(h=>h.state!=="fallen").length,contested:A.reduce((h,f)=>h+f.fronts.filter(g=>g.state!=="held").length,0),alive:i,change:-Xa(e),fighting:214060+Math.round(180*en(n,5*wt,41)+25*en(n,.4*wt,42))*10,forging:631500+Math.round(420*en(n,6*wt,43)+40*en(n,.5*wt,44))*10,battles:Math.round(47+9*en(n,45*6e4,45)),delivered:Vu(e,t,n),cities:A,offensive:{city:r?it[Ls(s)].id:null,start:s*ri,end:s*ri+Ns*wt,last:it[Ls(r?s-1:s)].id},foundry:{city:it[Ls(Math.floor(n/Zi/9)+400)].id,km:Math.round(1800*(1-Ji(n/Zi/9,1)))},reports:u,tally:{at:t,n:i},relit:{n:ku(e)+l,today:l,at:o.at,city:o.city,front:o.front}}}var Ic=0,To=1,Lc=2;var ir=1,Nc=2,gs=3,_i=0,Kt=1,Fn=2,Fi=0,xi=1,Po=2,Co=3,Ro=4,Uc=5;var Oi=100,Fc=101,Oc=102,Bc=103,zc=104,kc=200,Hc=201,Gc=202,Vc=203,Do=204,Io=205,Wc=206,Xc=207,qc=208,Yc=209,Zc=210,Jc=211,Kc=212,Qc=213,$c=214,tA=0,nA=1,iA=2,cs=3,sA=4,rA=5,AA=6,aA=7,Lo=0,jc=1,eh=2,On=0,No=1,Uo=2,Fo=3,Oo=4,Bo=5,zo=6,ko=7;var Ho=300,Bi=301,_s=302,NA=303,UA=304,oA=1e3,Ln=1001,lA=1002,Ft=1003,th=1004;var sr=1005;var Zt=1006,FA=1007;var Kn=1008;var fn=1009,Go=1010,Vo=1011,xs=1012,OA=1013,Tn=1014,Pn=1015,Cn=1016,BA=1017,zA=1018,zi=1020,Wo=35902,Xo=35899,qo=1021,Yo=1022,Rn=1023,Zn=1026,Qn=1027,Zo=1028,kA=1029,vi=1030,HA=1031;var GA=1033,rr=33776,Ar=33777,ar=33778,or=33779,VA=35840,WA=35841,XA=35842,qA=35843,YA=36196,ZA=37492,JA=37496,KA=37488,QA=37489,lr=37490,$A=37491,jA=37808,ea=37809,ta=37810,na=37811,ia=37812,sa=37813,ra=37814,Aa=37815,aa=37816,oa=37817,la=37818,ca=37819,ha=37820,ua=37821,da=36492,fa=36494,pa=36495,ma=36283,ga=36284,cr=36285,_a=36286;var ks=2300,cA=2301,jr=2302,vo=2303,yo=2400,Mo=2401,So=2402;var nh=3200;var Jo=0,ih=1,$n="",ln="srgb",Hs="srgb-linear",Gs="linear",At="srgb";var eA=7680;var sh=519,rh=512,Ah=513,ah=514,Ko=515,oh=516,lh=517,Qo=518,$o=519,ch=35044,jo=35048;var hr="300 es",gn=2e3,Vs=2001;function Xu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function qu(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ws(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hh(){let n=Ws("canvas");return n.style.display="block",n}var lc={},hs=null;function el(...n){let e="THREE."+n.shift();hs?hs("log",e,...n):console.log(e,...n)}function uh(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ue(...n){n=uh(n);let e="THREE."+n.shift();if(hs)hs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ze(...n){n=uh(n);let e="THREE."+n.shift();if(hs)hs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function zs(...n){let e=n.join(" ");e in lc||(lc[e]=!0,Ue(...n))}function dh(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var fh={[tA]:tA,[iA]:AA,[sA]:sA,[cs]:rA,[nA]:nA,[AA]:iA,[aA]:aA,[rA]:cs},Nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,A=s.length;r<A;r++)s[r].call(this,e);e.target=null}}},Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $a=Math.PI/180,hA=180/Math.PI;function ur(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]).toLowerCase()}function je(n,e,t){return Math.max(e,Math.min(t,n))}function Yu(n,e){return(n%e+e)%e}function ja(n,e,t){return(1-t)*n+t*e}function ph(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function tl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zu(n,e){if(e.constructor===Float32Array)return n;let t=tl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Ju(n,e){if(e.constructor===Float32Array)return n;let t=tl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Al=class Al{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,A=this.y-e.y;return this.x=r*i-A*s+e.x,this.y=r*s+A*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Al.prototype.isVector2=!0;var Je=Al,Jt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,A,a){let o=i[s+0],l=i[s+1],c=i[s+2],u=i[s+3],h=r[A+0],f=r[A+1],g=r[A+2],y=r[A+3];if(u!==y||o!==h||l!==f||c!==g){let p=o*h+l*f+c*g+u*y;p<0&&(h=-h,f=-f,g=-g,y=-y,p=-p);let m=1-a;if(p<.9995){let S=Math.acos(p),C=Math.sin(S);m=Math.sin(m*S)/C,a=Math.sin(a*S)/C,o=o*m+h*a,l=l*m+f*a,c=c*m+g*a,u=u*m+y*a}else{o=o*m+h*a,l=l*m+f*a,c=c*m+g*a,u=u*m+y*a;let S=1/Math.sqrt(o*o+l*l+c*c+u*u);o*=S,l*=S,c*=S,u*=S}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,A){let a=i[s],o=i[s+1],l=i[s+2],c=i[s+3],u=r[A],h=r[A+1],f=r[A+2],g=r[A+3];return e[t]=a*g+c*u+o*f-l*h,e[t+1]=o*g+c*h+l*u-a*f,e[t+2]=l*g+c*f+a*h-o*u,e[t+3]=c*g-a*u-o*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,A=e._order,a=Math.cos,o=Math.sin,l=a(i/2),c=a(s/2),u=a(r/2),h=o(i/2),f=o(s/2),g=o(r/2);switch(A){case"XYZ":this._x=h*c*u+l*f*g,this._y=l*f*u-h*c*g,this._z=l*c*g+h*f*u,this._w=l*c*u-h*f*g;break;case"YXZ":this._x=h*c*u+l*f*g,this._y=l*f*u-h*c*g,this._z=l*c*g-h*f*u,this._w=l*c*u+h*f*g;break;case"ZXY":this._x=h*c*u-l*f*g,this._y=l*f*u+h*c*g,this._z=l*c*g+h*f*u,this._w=l*c*u-h*f*g;break;case"ZYX":this._x=h*c*u-l*f*g,this._y=l*f*u+h*c*g,this._z=l*c*g-h*f*u,this._w=l*c*u+h*f*g;break;case"YZX":this._x=h*c*u+l*f*g,this._y=l*f*u+h*c*g,this._z=l*c*g-h*f*u,this._w=l*c*u-h*f*g;break;case"XZY":this._x=h*c*u-l*f*g,this._y=l*f*u-h*c*g,this._z=l*c*g+h*f*u,this._w=l*c*u+h*f*g;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+A)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],A=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10],h=i+a+u;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(c-o)*f,this._y=(r-l)*f,this._z=(A-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(c-o)/f,this._x=.25*f,this._y=(s+A)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-l)/f,this._x=(s+A)/f,this._y=.25*f,this._z=(o+c)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(A-s)/f,this._x=(r+l)/f,this._y=(o+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,A=e._w,a=t._x,o=t._y,l=t._z,c=t._w;return this._x=i*c+A*a+s*l-r*o,this._y=s*c+A*o+r*a-i*l,this._z=r*c+A*l+i*o-s*a,this._w=A*c-i*a-s*o-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,A=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,A=-A,a=-a);let o=1-t;if(a<.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+A*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+A*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},al=class al{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,A=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*A,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*A,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*A,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,A=e.y,a=e.z,o=e.w,l=2*(A*s-a*i),c=2*(a*t-r*s),u=2*(r*i-A*t);return this.x=t+o*l+A*u-a*c,this.y=i+o*c+a*l-r*u,this.z=s+o*u+r*c-A*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,A=t.x,a=t.y,o=t.z;return this.x=s*o-r*a,this.y=r*A-i*o,this.z=i*a-s*A,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return eo.copy(this).projectOnVector(e),this.sub(eo)}reflect(e){return this.sub(eo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};al.prototype.isVector3=!0;var k=al,eo=new k,cc=new Jt,ol=class ol{constructor(e,t,i,s,r,A,a,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,A,a,o,l)}set(e,t,i,s,r,A,a,o,l){let c=this.elements;return c[0]=e,c[1]=s,c[2]=a,c[3]=t,c[4]=r,c[5]=o,c[6]=i,c[7]=A,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,A=i[0],a=i[3],o=i[6],l=i[1],c=i[4],u=i[7],h=i[2],f=i[5],g=i[8],y=s[0],p=s[3],m=s[6],S=s[1],C=s[4],b=s[7],T=s[2],w=s[5],d=s[8];return r[0]=A*y+a*S+o*T,r[3]=A*p+a*C+o*w,r[6]=A*m+a*b+o*d,r[1]=l*y+c*S+u*T,r[4]=l*p+c*C+u*w,r[7]=l*m+c*b+u*d,r[2]=h*y+f*S+g*T,r[5]=h*p+f*C+g*w,r[8]=h*m+f*b+g*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],A=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*A*c-t*a*l-i*r*c+i*a*o+s*r*l-s*A*o}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],A=e[4],a=e[5],o=e[6],l=e[7],c=e[8],u=c*A-a*l,h=a*o-c*r,f=l*r-A*o,g=t*u+i*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=u*y,e[1]=(s*l-c*i)*y,e[2]=(a*i-s*A)*y,e[3]=h*y,e[4]=(c*t-s*o)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(i*o-l*t)*y,e[8]=(A*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,A,a){let o=Math.cos(r),l=Math.sin(r);return this.set(i*o,i*l,-i*(o*A+l*a)+A+e,-s*l,s*o,-s*(-l*A+o*a)+a+t,0,0,1),this}scale(e,t){return zs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(to.makeScale(e,t)),this}rotate(e){return zs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(to.makeRotation(-e)),this}translate(e,t){return zs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(to.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ol.prototype.isMatrix3=!0;var Fe=ol,to=new Fe,hc=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uc=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ku(){let n={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(s,r,A){return this.enabled===!1||r===A||!r||!A||(this.spaces[r].transfer===At&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b)),this.spaces[r].primaries!==this.spaces[A].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[A].fromXYZ)),this.spaces[A].transfer===At&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$n?Gs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,A){return s.copy(this.spaces[A].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Hs]:{primaries:e,whitePoint:i,transfer:Gs,toXYZ:hc,fromXYZ:uc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:i,transfer:At,toXYZ:hc,fromXYZ:uc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),n}var $e=Ku();function Yn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ls(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ki,uA=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ki===void 0&&(Ki=Ws("canvas")),Ki.width=e.width,Ki.height=e.height;let s=Ki.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ki}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ws("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let A=0;A<r.length;A++)r[A]=Yn(r[A]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Yn(t[i]/255)*255):t[i]=Yn(t[i]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qu=0,us=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=ur(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let A=0,a=s.length;A<a;A++)s[A].isDataTexture?r.push(no(s[A].image)):r.push(no(s[A]))}else r=no(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function no(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?uA.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var $u=0,io=new k,tn=class n extends Nn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ln,s=Ln,r=Zt,A=Kn,a=Rn,o=fn,l=n.DEFAULT_ANISOTROPY,c=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=ur(),this.name="",this.source=new us(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=A,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(io).x}get height(){return this.source.getSize(io).y}get depth(){return this.source.getSize(io).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ho)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oA:e.x=e.x-Math.floor(e.x);break;case Ln:e.x=e.x<0?0:1;break;case lA:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oA:e.y=e.y-Math.floor(e.y);break;case Ln:e.y=e.y<0?0:1;break;case lA:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Ho;tn.DEFAULT_ANISOTROPY=1;var ll=class ll{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,A=e.elements;return this.x=A[0]*t+A[4]*i+A[8]*s+A[12]*r,this.y=A[1]*t+A[5]*i+A[9]*s+A[13]*r,this.z=A[2]*t+A[6]*i+A[10]*s+A[14]*r,this.w=A[3]*t+A[7]*i+A[11]*s+A[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,o=e.elements,l=o[0],c=o[4],u=o[8],h=o[1],f=o[5],g=o[9],y=o[2],p=o[6],m=o[10];if(Math.abs(c-h)<.01&&Math.abs(u-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+h)<.1&&Math.abs(u+y)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(l+1)/2,b=(f+1)/2,T=(m+1)/2,w=(c+h)/4,d=(u+y)/4,v=(g+p)/4;return C>b&&C>T?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=w/i,r=d/i):b>T?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=w/s,r=v/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=d/r,s=v/r),this.set(i,s,r,t),this}let S=Math.sqrt((p-g)*(p-g)+(u-y)*(u-y)+(h-c)*(h-c));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(u-y)/S,this.z=(h-c)/S,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ll.prototype.isVector4=!0;var mt=ll,dA=class extends Nn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new tn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new us(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends dA{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Xs=class extends tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fA=class extends tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var LA=class LA{constructor(e,t,i,s,r,A,a,o,l,c,u,h,f,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,A,a,o,l,c,u,h,f,g,y,p)}set(e,t,i,s,r,A,a,o,l,c,u,h,f,g,y,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=A,m[9]=a,m[13]=o,m[2]=l,m[6]=c,m[10]=u,m[14]=h,m[3]=f,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new LA().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Qi.setFromMatrixColumn(e,0).length(),r=1/Qi.setFromMatrixColumn(e,1).length(),A=1/Qi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*A,t[9]=i[9]*A,t[10]=i[10]*A,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,A=Math.cos(i),a=Math.sin(i),o=Math.cos(s),l=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let h=A*c,f=A*u,g=a*c,y=a*u;t[0]=o*c,t[4]=-o*u,t[8]=l,t[1]=f+g*l,t[5]=h-y*l,t[9]=-a*o,t[2]=y-h*l,t[6]=g+f*l,t[10]=A*o}else if(e.order==="YXZ"){let h=o*c,f=o*u,g=l*c,y=l*u;t[0]=h+y*a,t[4]=g*a-f,t[8]=A*l,t[1]=A*u,t[5]=A*c,t[9]=-a,t[2]=f*a-g,t[6]=y+h*a,t[10]=A*o}else if(e.order==="ZXY"){let h=o*c,f=o*u,g=l*c,y=l*u;t[0]=h-y*a,t[4]=-A*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=A*c,t[9]=y-h*a,t[2]=-A*l,t[6]=a,t[10]=A*o}else if(e.order==="ZYX"){let h=A*c,f=A*u,g=a*c,y=a*u;t[0]=o*c,t[4]=g*l-f,t[8]=h*l+y,t[1]=o*u,t[5]=y*l+h,t[9]=f*l-g,t[2]=-l,t[6]=a*o,t[10]=A*o}else if(e.order==="YZX"){let h=A*o,f=A*l,g=a*o,y=a*l;t[0]=o*c,t[4]=y-h*u,t[8]=g*u+f,t[1]=u,t[5]=A*c,t[9]=-a*c,t[2]=-l*c,t[6]=f*u+g,t[10]=h-y*u}else if(e.order==="XZY"){let h=A*o,f=A*l,g=a*o,y=a*l;t[0]=o*c,t[4]=-u,t[8]=l*c,t[1]=h*u+y,t[5]=A*c,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*c,t[10]=y*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ju,e,ed)}lookAt(e,t,i){let s=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),Ai.crossVectors(i,an),Ai.lengthSq()===0&&(Math.abs(i.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),Ai.crossVectors(i,an)),Ai.normalize(),Dr.crossVectors(an,Ai),s[0]=Ai.x,s[4]=Dr.x,s[8]=an.x,s[1]=Ai.y,s[5]=Dr.y,s[9]=an.y,s[2]=Ai.z,s[6]=Dr.z,s[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,A=i[0],a=i[4],o=i[8],l=i[12],c=i[1],u=i[5],h=i[9],f=i[13],g=i[2],y=i[6],p=i[10],m=i[14],S=i[3],C=i[7],b=i[11],T=i[15],w=s[0],d=s[4],v=s[8],N=s[12],R=s[1],U=s[5],B=s[9],X=s[13],D=s[2],V=s[6],Y=s[10],W=s[14],K=s[3],H=s[7],ee=s[11],ie=s[15];return r[0]=A*w+a*R+o*D+l*K,r[4]=A*d+a*U+o*V+l*H,r[8]=A*v+a*B+o*Y+l*ee,r[12]=A*N+a*X+o*W+l*ie,r[1]=c*w+u*R+h*D+f*K,r[5]=c*d+u*U+h*V+f*H,r[9]=c*v+u*B+h*Y+f*ee,r[13]=c*N+u*X+h*W+f*ie,r[2]=g*w+y*R+p*D+m*K,r[6]=g*d+y*U+p*V+m*H,r[10]=g*v+y*B+p*Y+m*ee,r[14]=g*N+y*X+p*W+m*ie,r[3]=S*w+C*R+b*D+T*K,r[7]=S*d+C*U+b*V+T*H,r[11]=S*v+C*B+b*Y+T*ee,r[15]=S*N+C*X+b*W+T*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],A=e[1],a=e[5],o=e[9],l=e[13],c=e[2],u=e[6],h=e[10],f=e[14],g=e[3],y=e[7],p=e[11],m=e[15],S=o*f-l*h,C=a*f-l*u,b=a*h-o*u,T=A*f-l*c,w=A*h-o*c,d=A*u-a*c;return t*(y*S-p*C+m*b)-i*(g*S-p*T+m*w)+s*(g*C-y*T+m*d)-r*(g*b-y*w+p*d)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],A=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(A*c-a*l)-i*(r*c-a*o)+s*(r*l-A*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],A=e[4],a=e[5],o=e[6],l=e[7],c=e[8],u=e[9],h=e[10],f=e[11],g=e[12],y=e[13],p=e[14],m=e[15],S=t*a-i*A,C=t*o-s*A,b=t*l-r*A,T=i*o-s*a,w=i*l-r*a,d=s*l-r*o,v=c*y-u*g,N=c*p-h*g,R=c*m-f*g,U=u*p-h*y,B=u*m-f*y,X=h*m-f*p,D=S*X-C*B+b*U+T*R-w*N+d*v;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/D;return e[0]=(a*X-o*B+l*U)*V,e[1]=(s*B-i*X-r*U)*V,e[2]=(y*d-p*w+m*T)*V,e[3]=(h*w-u*d-f*T)*V,e[4]=(o*R-A*X-l*N)*V,e[5]=(t*X-s*R+r*N)*V,e[6]=(p*b-g*d-m*C)*V,e[7]=(c*d-h*b+f*C)*V,e[8]=(A*B-a*R+l*v)*V,e[9]=(i*R-t*B-r*v)*V,e[10]=(g*w-y*b+m*S)*V,e[11]=(u*b-c*w-f*S)*V,e[12]=(a*N-A*U-o*v)*V,e[13]=(t*U-i*N+s*v)*V,e[14]=(y*C-g*T-p*S)*V,e[15]=(c*T-u*C+h*S)*V,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,A=e.x,a=e.y,o=e.z,l=r*A,c=r*a;return this.set(l*A+i,l*a-s*o,l*o+s*a,0,l*a+s*o,c*a+i,c*o-s*A,0,l*o-s*a,c*o+s*A,r*o*o+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,A){return this.set(1,i,r,0,e,1,A,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,A=t._y,a=t._z,o=t._w,l=r+r,c=A+A,u=a+a,h=r*l,f=r*c,g=r*u,y=A*c,p=A*u,m=a*u,S=o*l,C=o*c,b=o*u,T=i.x,w=i.y,d=i.z;return s[0]=(1-(y+m))*T,s[1]=(f+b)*T,s[2]=(g-C)*T,s[3]=0,s[4]=(f-b)*w,s[5]=(1-(h+m))*w,s[6]=(p+S)*w,s[7]=0,s[8]=(g+C)*d,s[9]=(p-S)*d,s[10]=(1-(h+y))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let A=Qi.set(s[0],s[1],s[2]).length(),a=Qi.set(s[4],s[5],s[6]).length(),o=Qi.set(s[8],s[9],s[10]).length();r<0&&(A=-A),Sn.copy(this);let l=1/A,c=1/a,u=1/o;return Sn.elements[0]*=l,Sn.elements[1]*=l,Sn.elements[2]*=l,Sn.elements[4]*=c,Sn.elements[5]*=c,Sn.elements[6]*=c,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,t.setFromRotationMatrix(Sn),i.x=A,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,A,a=gn,o=!1){let l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),g,y;if(o)g=r/(A-r),y=A*r/(A-r);else if(a===gn)g=-(A+r)/(A-r),y=-2*A*r/(A-r);else if(a===Vs)g=-A/(A-r),y=-A*r/(A-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,A,a=gn,o=!1){let l=this.elements,c=2/(t-e),u=2/(i-s),h=-(t+e)/(t-e),f=-(i+s)/(i-s),g,y;if(o)g=1/(A-r),y=A/(A-r);else if(a===gn)g=-2/(A-r),y=-(A+r)/(A-r);else if(a===Vs)g=-1/(A-r),y=-r/(A-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};LA.prototype.isMatrix4=!0;var pt=LA,Qi=new k,Sn=new pt,ju=new k(0,0,0),ed=new k(1,1,1),Ai=new k,Dr=new k,an=new k,dc=new pt,fc=new Jt,ui=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],A=s[4],a=s[8],o=s[1],l=s[5],c=s[9],u=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-A,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-A,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-A,l));break;case"YZX":this._z=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-je(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return dc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fc.setFromEuler(this),this.setFromQuaternion(fc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var qs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},td=0,pc=new k,$i=new Jt,Gn=new pt,Ir=new k,Us=new k,nd=new k,id=new Jt,mc=new k(1,0,0),gc=new k(0,1,0),_c=new k(0,0,1),xc={type:"added"},sd={type:"removed"},ji={type:"childadded",child:null},so={type:"childremoved",child:null},un=class n extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new ui,i=new Jt,s=new k(1,1,1);function r(){i.setFromEuler(t,!1)}function A(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(A),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new Fe}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.multiply($i),this}rotateOnWorldAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.premultiply($i),this}rotateX(e){return this.rotateOnAxis(mc,e)}rotateY(e){return this.rotateOnAxis(gc,e)}rotateZ(e){return this.rotateOnAxis(_c,e)}translateOnAxis(e,t){return pc.copy(e).applyQuaternion(this.quaternion),this.position.add(pc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mc,e)}translateY(e){return this.translateOnAxis(gc,e)}translateZ(e){return this.translateOnAxis(_c,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ir.copy(e):Ir.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(Us,Ir,this.up):Gn.lookAt(Ir,Us,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),$i.setFromRotationMatrix(Gn),this.quaternion.premultiply($i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xc),ji.child=e,this.dispatchEvent(ji),ji.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sd),so.child=e,this.dispatchEvent(so),so.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xc),ji.child=e,this.dispatchEvent(ji),ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let A=this.children[i].getObjectByProperty(e,t);if(A!==void 0)return A}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,A=s.length;r<A;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,e,nd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,id,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let A=0,a=r.length;A<a;A++)r[A].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,o){return a[o.uuid]===void 0&&(a[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let u=o[l];r(e.shapes,u)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(r(e.materials,this.material[o]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];s.animations.push(r(e.animations,o))}}if(t){let a=A(e.geometries),o=A(e.materials),l=A(e.textures),c=A(e.images),u=A(e.shapes),h=A(e.skeletons),f=A(e.animations),g=A(e.nodes);a.length>0&&(i.geometries=a),o.length>0&&(i.materials=o),l.length>0&&(i.textures=l),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function A(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};un.DEFAULT_UP=new k(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ii=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},rd={type:"move"},ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,A=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){A=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,i),m=this._getHandJoint(l,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=c.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rd)))}return a!==null&&(a.visible=s!==null),o!==null&&(o.visible=r!==null),l!==null&&(l.visible=A!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ii;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},mh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Lr={h:0,s:0,l:0};function ro(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var et=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=$e.workingColorSpace){return this.r=e,this.g=t,this.b=i,$e.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=$e.workingColorSpace){if(e=Yu(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,A=2*i-r;this.r=ro(A,r,e+1/3),this.g=ro(A,r,e),this.b=ro(A,r,e-1/3)}return $e.colorSpaceToWorking(this,s),this}setStyle(e,t=ln){function i(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,A=s[1],a=s[2];switch(A){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],A=r.length;if(A===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(A===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let i=mh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}copyLinearToSRGB(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return $e.workingToColorSpace(Wt.copy(this),e),Math.round(je(Wt.r*255,0,255))*65536+Math.round(je(Wt.g*255,0,255))*256+Math.round(je(Wt.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(Wt.copy(this),t);let i=Wt.r,s=Wt.g,r=Wt.b,A=Math.max(i,s,r),a=Math.min(i,s,r),o,l,c=(a+A)/2;if(a===A)o=0,l=0;else{let u=A-a;switch(l=c<=.5?u/(A+a):u/(2-A-a),A){case i:o=(s-r)/u+(s<r?6:0);break;case s:o=(r-i)/u+2;break;case r:o=(i-s)/u+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=ln){$e.workingToColorSpace(Wt.copy(this),e);let t=Wt.r,i=Wt.g,s=Wt.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(Lr);let i=ja(ai.h,Lr.h,t),s=ja(ai.s,Lr.s,t),r=ja(ai.l,Lr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new et;et.NAMES=mh;var Ys=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bn=new k,Vn=new k,Ao=new k,Wn=new k,es=new k,ts=new k,vc=new k,ao=new k,oo=new k,lo=new k,co=new mt,ho=new mt,uo=new mt,hi=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),bn.subVectors(e,t),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){bn.subVectors(s,t),Vn.subVectors(i,t),Ao.subVectors(e,t);let A=bn.dot(bn),a=bn.dot(Vn),o=bn.dot(Ao),l=Vn.dot(Vn),c=Vn.dot(Ao),u=A*l-a*a;if(u===0)return r.set(0,0,0),null;let h=1/u,f=(l*o-a*c)*h,g=(A*c-a*o)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(e,t,i,s,r,A,a,o){return this.getBarycoord(e,t,i,s,Wn)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Wn.x),o.addScaledVector(A,Wn.y),o.addScaledVector(a,Wn.z),o)}static getInterpolatedAttribute(e,t,i,s,r,A){return co.setScalar(0),ho.setScalar(0),uo.setScalar(0),co.fromBufferAttribute(e,t),ho.fromBufferAttribute(e,i),uo.fromBufferAttribute(e,s),A.setScalar(0),A.addScaledVector(co,r.x),A.addScaledVector(ho,r.y),A.addScaledVector(uo,r.z),A}static isFrontFacing(e,t,i,s){return bn.subVectors(i,t),Vn.subVectors(e,t),bn.cross(Vn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),bn.cross(Vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,A,a;es.subVectors(s,i),ts.subVectors(r,i),ao.subVectors(e,i);let o=es.dot(ao),l=ts.dot(ao);if(o<=0&&l<=0)return t.copy(i);oo.subVectors(e,s);let c=es.dot(oo),u=ts.dot(oo);if(c>=0&&u<=c)return t.copy(s);let h=o*u-c*l;if(h<=0&&o>=0&&c<=0&&o-c>0)return A=o/(o-c),t.copy(i).addScaledVector(es,A);lo.subVectors(e,r);let f=es.dot(lo),g=ts.dot(lo);if(g>=0&&f<=g)return t.copy(r);let y=f*l-o*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(ts,a);let p=c*g-f*u;if(p<=0&&u-c>=0&&f-g>=0)return vc.subVectors(r,s),a=(u-c)/(u-c+(f-g)),t.copy(s).addScaledVector(vc,a);let m=1/(p+y+h);return A=y*m,a=h*m,t.copy(i).addScaledVector(es,A).addScaledVector(ts,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},di=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let A=0,a=r.count;A<a;A++)e.isMesh===!0?e.getVertexPosition(A,wn):wn.fromBufferAttribute(r,A),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Nr.copy(i.boundingBox)),Nr.applyMatrix4(e.matrixWorld),this.union(Nr)}let s=e.children;for(let r=0,A=s.length;r<A;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fs),Ur.subVectors(this.max,Fs),ns.subVectors(e.a,Fs),is.subVectors(e.b,Fs),ss.subVectors(e.c,Fs),oi.subVectors(is,ns),li.subVectors(ss,is),Pi.subVectors(ns,ss);let t=[0,-oi.z,oi.y,0,-li.z,li.y,0,-Pi.z,Pi.y,oi.z,0,-oi.x,li.z,0,-li.x,Pi.z,0,-Pi.x,-oi.y,oi.x,0,-li.y,li.x,0,-Pi.y,Pi.x,0];return!fo(t,ns,is,ss,Ur)||(t=[1,0,0,0,1,0,0,0,1],!fo(t,ns,is,ss,Ur))?!1:(Fr.crossVectors(oi,li),t=[Fr.x,Fr.y,Fr.z],fo(t,ns,is,ss,Ur))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xn=[new k,new k,new k,new k,new k,new k,new k,new k],wn=new k,Nr=new di,ns=new k,is=new k,ss=new k,oi=new k,li=new k,Pi=new k,Fs=new k,Ur=new k,Fr=new k,Ci=new k;function fo(n,e,t,i,s){for(let r=0,A=n.length-3;r<=A;r+=3){Ci.fromArray(n,r);let a=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),o=e.dot(Ci),l=t.dot(Ci),c=i.dot(Ci);if(Math.max(-Math.max(o,l,c),Math.min(o,l,c))>a)return!1}return!0}var Et=new k,Or=new Je,Ad=0,Tt=class extends Nn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ad++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ch,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=e!==void 0?tl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Or.fromBufferAttribute(this,t),Or.applyMatrix3(e),this.setXY(t,Or.x,Or.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ju(e,this.array)}};var Zs=class extends Tt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Js=class extends Tt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var _n=class extends Tt{constructor(e,t,i){super(new Float32Array(e),t,i)}},ad=new di,Os=new k,po=new k,Li=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ad.setFromPoints(e).getCenter(i);let s=0;for(let r=0,A=e.length;r<A;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Os.subVectors(e,this.center);let t=Os.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Os,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(po.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Os.copy(e.center).add(po)),this.expandByPoint(Os.copy(e.center).sub(po))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},od=0,mn=new pt,mo=new un,rs=new k,on=new di,Bs=new di,Ut=new k,nn=class n extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xu(e)?Js:Zs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Fe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,i){return mn.makeTranslation(e,t,i),this.applyMatrix4(mn),this}scale(e,t,i){return mn.makeScale(e,t,i),this.applyMatrix4(mn),this}lookAt(e){return mo.lookAt(e),mo.updateMatrix(),this.applyMatrix4(mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let A=e[s];i.push(A.x,A.y,A.z||0)}this.setAttribute("position",new _n(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let r=0,A=t.length;r<A;r++){let a=t[r];Bs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ut.addVectors(on.min,Bs.min),on.expandByPoint(Ut),Ut.addVectors(on.max,Bs.max),on.expandByPoint(Ut)):(on.expandByPoint(Bs.min),on.expandByPoint(Bs.max))}on.getCenter(i);let s=0;for(let r=0,A=e.count;r<A;r++)Ut.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ut));if(t)for(let r=0,A=t.length;r<A;r++){let a=t[r],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)Ut.fromBufferAttribute(a,l),o&&(rs.fromBufferAttribute(e,l),Ut.add(rs)),s=Math.max(s,i.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,A=this.getAttribute("tangent");(A===void 0||A.count!==i.count)&&(A=new Tt(new Float32Array(4*i.count),4),this.setAttribute("tangent",A));let a=[],o=[],l=new Uint8Array(i.count);for(let N=0;N<i.count;N++)a[N]=new k,o[N]=new k;let c=new k,u=new k,h=new k,f=new Je,g=new Je,y=new Je,p=new k,m=new k;function S(N,R,U){l[N]=l[R]=l[U]=1,c.fromBufferAttribute(i,N),u.fromBufferAttribute(i,R),h.fromBufferAttribute(i,U),f.fromBufferAttribute(r,N),g.fromBufferAttribute(r,R),y.fromBufferAttribute(r,U),u.sub(c),h.sub(c),g.sub(f),y.sub(f);let B=1/(g.x*y.y-y.x*g.y);isFinite(B)&&(p.copy(u).multiplyScalar(y.y).addScaledVector(h,-g.y).multiplyScalar(B),m.copy(h).multiplyScalar(g.x).addScaledVector(u,-y.x).multiplyScalar(B),a[N].add(p),a[R].add(p),a[U].add(p),o[N].add(m),o[R].add(m),o[U].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let N=0,R=C.length;N<R;++N){let U=C[N],B=U.start,X=U.count;for(let D=B,V=B+X;D<V;D+=3)S(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let b=new k,T=new k,w=new k,d=new k;function v(N){w.fromBufferAttribute(s,N),d.copy(w);let R=a[N];b.copy(R),b.sub(w.multiplyScalar(w.dot(R))).normalize(),T.crossVectors(d,R);let B=T.dot(o[N])<0?-1:1;A.setXYZW(N,b.x,b.y,b.z,B)}for(let N=0,R=i.count;N<R;++N)l[N]&&v(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new k,r=new k,A=new k,a=new k,o=new k,l=new k,c=new k,u=new k;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),y=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),A.fromBufferAttribute(t,p),c.subVectors(A,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(i,g),o.fromBufferAttribute(i,y),l.fromBufferAttribute(i,p),a.add(c),o.add(c),l.add(c),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,o.x,o.y,o.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),A.fromBufferAttribute(t,h+2),c.subVectors(A,r),u.subVectors(s,r),c.cross(u),i.setXYZ(h+0,c.x,c.y,c.z),i.setXYZ(h+1,c.x,c.y,c.z),i.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(a,o){let l=a.array,c=a.itemSize,u=a.normalized,h=new l.constructor(o.length*c),f=0,g=0;for(let y=0,p=o.length;y<p;y++){a.isInterleavedBufferAttribute?f=o[y]*a.data.stride+a.offset:f=o[y]*c;for(let m=0;m<c;m++)h[g++]=l[f++]}return new Tt(h,c,u)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let o=s[a],l=e(o,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let o=[],l=r[a];for(let c=0,u=l.length;c<u;c++){let h=l[c],f=e(h,i);o.push(f)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let A=this.groups;for(let a=0,o=A.length;a<o;a++){let l=A[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)o[l]!==void 0&&(e[l]=o[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let o in i){let l=i[o];e.data.attributes[o]=l.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let u=0,h=l.length;u<h;u++){let f=l[u];c.push(f.toJSON(e.data))}c.length>0&&(s[o]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let A=this.groups;A.length>0&&(e.data.groups=JSON.parse(JSON.stringify(A)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(t))}let r=e.morphAttributes;for(let l in r){let c=[],u=r[l];for(let h=0,f=u.length;h<f;h++)c.push(u[h].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let A=e.groups;for(let l=0,c=A.length;l<c;l++){let u=A[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var go=new k,ld=new k,cd=new Fe,En=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=go.subVectors(i,t).cross(ld.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(go),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let A=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(A<0||A>1)?null:t.copy(e.start).addScaledVector(s,A)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||cd.getNormalMatrix(e),s=this.coplanarPoint(go).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},hd=0,fi=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=xi,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Do,this.blendDst=Io,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eA,this.stencilZFail=eA,this.stencilZPass=eA,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let A=[];for(let a in r){let o=r[a];delete o.metadata,A.push(o)}return A}if(t){let r=s(e.textures),A=s(e.images);r.length>0&&(i.textures=r),A.length>0&&(i.images=A)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new En().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Je().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var qn=new k,_o=new k,Br=new k,zr=new k,Ks=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){_o.copy(e).add(t).multiplyScalar(.5),Br.copy(t).sub(e).normalize(),zr.copy(this.origin).sub(_o);let r=e.distanceTo(t)*.5,A=-this.direction.dot(Br),a=zr.dot(this.direction),o=-zr.dot(Br),l=zr.lengthSq(),c=Math.abs(1-A*A),u,h,f,g;if(c>0)if(u=A*o-a,h=A*a-o,g=r*c,u>=0)if(h>=-g)if(h<=g){let y=1/c;u*=y,h*=y,f=u*(u+A*h+2*a)+h*(A*u+h+2*o)+l}else h=r,u=Math.max(0,-(A*h+a)),f=-u*u+h*(h+2*o)+l;else h=-r,u=Math.max(0,-(A*h+a)),f=-u*u+h*(h+2*o)+l;else h<=-g?(u=Math.max(0,-(-A*r+a)),h=u>0?-r:Math.min(Math.max(-r,-o),r),f=-u*u+h*(h+2*o)+l):h<=g?(u=0,h=Math.min(Math.max(-r,-o),r),f=h*(h+2*o)+l):(u=Math.max(0,-(A*r+a)),h=u>0?r:Math.min(Math.max(-r,-o),r),f=-u*u+h*(h+2*o)+l);else h=A>0?-r:r,u=Math.max(0,-(A*h+a)),f=-u*u+h*(h+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(_o).addScaledVector(Br,h),f}intersectSphere(e,t){if(e.radius<0)return null;qn.subVectors(e.center,this.origin);let i=qn.dot(this.direction),s=qn.dot(qn)-i*i,r=e.radius*e.radius;if(s>r)return null;let A=Math.sqrt(r-s),a=i-A,o=i+A;return o<0?null:a<0?this.at(o,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,A,a,o,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),c>=0?(r=(e.min.y-h.y)*c,A=(e.max.y-h.y)*c):(r=(e.max.y-h.y)*c,A=(e.min.y-h.y)*c),i>A||r>s||((r>i||isNaN(i))&&(i=r),(A<s||isNaN(s))&&(s=A),u>=0?(a=(e.min.z-h.z)*u,o=(e.max.z-h.z)*u):(a=(e.max.z-h.z)*u,o=(e.min.z-h.z)*u),i>o||a>s)||((a>i||i!==i)&&(i=a),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,i,s,r){let A=this.origin,a=this.direction,o=a.x,l=a.y,c=a.z,u=e.x-A.x,h=e.y-A.y,f=e.z-A.z,g=t.x-A.x,y=t.y-A.y,p=t.z-A.z,m=i.x-A.x,S=i.y-A.y,C=i.z-A.z,b=Math.abs(o),T=Math.abs(l),w=Math.abs(c),d,v,N,R,U,B,X,D,V,Y,W,K;if(b>=T&&b>=w?(N=o,B=u,V=g,K=m,o>=0?(d=l,v=c,R=h,U=f,X=y,D=p,Y=S,W=C):(d=c,v=l,R=f,U=h,X=p,D=y,Y=C,W=S)):T>=w?(N=l,B=h,V=y,K=S,l>=0?(d=c,v=o,R=f,U=u,X=p,D=g,Y=C,W=m):(d=o,v=c,R=u,U=f,X=g,D=p,Y=m,W=C)):(N=c,B=f,V=p,K=C,c>=0?(d=o,v=l,R=u,U=h,X=g,D=y,Y=m,W=S):(d=l,v=o,R=h,U=u,X=y,D=g,Y=S,W=m)),N===0)return null;let H=d/N,ee=v/N,ie=1/N,Se=R-H*B,Oe=U-ee*B,Q=X-H*V,ge=D-ee*V,ye=Y-H*K,be=W-ee*K,me=ye*ge-be*Q,Be=Se*be-Oe*ye,ut=Q*Oe-ge*Se;if(s){if(me<0||Be<0||ut<0)return null}else if((me<0||Be<0||ut<0)&&(me>0||Be>0||ut>0))return null;let Ne=me+Be+ut;if(Ne===0)return null;let nt=ie*(me*B+Be*V+ut*K);return(Ne>0?nt<0:nt>0)?null:this.at(nt/Ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pA=class extends fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yc=new pt,Ri=new Ks,kr=new Li,Mc=new k,Hr=new k,Gr=new k,Vr=new k,xo=new k,Wr=new k,Sc=new k,Xr=new k,xn=class extends un{constructor(e=new nn,t=new pA){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,A=s.length;r<A;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,A=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Wr.set(0,0,0);for(let o=0,l=r.length;o<l;o++){let c=a[o],u=r[o];c!==0&&(xo.fromBufferAttribute(u,e),A?Wr.addScaledVector(xo,c):Wr.addScaledVector(xo.sub(t),c))}t.add(Wr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),kr.copy(i.boundingSphere),kr.applyMatrix4(r),Ri.copy(e.ray).recast(e.near),!(kr.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(kr,Mc)===null||Ri.origin.distanceToSquared(Mc)>(e.far-e.near)**2))&&(yc.copy(r).invert(),Ri.copy(e.ray).applyMatrix4(yc),!(i.boundingBox!==null&&Ri.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ri)))}_computeIntersections(e,t,i){let s,r=this.geometry,A=this.material,a=r.index,o=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(A))for(let g=0,y=h.length;g<y;g++){let p=h[g],m=A[p.materialIndex],S=Math.max(p.start,f.start),C=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let b=S,T=C;b<T;b+=3){let w=a.getX(b),d=a.getX(b+1),v=a.getX(b+2);s=qr(this,m,e,i,l,c,u,w,d,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let S=a.getX(p),C=a.getX(p+1),b=a.getX(p+2);s=qr(this,A,e,i,l,c,u,S,C,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(A))for(let g=0,y=h.length;g<y;g++){let p=h[g],m=A[p.materialIndex],S=Math.max(p.start,f.start),C=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let b=S,T=C;b<T;b+=3){let w=b,d=b+1,v=b+2;s=qr(this,m,e,i,l,c,u,w,d,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let S=p,C=p+1,b=p+2;s=qr(this,A,e,i,l,c,u,S,C,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function ud(n,e,t,i,s,r,A,a){let o;if(e.side===Kt?o=i.intersectTriangle(A,r,s,!0,a):o=i.intersectTriangle(s,r,A,e.side===_i,a),o===null)return null;Xr.copy(a),Xr.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Xr);return l<t.near||l>t.far?null:{distance:l,point:Xr.clone(),object:n}}function qr(n,e,t,i,s,r,A,a,o,l){n.getVertexPosition(a,Hr),n.getVertexPosition(o,Gr),n.getVertexPosition(l,Vr);let c=ud(n,e,t,i,Hr,Gr,Vr,Sc);if(c){let u=new k;hi.getBarycoord(Sc,Hr,Gr,Vr,u),s&&(c.uv=hi.getInterpolatedAttribute(s,a,o,l,u,new Je)),r&&(c.uv1=hi.getInterpolatedAttribute(r,a,o,l,u,new Je)),A&&(c.normal=hi.getInterpolatedAttribute(A,a,o,l,u,new k),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let h={a,b:o,c:l,normal:new k,materialIndex:0};hi.getNormal(Hr,Gr,Vr,h.normal),c.face=h,c.barycoord=u}return c}var mA=class extends tn{constructor(e=null,t=1,i=1,s,r,A,a,o,l=Ft,c=Ft,u,h){super(null,A,a,o,l,c,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Di=new Li,dd=new Je(.5,.5),Yr=new k,Ni=class{constructor(e=new En,t=new En,i=new En,s=new En,r=new En,A=new En){this.planes=[e,t,i,s,r,A]}set(e,t,i,s,r,A){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(A),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=gn,i=!1){let s=this.planes,r=e.elements,A=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],h=r[6],f=r[7],g=r[8],y=r[9],p=r[10],m=r[11],S=r[12],C=r[13],b=r[14],T=r[15];if(s[0].setComponents(l-A,f-c,m-g,T-S).normalize(),s[1].setComponents(l+A,f+c,m+g,T+S).normalize(),s[2].setComponents(l+a,f+u,m+y,T+C).normalize(),s[3].setComponents(l-a,f-u,m-y,T-C).normalize(),i)s[4].setComponents(o,h,p,b).normalize(),s[5].setComponents(l-o,f-h,m-p,T-b).normalize();else if(s[4].setComponents(l-o,f-h,m-p,T-b).normalize(),t===gn)s[5].setComponents(l+o,f+h,m+p,T+b).normalize();else if(t===Vs)s[5].setComponents(o,h,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){Di.center.set(0,0,0);let t=dd.distanceTo(e.center);return Di.radius=.7071067811865476+t,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Yr.x=s.normal.x>0?e.max.x:e.min.x,Yr.y=s.normal.y>0?e.max.y:e.min.y,Yr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bc=new pt,gA=class n{constructor(){this.coordinateSystem=gn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];bc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ni),i[s].setFromProjectionMatrix(bc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ni),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var _A=class extends fi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wc=new pt,bo=new Ks,Zr=new Li,Jr=new k,Qs=class extends un{constructor(e=new nn,t=new _A){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,A=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zr.copy(i.boundingSphere),Zr.applyMatrix4(s),Zr.radius+=r,e.ray.intersectsSphere(Zr)===!1)return;wc.copy(s).invert(),bo.copy(e.ray).applyMatrix4(wc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,l=i.index,u=i.attributes.position;if(l!==null){let h=Math.max(0,A.start),f=Math.min(l.count,A.start+A.count);for(let g=h,y=f;g<y;g++){let p=l.getX(g);Jr.fromBufferAttribute(u,p),Ec(Jr,p,o,s,e,t,this)}}else{let h=Math.max(0,A.start),f=Math.min(u.count,A.start+A.count);for(let g=h,y=f;g<y;g++)Jr.fromBufferAttribute(u,g),Ec(Jr,g,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,A=s.length;r<A;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ec(n,e,t,i,s,r,A){let a=bo.distanceSqToPoint(n);if(a<t){let o=new k;bo.closestPointToPoint(n,o),o.applyMatrix4(i);let l=s.ray.origin.distanceTo(o);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:A})}}var $s=class extends tn{constructor(e=[],t=Bi,i,s,r,A,a,o,l,c){super(e,t,i,s,r,A,a,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Jn=class extends tn{constructor(e,t,i=Tn,s,r,A,a=Ft,o=Ft,l,c=Zn,u=1){if(c!==Zn&&c!==Qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,s,r,A,a,o,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new us(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},js=class extends Jn{constructor(e,t=Tn,i=Bi,s,r,A=Ft,a=Ft,o,l=Zn){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,i,s,r,A,a,o,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},er=class extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fs=class n extends nn{constructor(e=1,t=1,i=1,s=1,r=1,A=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:A};let a=this;s=Math.floor(s),r=Math.floor(r),A=Math.floor(A);let o=[],l=[],c=[],u=[],h=0,f=0;g("z","y","x",-1,-1,i,t,e,A,r,0),g("z","y","x",1,-1,i,t,-e,A,r,1),g("x","z","y",1,1,e,i,t,s,A,2),g("x","z","y",1,-1,e,i,-t,s,A,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(o),this.setAttribute("position",new _n(l,3)),this.setAttribute("normal",new _n(c,3)),this.setAttribute("uv",new _n(u,2));function g(y,p,m,S,C,b,T,w,d,v,N){let R=b/d,U=T/v,B=b/2,X=T/2,D=w/2,V=d+1,Y=v+1,W=0,K=0,H=new k;for(let ee=0;ee<Y;ee++){let ie=ee*U-X;for(let Se=0;Se<V;Se++){let Oe=Se*R-B;H[y]=Oe*S,H[p]=ie*C,H[m]=D,l.push(H.x,H.y,H.z),H[y]=0,H[p]=0,H[m]=w>0?1:-1,c.push(H.x,H.y,H.z),u.push(Se/d),u.push(1-ee/v),W+=1}}for(let ee=0;ee<v;ee++)for(let ie=0;ie<d;ie++){let Se=h+ie+V*ee,Oe=h+ie+V*(ee+1),Q=h+(ie+1)+V*(ee+1),ge=h+(ie+1)+V*ee;o.push(Se,Oe,ge),o.push(Oe,Q,ge),K+=6}a.addGroup(f,K,N),f+=K,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var tr=class n extends nn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,A=t/2,a=Math.floor(i),o=Math.floor(s),l=a+1,c=o+1,u=e/a,h=t/o,f=[],g=[],y=[],p=[];for(let m=0;m<c;m++){let S=m*h-A;for(let C=0;C<l;C++){let b=C*u-r;g.push(b,-S,0),y.push(0,0,1),p.push(C/a),p.push(1-m/o)}}for(let m=0;m<o;m++)for(let S=0;S<a;S++){let C=S+l*m,b=S+l*(m+1),T=S+1+l*(m+1),w=S+1+l*m;f.push(C,b,w),f.push(b,T,w)}this.setIndex(f),this.setAttribute("position",new _n(g,3)),this.setAttribute("normal",new _n(y,3)),this.setAttribute("uv",new _n(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function ki(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Tc(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Tc(s[0])){let r=[];for(let A=0,a=s.length;A<a;A++)r[A]=s[A].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Xt(n){let e={};for(let t=0;t<n.length;t++){let i=ki(n[t]);for(let s in i)e[s]=i[s]}return e}function Tc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function fd(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function nl(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var gh={clone:ki,merge:Xt},pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pd,this.fragmentShader=md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ki(e.uniforms),this.uniformsGroups=fd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let A=this.uniforms[s].value;A&&A.isTexture?t.uniforms[s]={type:"t",value:A.toJSON(e).uuid}:A&&A.isColor?t.uniforms[s]={type:"c",value:A.getHex()}:A&&A.isVector2?t.uniforms[s]={type:"v2",value:A.toArray()}:A&&A.isVector3?t.uniforms[s]={type:"v3",value:A.toArray()}:A&&A.isVector4?t.uniforms[s]={type:"v4",value:A.toArray()}:A&&A.isMatrix3?t.uniforms[s]={type:"m3",value:A.toArray()}:A&&A.isMatrix4?t.uniforms[s]={type:"m4",value:A.toArray()}:t.uniforms[s]={value:A}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new et().setHex(s.value);break;case"v2":this.uniforms[i].value=new Je().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new mt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Fe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new pt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ps=class extends Un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var xA=class extends fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vA=class extends fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function As(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Kr(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var pi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let A;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}A=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(s=r,r=t[--i-1],e>=r)break e}A=i,i=0;break t}break n}for(;i<A;){let a=i+A>>>1;e<t[a]?A=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let A=0;A!==s;++A)t[A]=i[r+A];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yA=class extends pi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yo,endingEnd:yo}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,A=e+1,a=s[r],o=s[A];if(a===void 0)switch(this.getSettings_().endingStart){case Mo:r=e,a=2*t-i;break;case So:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Mo:A=e,o=2*i-t;break;case So:A=1,o=i+s[1]-s[0];break;default:A=e-1,o=t}let l=(i-t)*.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-i),this._offsetPrev=r*c,this._offsetNext=A*c}interpolate_(e,t,i,s){let r=this.resultBuffer,A=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),y=g*g,p=y*g,m=-h*p+2*h*y-h*g,S=(1+h)*p+(-1.5-2*h)*y+(-.5+h)*g+1,C=(-1-f)*p+(1.5+f)*y+.5*g,b=f*p-f*y;for(let T=0;T!==a;++T)r[T]=m*A[c+T]+S*A[l+T]+C*A[o+T]+b*A[u+T];return r}},MA=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,A=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(i-t)/(s-t),u=1-c;for(let h=0;h!==a;++h)r[h]=A[l+h]*u+A[o+h]*c;return r}},SA=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bA=class extends pi{interpolate_(e,t,i,s){let r=this.resultBuffer,A=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let g=(i-t)/(s-t),y=1-g;for(let p=0;p!==a;++p)r[p]=A[l+p]*y+A[o+p]*g;return r}let h=a*2,f=e-1;for(let g=0;g!==a;++g){let y=A[l+g],p=A[o+g],m=f*h+g*2,S=u[m],C=u[m+1],b=e*h+g*2,T=c[b],w=c[b+1],d=_d(i,t,S,T,s);r[g]=_h(d,y,C,w,p)}return r}};function _h(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function gd(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function _d(n,e,t,i,s){let r=(n-e)/(s-e);for(let A=0;A<8;A++){let a=_h(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let o=gd(r,e,t,i,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-a/o))}return r}var dn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=As(t,this.TimeBufferType),this.values=As(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:As(e.times,Array),values:As(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Kr(e.settings)&&(i.settings={inTangents:As(e.settings.inTangents,Array),outTangents:As(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new SA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new MA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bA(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ks:t=this.InterpolantFactoryMethodDiscrete;break;case cA:t=this.InterpolantFactoryMethodLinear;break;case jr:t=this.InterpolantFactoryMethodSmooth;break;case vo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ue("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ks;case this.InterpolantFactoryMethodLinear:return cA;case this.InterpolantFactoryMethodSmooth:return jr;case this.InterpolantFactoryMethodBezier:return vo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Kr(this.settings)&&(Pc(this.settings.inTangents,e),Pc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Kr(this.settings)&&(Cc(this.settings.inTangents,e),Cc(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,A=s-1;for(;r!==s&&i[r]<e;)++r;for(;A!==-1&&i[A]>t;)--A;if(++A,r!==0||A!==s){r>=A&&(A=Math.max(A,1),r=A-1);let a=this.getValueSize();this.times=i.slice(r,A),this.values=this.values.slice(r*a,A*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let A=null;for(let a=0;a!==r;a++){let o=i[a];if(typeof o=="number"&&isNaN(o)){ze("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(A!==null&&A>o){ze("KeyframeTrack: Out of order keys.",this,a,o,A),e=!1;break}A=o}if(s!==void 0&&qu(s))for(let a=0,o=s.length;a!==o;++a){let l=s[a];if(isNaN(l)){ze("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===jr,r=e.length-1,A=1;for(let a=1;a<r;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(s)o=!0;else{let u=a*i,h=u-i,f=u+i;for(let g=0;g!==i;++g){let y=t[u+g];if(y!==t[h+g]||y!==t[f+g]){o=!0;break}}}if(o){if(a!==A){e[A]=e[a];let u=a*i,h=A*i;for(let f=0;f!==i;++f)t[h+f]=t[u+f]}++A}}if(r>0){e[A]=e[r];for(let a=r*i,o=A*i,l=0;l!==i;++l)t[o+l]=t[a+l];++A}return A!==e.length?(this.times=e.slice(0,A),this.values=t.slice(0,A*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Kr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pc(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Cc(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=cA;var mi=class extends dn{constructor(e,t,i){super(e,t,i)}};mi.prototype.ValueTypeName="bool";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=ks;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var wA=class extends dn{constructor(e,t,i,s){super(e,t,i,s)}};wA.prototype.ValueTypeName="color";var EA=class extends dn{constructor(e,t,i,s){super(e,t,i,s)}};EA.prototype.ValueTypeName="number";var TA=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,A=this.sampleValues,a=this.valueSize,o=(i-t)/(s-t),l=e*a;for(let c=l+a;l!==c;l+=4)Jt.slerpFlat(r,0,A,l-a,A,l,o);return r}},nr=class extends dn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new TA(this.times,this.values,this.getValueSize(),e)}};nr.prototype.ValueTypeName="quaternion";nr.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends dn{constructor(e,t,i){super(e,t,i)}};gi.prototype.ValueTypeName="string";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=ks;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var PA=class extends dn{constructor(e,t,i,s){super(e,t,i,s)}};PA.prototype.ValueTypeName="vector";var CA=class{constructor(e,t,i){let s=this,r=!1,A=0,a=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,A,a),r=!0},this.itemEnd=function(c){A++,s.onProgress!==void 0&&s.onProgress(c,A,a),A===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,h=l.length;u<h;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xh=new CA,RA=class{constructor(e){this.manager=e!==void 0?e:xh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};RA.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qr=new k,$r=new Jt,In=new k,Ui=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Qr,$r,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qr,$r,In.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Qr,$r,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qr,$r,In.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ci=new k,Rc=new Je,Dc=new Je,cn=class extends Ui{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hA*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hA*2*Math.atan(Math.tan($a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ci.x,ci.y).multiplyScalar(-e/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ci.x,ci.y).multiplyScalar(-e/ci.z)}getViewSize(e,t){return this.getViewBounds(e,Rc,Dc),t.subVectors(Dc,Rc)}setViewOffset(e,t,i,s,r,A){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=A,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($a*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,A=this.view;if(this.view!==null&&this.view.enabled){let o=A.fullWidth,l=A.fullHeight;r+=A.offsetX*s/o,t-=A.offsetY*i/l,s*=A.width/o,i*=A.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var DA=class extends Ui{constructor(e=-1,t=1,i=1,s=-1,r=.1,A=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=A,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,A){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=A,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,A=i+e,a=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,A=r+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,A,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var as=-90,os=1,ms=class extends un{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(as,os,e,t);s.layers=this.layers,this.add(s);let r=new cn(as,os,e,t);r.layers=this.layers,this.add(r);let A=new cn(as,os,e,t);A.layers=this.layers,this.add(A);let a=new cn(as,os,e,t);a.layers=this.layers,this.add(a);let o=new cn(as,os,e,t);o.layers=this.layers,this.add(o);let l=new cn(as,os,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,A,a,o]=t;for(let l of t)this.remove(l);if(e===gn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),A.up.set(0,0,1),A.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Vs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),A.up.set(0,0,-1),A.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,A,a,o,l,c]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,A),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(u,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},IA=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var il="\\[\\]\\.:\\/",xd=new RegExp("["+il+"]","g"),sl="[^"+il+"]",vd="[^"+il.replace("\\.","")+"]",yd=/((?:WC+[\/:])*)/.source.replace("WC",sl),Md=/(WCOD+)?/.source.replace("WCOD",vd),Sd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sl),bd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sl),wd=new RegExp("^"+yd+Md+Sd+bd+"$"),Ed=["material","materials","bones","map"],wo=class{constructor(e,t,i){let s=i||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ft=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xd,"")}static parseTrackName(e){let t=wd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ed.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let A=0;A<r.length;A++){let a=r[A];if(a.name===t||a.uuid===t)return a;let o=i(a.children);if(o)return o}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let A=e[s];if(A===void 0){let l=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}o=this.BindingType.ArrayElement,this.resolvedProperty=A,this.propertyIndex=r}else A.fromArray!==void 0&&A.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=A):Array.isArray(A)?(o=this.BindingType.EntireArray,this.resolvedProperty=A):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=wo;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J0=new Float32Array(1);var cl=class cl{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};cl.prototype.isMatrix2=!0;var Eo=cl;function rl(n,e,t,i){let s=Td(i);switch(t){case qo:return n*e;case Zo:return n*e/s.components*s.byteLength;case kA:return n*e/s.components*s.byteLength;case vi:return n*e*2/s.components*s.byteLength;case HA:return n*e*2/s.components*s.byteLength;case Yo:return n*e*3/s.components*s.byteLength;case Rn:return n*e*4/s.components*s.byteLength;case GA:return n*e*4/s.components*s.byteLength;case rr:case Ar:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ar:case or:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case WA:case qA:return Math.max(n,16)*Math.max(e,8)/4;case VA:case XA:return Math.max(n,8)*Math.max(e,8)/2;case YA:case ZA:case KA:case QA:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case JA:case lr:case $A:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jA:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ea:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ta:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case na:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ia:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case sa:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ra:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Aa:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case aa:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case oa:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case la:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ca:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ha:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ua:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case da:case fa:case pa:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ma:case ga:return Math.ceil(n/4)*Math.ceil(e/4)*8;case cr:case _a:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Td(n){switch(n){case fn:case Go:return{byteLength:1,components:1};case xs:case Vo:case Cn:return{byteLength:2,components:1};case BA:case zA:return{byteLength:2,components:4};case Tn:case OA:case Pn:return{byteLength:4,components:1};case Wo:case Xo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Hh(){let n=null,e=!1,t=null,i=null;function s(r,A){i=n.requestAnimationFrame(s),t(r,A)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Cd(n){let e=new WeakMap;function t(a,o){let l=a.array,c=a.usage,u=l.byteLength,h=n.createBuffer();n.bindBuffer(o,h),n.bufferData(o,l,c),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,o,l){let c=o.array,u=o.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,c);else{u.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<u.length;f++){let g=u[h],y=u[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++h,u[h]=y)}u.length=h+1;for(let f=0,g=u.length;f<g;f++){let y=u[f];n.bufferSubData(l,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let o=e.get(a);o&&(n.deleteBuffer(o.buffer),e.delete(a))}function A(a,o){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,o));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,o),l.version=a.version}}return{get:s,remove:r,update:A}}var Rd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dd=`#ifdef USE_ALPHAHASH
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
#endif`,Id=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ld=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ud=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fd=`#ifdef USE_AOMAP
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
#endif`,Od=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bd=`#ifdef USE_BATCHING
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
#endif`,zd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vd=`#ifdef USE_IRIDESCENCE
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
#endif`,Wd=`#ifdef USE_BUMPMAP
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
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$d=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jd=`#define PI 3.141592653589793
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
} // validated`,ef=`vec3 transformedNormal = objectNormal;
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
#endif`,tf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Af="gl_FragColor = linearToOutputTexel( gl_FragColor );",af=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,of=`#ifdef USE_ENVMAP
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
#endif`,lf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cf=`#ifdef USE_ENVMAP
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
#endif`,hf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uf=`#ifdef USE_ENVMAP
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
#endif`,df=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gf=`#ifdef USE_GRADIENTMAP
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
}`,_f=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mf=`#ifdef USE_ENVMAP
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
#endif`,Sf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tf=`PhysicalMaterial material;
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
#endif`,Pf=`uniform sampler2D dfgLUT;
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
}`,Cf=`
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
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Df=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,If=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ff=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Of=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kf=`#if defined( USE_POINTS_UV )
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
#endif`,Hf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qf=`#ifdef USE_MORPHTARGETS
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
#endif`,Yf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$f=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jf=`#ifdef USE_NORMALMAP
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
#endif`,ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,np=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ip=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ap=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ap=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,op=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pp=`float getShadowMask() {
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
}`,mp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gp=`#ifdef USE_SKINNING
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
#endif`,_p=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xp=`#ifdef USE_SKINNING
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
#endif`,vp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bp=`#ifdef USE_TRANSMISSION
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
#endif`,wp=`#ifdef USE_TRANSMISSION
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dp=`uniform sampler2D t2D;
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lp=`uniform float backgroundBlurriness;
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
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Up=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fp=`#include <common>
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
}`,Op=`#if DEPTH_PACKING == 3200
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
}`,Bp=`#define DISTANCE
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
}`,zp=`#define DISTANCE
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
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`uniform float scale;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Wp=`#include <common>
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
}`,Xp=`uniform vec3 diffuse;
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
}`,qp=`#define LAMBERT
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
}`,Yp=`#define LAMBERT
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
}`,Zp=`#define MATCAP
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
}`,Jp=`#define MATCAP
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
}`,Kp=`#define NORMAL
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
}`,Qp=`#define NORMAL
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
}`,$p=`#define PHONG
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
}`,jp=`#define PHONG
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
}`,em=`#define STANDARD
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
}`,tm=`#define STANDARD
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
}`,nm=`#define TOON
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
}`,im=`#define TOON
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
}`,sm=`uniform float size;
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
}`,rm=`uniform vec3 diffuse;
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
}`,Am=`#include <common>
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
}`,am=`uniform vec3 color;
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
}`,om=`uniform float rotation;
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
}`,lm=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Rd,alphahash_pars_fragment:Dd,alphamap_fragment:Id,alphamap_pars_fragment:Ld,alphatest_fragment:Nd,alphatest_pars_fragment:Ud,aomap_fragment:Fd,aomap_pars_fragment:Od,batching_pars_vertex:Bd,batching_vertex:zd,begin_vertex:kd,beginnormal_vertex:Hd,bsdfs:Gd,iridescence_fragment:Vd,bumpmap_pars_fragment:Wd,clipping_planes_fragment:Xd,clipping_planes_pars_fragment:qd,clipping_planes_pars_vertex:Yd,clipping_planes_vertex:Zd,color_fragment:Jd,color_pars_fragment:Kd,color_pars_vertex:Qd,color_vertex:$d,common:jd,defaultnormal_vertex:ef,displacementmap_pars_vertex:tf,displacementmap_vertex:nf,emissivemap_fragment:sf,emissivemap_pars_fragment:rf,colorspace_fragment:Af,colorspace_pars_fragment:af,envmap_fragment:of,envmap_common_pars_fragment:lf,envmap_pars_fragment:cf,envmap_pars_vertex:hf,envmap_physical_pars_fragment:Mf,envmap_vertex:uf,fog_vertex:df,fog_pars_vertex:ff,fog_fragment:pf,fog_pars_fragment:mf,gradientmap_pars_fragment:gf,lightmap_pars_fragment:_f,lights_lambert_fragment:xf,lights_lambert_pars_fragment:vf,lights_pars_begin:yf,lights_toon_fragment:Sf,lights_toon_pars_fragment:bf,lights_phong_fragment:wf,lights_phong_pars_fragment:Ef,lights_physical_fragment:Tf,lights_physical_pars_fragment:Pf,lights_fragment_begin:Cf,lights_fragment_maps:Rf,lights_fragment_end:Df,lightprobes_pars_fragment:If,logdepthbuf_fragment:Lf,logdepthbuf_pars_fragment:Nf,logdepthbuf_pars_vertex:Uf,logdepthbuf_vertex:Ff,map_fragment:Of,map_pars_fragment:Bf,map_particle_fragment:zf,map_particle_pars_fragment:kf,metalnessmap_fragment:Hf,metalnessmap_pars_fragment:Gf,morphinstance_vertex:Vf,morphcolor_vertex:Wf,morphnormal_vertex:Xf,morphtarget_pars_vertex:qf,morphtarget_vertex:Yf,normal_fragment_begin:Zf,normal_fragment_maps:Jf,normal_pars_fragment:Kf,normal_pars_vertex:Qf,normal_vertex:$f,normalmap_pars_fragment:jf,clearcoat_normal_fragment_begin:ep,clearcoat_normal_fragment_maps:tp,clearcoat_pars_fragment:np,iridescence_pars_fragment:ip,opaque_fragment:sp,packing:rp,premultiplied_alpha_fragment:Ap,project_vertex:ap,dithering_fragment:op,dithering_pars_fragment:lp,roughnessmap_fragment:cp,roughnessmap_pars_fragment:hp,shadowmap_pars_fragment:up,shadowmap_pars_vertex:dp,shadowmap_vertex:fp,shadowmask_pars_fragment:pp,skinbase_vertex:mp,skinning_pars_vertex:gp,skinning_vertex:_p,skinnormal_vertex:xp,specularmap_fragment:vp,specularmap_pars_fragment:yp,tonemapping_fragment:Mp,tonemapping_pars_fragment:Sp,transmission_fragment:bp,transmission_pars_fragment:wp,uv_pars_fragment:Ep,uv_pars_vertex:Tp,uv_vertex:Pp,worldpos_vertex:Cp,background_vert:Rp,background_frag:Dp,backgroundCube_vert:Ip,backgroundCube_frag:Lp,cube_vert:Np,cube_frag:Up,depth_vert:Fp,depth_frag:Op,distance_vert:Bp,distance_frag:zp,equirect_vert:kp,equirect_frag:Hp,linedashed_vert:Gp,linedashed_frag:Vp,meshbasic_vert:Wp,meshbasic_frag:Xp,meshlambert_vert:qp,meshlambert_frag:Yp,meshmatcap_vert:Zp,meshmatcap_frag:Jp,meshnormal_vert:Kp,meshnormal_frag:Qp,meshphong_vert:$p,meshphong_frag:jp,meshphysical_vert:em,meshphysical_frag:tm,meshtoon_vert:nm,meshtoon_frag:im,points_vert:sm,points_frag:rm,shadow_vert:Am,shadow_frag:am,sprite_vert:om,sprite_frag:lm},xe={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},zn={basic:{uniforms:Xt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Xt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Xt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Xt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Xt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new et(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Xt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Xt([xe.points,xe.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Xt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Xt([xe.common,xe.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Xt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Xt([xe.sprite,xe.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:Xt([xe.common,xe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:Xt([xe.lights,xe.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};zn.physical={uniforms:Xt([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var xa={r:0,b:0,g:0},cm=new pt,Gh=new Fe;Gh.set(-1,0,0,0,1,0,0,0,1);function hm(n,e,t,i,s,r){let A=new et(0),a=s===!0?0:1,o,l,c=null,u=0,h=null;function f(S){let C=S.isScene===!0?S.background:null;if(C&&C.isTexture){let b=S.backgroundBlurriness>0;C=e.get(C,b)}return C}function g(S){let C=!1,b=f(S);b===null?p(A,a):b&&b.isColor&&(p(b,1),C=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(S,C){let b=f(C);b&&b.isCubeTexture?(l===void 0&&(l=new xn(new fs(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:ki(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,w,d){this.matrixWorld.copyPosition(d.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(cm.makeRotationFromEuler(C.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Gh),l.material.toneMapped=$e.getTransfer(b.colorSpace)!==At,(c!==b||u!==b.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,c=b,u=b.version,h=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(o===void 0&&(o=new xn(new tr(2,2),new Un({name:"BackgroundMaterial",uniforms:ki(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=b,o.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,o.material.toneMapped=$e.getTransfer(b.colorSpace)!==At,b.matrixAutoUpdate===!0&&b.updateMatrix(),o.material.uniforms.uvTransform.value.copy(b.matrix),(c!==b||u!==b.version||h!==n.toneMapping)&&(o.material.needsUpdate=!0,c=b,u=b.version,h=n.toneMapping),o.layers.enableAll(),S.unshift(o,o.geometry,o.material,0,0,null))}function p(S,C){S.getRGB(xa,nl(n)),t.buffers.color.setClear(xa.r,xa.g,xa.b,C,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}return{getClearColor:function(){return A},setClearColor:function(S,C=1){A.set(S),a=C,p(A,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,p(A,a)},render:g,addToRenderList:y,dispose:m}}function um(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,A=!1;function a(U,B,X,D,V){let Y=!1,W=u(U,D,X,B);r!==W&&(r=W,l(r.object)),Y=f(U,D,X,V),Y&&g(U,D,X,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(Y||A)&&(A=!1,b(U,B,X,D),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function o(){return n.createVertexArray()}function l(U){return n.bindVertexArray(U)}function c(U){return n.deleteVertexArray(U)}function u(U,B,X,D){let V=D.wireframe===!0,Y=i[B.id];Y===void 0&&(Y={},i[B.id]=Y);let W=U.isInstancedMesh===!0?U.id:0,K=Y[W];K===void 0&&(K={},Y[W]=K);let H=K[X.id];H===void 0&&(H={},K[X.id]=H);let ee=H[V];return ee===void 0&&(ee=h(o()),H[V]=ee),ee}function h(U){let B=[],X=[],D=[];for(let V=0;V<t;V++)B[V]=0,X[V]=0,D[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:X,attributeDivisors:D,object:U,attributes:{},index:null}}function f(U,B,X,D){let V=r.attributes,Y=B.attributes,W=0,K=X.getAttributes();for(let H in K)if(K[H].location>=0){let ie=V[H],Se=Y[H];if(Se===void 0&&(H==="instanceMatrix"&&U.instanceMatrix&&(Se=U.instanceMatrix),H==="instanceColor"&&U.instanceColor&&(Se=U.instanceColor)),ie===void 0||ie.attribute!==Se||Se&&ie.data!==Se.data)return!0;W++}return r.attributesNum!==W||r.index!==D}function g(U,B,X,D){let V={},Y=B.attributes,W=0,K=X.getAttributes();for(let H in K)if(K[H].location>=0){let ie=Y[H];ie===void 0&&(H==="instanceMatrix"&&U.instanceMatrix&&(ie=U.instanceMatrix),H==="instanceColor"&&U.instanceColor&&(ie=U.instanceColor));let Se={};Se.attribute=ie,ie&&ie.data&&(Se.data=ie.data),V[H]=Se,W++}r.attributes=V,r.attributesNum=W,r.index=D}function y(){let U=r.newAttributes;for(let B=0,X=U.length;B<X;B++)U[B]=0}function p(U){m(U,0)}function m(U,B){let X=r.newAttributes,D=r.enabledAttributes,V=r.attributeDivisors;X[U]=1,D[U]===0&&(n.enableVertexAttribArray(U),D[U]=1),V[U]!==B&&(n.vertexAttribDivisor(U,B),V[U]=B)}function S(){let U=r.newAttributes,B=r.enabledAttributes;for(let X=0,D=B.length;X<D;X++)B[X]!==U[X]&&(n.disableVertexAttribArray(X),B[X]=0)}function C(U,B,X,D,V,Y,W){W===!0?n.vertexAttribIPointer(U,B,X,V,Y):n.vertexAttribPointer(U,B,X,D,V,Y)}function b(U,B,X,D){y();let V=D.attributes,Y=X.getAttributes(),W=B.defaultAttributeValues;for(let K in Y){let H=Y[K];if(H.location>=0){let ee=V[K];if(ee===void 0&&(K==="instanceMatrix"&&U.instanceMatrix&&(ee=U.instanceMatrix),K==="instanceColor"&&U.instanceColor&&(ee=U.instanceColor)),ee!==void 0){let ie=ee.normalized,Se=ee.itemSize,Oe=e.get(ee);if(Oe===void 0)continue;let Q=Oe.buffer,ge=Oe.type,ye=Oe.bytesPerElement,be=ge===n.INT||ge===n.UNSIGNED_INT||ee.gpuType===OA;if(ee.isInterleavedBufferAttribute){let me=ee.data,Be=me.isInterleavedBuffer===!0?me.stride:me.itemSize,ut=ee.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Ne=0;Ne<H.locationSize;Ne++)m(H.location+Ne,me.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Ne=0;Ne<H.locationSize;Ne++)p(H.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let Ne=0;Ne<H.locationSize;Ne++)C(H.location+Ne,Se/H.locationSize,ge,ie,Be*ye,(ut+Se/H.locationSize*Ne)*ye,be)}else{if(ee.isInstancedBufferAttribute){for(let me=0;me<H.locationSize;me++)m(H.location+me,ee.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let me=0;me<H.locationSize;me++)p(H.location+me);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let me=0;me<H.locationSize;me++)C(H.location+me,Se/H.locationSize,ge,ie,Se*ye,Se/H.locationSize*me*ye,be)}}else if(W!==void 0){let ie=W[K];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(H.location,ie);break;case 3:n.vertexAttrib3fv(H.location,ie);break;case 4:n.vertexAttrib4fv(H.location,ie);break;default:n.vertexAttrib1fv(H.location,ie)}}}}S()}function T(){N();for(let U in i){let B=i[U];for(let X in B){let D=B[X];for(let V in D){let Y=D[V];for(let W in Y)c(Y[W].object),delete Y[W];delete D[V]}}delete i[U]}}function w(U){if(i[U.id]===void 0)return;let B=i[U.id];for(let X in B){let D=B[X];for(let V in D){let Y=D[V];for(let W in Y)c(Y[W].object),delete Y[W];delete D[V]}}delete i[U.id]}function d(U){for(let B in i){let X=i[B];for(let D in X){let V=X[D];if(V[U.id]===void 0)continue;let Y=V[U.id];for(let W in Y)c(Y[W].object),delete Y[W];delete V[U.id]}}}function v(U){for(let B in i){let X=i[B],D=U.isInstancedMesh===!0?U.id:0,V=X[D];if(V!==void 0){for(let Y in V){let W=V[Y];for(let K in W)c(W[K].object),delete W[K];delete V[Y]}delete X[D],Object.keys(X).length===0&&delete i[B]}}}function N(){R(),A=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:v,releaseStatesOfProgram:d,initAttributes:y,enableAttribute:p,disableUnusedAttributes:S}}function dm(n,e,t){let i;function s(o){i=o}function r(o,l){n.drawArrays(i,o,l),t.update(l,i,1)}function A(o,l,c){c!==0&&(n.drawArraysInstanced(i,o,l,c),t.update(l,i,c))}function a(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,l,0,c);let h=0;for(let f=0;f<c;f++)h+=l[f];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=A,this.renderMultiDraw=a}function fm(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function A(d){return!(d!==Rn&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(d){let v=d===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==fn&&d!==Pn&&!v&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=o(l);c!==l&&(Ue("WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:A,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:C,maxFragmentUniforms:b,maxSamples:T,samples:w}}function pm(n){let e=this,t=null,i=0,s=!1,r=!1,A=new En,a=new Fe,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||i!==0||s;return s=h,i=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=c(u,h,0)},this.setState=function(u,h,f){let g=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?c(null):l();else{let S=r?0:i,C=S*4,b=m.clippingState||null;o.value=b,b=c(g,h,C,f);for(let T=0;T!==C;++T)b[T]=t[T];m.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function l(){o.value!==t&&(o.value=t,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(u,h,f,g){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=o.value,g!==!0||p===null){let m=f+y*4,S=h.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let C=0,b=f;C!==y;++C,b+=4)A.copy(u[C]).applyMatrix4(S,a),A.normal.toArray(p,b),p[b+3]=A.constant}o.value=p,o.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var pr=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new $s(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fs(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:ki(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:Fi});r.uniforms.tEquirect.value=t;let A=new xn(s,r),a=t.minFilter;return t.minFilter===Kn&&(t.minFilter=Zt),new ms(1,10,this).update(e,A),t.minFilter=a,A.geometry.dispose(),A.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let A=0;A<6;A++)e.setRenderTarget(this,A),e.clear(t,i,s);e.setRenderTarget(r)}},vh=256,mm=3,gm=20,Vh=256,Wh=16,_m=3,xm=new k,vm=new et,ya=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ms(1,10,null),this._boxMesh=new xn(new fs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:A=256,position:a=xm}=r,o=this._renderer;this._setSize(A);let l=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let u=o.autoClear,h=o.autoClearColor,f=o.autoClearDepth,g=o.autoClearStencil,y=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,y===null&&(e.background=o.getClearColor(vm));let p=new ms(i,s,c);return p.position.copy(a),p.update(o,e),o.autoClear=u,o.autoClearColor=h,o.autoClearDepth=f,o.autoClearStencil=g,e.background=y,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vh,ph(e))}_fromTexture(e,t){e.mapping===Bi||e.mapping===_s?this._setSize(e.image.length===0?vh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=yh(e,!1,!1),i=Math.log2(e)-mm;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=yh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let A=e.width>>t;e.viewport.set(0,0,A,A),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Bi||e.mapping===_s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ym(),this._integrationMaterial=Mm());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Wh);for(let A=0;A<=i;A++){let a=n.lodToRoughness(A,i);if(A>i-_m)r.roughness.value=a,this._renderCube(e,A,this._integrationMaterial);else{let o=a>0?Math.log2(t)+.5*Math.log2(6/(Vh*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=o,this._renderCube(e,A,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sm());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function yh(n,e,t){return new pr(n,{minFilter:Kn,generateMipmaps:e,type:Cn,colorSpace:Hs,depthBuffer:t})}function mr(n,e,t){return new Un({name:n,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:Kt,blending:Fi,depthTest:!1,depthWrite:!1})}function ym(){return mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vh}u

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
	`)}function Mm(){return mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wh}},`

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
	`)}function Sm(){return mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gm}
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
	`)}function Mh(){return mr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sh(){return mr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function bm(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?A(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===NA||f===UA)if(e.has(h)){let g=e.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let y=new pr(g.height);return y.fromEquirectangularTexture(n,h),e.set(h,y),h.addEventListener("dispose",l),a(y.texture,h.mapping)}else return null}}return h}function A(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===NA||f===UA,y=f===Bi||f===_s;if(g||y){let p=t.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new ya(n)),p=g?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let S=h.image;return g&&S&&S.height>0||y&&S&&o(S)?(i===null&&(i=new ya(n)),p=g?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",c),p.texture):null}}}return h}function a(h,f){return f===NA?h.mapping=Bi:f===UA&&(h.mapping=_s),h}function o(h){let f=0,g=6;for(let y=0;y<g;y++)h[y]!==void 0&&f++;return f===g}function l(h){let f=h.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function wm(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&zs("WebGLRenderer: "+i+" extension not supported."),s}}}function Em(n,e,t,i){let s={},r=new WeakMap,A=new FinalizationRegistry(g=>delete s[g]);function a(g){o(g.target)}function o(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],A.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),A.register(y,y.id,y),t.memory.geometries++),y}function c(g){let y=g.attributes;for(let p in y)e.update(y[p],n.ARRAY_BUFFER)}function u(g){let y=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let S=y!==null?y.array.length:p.array.length/3-1,C=p.count>=65535?Js:Zs,b=new C(Math.ceil(S/3)*6,1),T=b.array;if(y!==null){let d=y.array;m=y.version;for(let v=0,N=0;v<S;v+=3){let R=d[v+0],U=d[v+1],B=d[v+2];T[N++]=R,T[N++]=U,T[N++]=U,T[N++]=B,T[N++]=B,T[N++]=R}}else{m=p.version;for(let d=0,v=0;d<S;d+=3){let N=d+0,R=d+1,U=d+2;T[v++]=N,T[v++]=R,T[v++]=R,T[v++]=U,T[v++]=U,T[v++]=N}}b.version=m;let w=r.get(g);w&&e.remove(w),r.set(g,b)}function h(g){let y=r.get(g);if(y){let p=g.index;p!==null&&y.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&o(y)}}return{get:l,update:c,getWireframeAttribute:h,dispose:f}}function Tm(n,e,t){let i;function s(u){i=u}let r,A;function a(u){r=u.type,A=u.bytesPerElement}function o(u,h){n.drawElements(i,h,r,u*A),t.update(h,i,1)}function l(u,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,u*A,f),t.update(h,i,f))}function c(u,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,u,0,f);let y=0;for(let p=0;p<f;p++)y+=h[p];t.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Pm(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,A,a){switch(t.calls++,A){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:ze("WebGLInfo: Unknown draw mode:",A);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Cm(n,e,t){let i=new WeakMap,s=new mt;function r(A,a,o){let l=A.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,h=i.get(a);if(h===void 0||h.count!==u){let N=function(){d.dispose(),i.delete(a),a.removeEventListener("dispose",N)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],C=0;f===!0&&(C=1),g===!0&&(C=2),y===!0&&(C=3);let b=a.attributes.position.count*C,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*T*4*u),d=new Xs(w,b,T,u);d.type=Pn,d.needsUpdate=!0;let v=C*4;for(let R=0;R<u;R++){let U=p[R],B=m[R],X=S[R],D=b*T*4*R;for(let V=0;V<U.count;V++){let Y=V*v;f===!0&&(s.fromBufferAttribute(U,V),w[D+Y+0]=s.x,w[D+Y+1]=s.y,w[D+Y+2]=s.z,w[D+Y+3]=0),g===!0&&(s.fromBufferAttribute(B,V),w[D+Y+4]=s.x,w[D+Y+5]=s.y,w[D+Y+6]=s.z,w[D+Y+7]=0),y===!0&&(s.fromBufferAttribute(X,V),w[D+Y+8]=s.x,w[D+Y+9]=s.y,w[D+Y+10]=s.z,w[D+Y+11]=X.itemSize===4?s.w:1)}}h={count:u,texture:d,size:new Je(b,T)},i.set(a,h),a.addEventListener("dispose",N)}if(A.isInstancedMesh===!0&&A.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",A.morphTexture,t);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let g=a.morphTargetsRelative?1:1-f;o.getUniforms().setValue(n,"morphTargetBaseInfluence",g),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Rm(n,e,t,i,s){let r=new WeakMap;function A(l){let c=s.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:A,dispose:a}}var Dm={[No]:"LINEAR_TONE_MAPPING",[Uo]:"REINHARD_TONE_MAPPING",[Fo]:"CINEON_TONE_MAPPING",[Oo]:"ACES_FILMIC_TONE_MAPPING",[zo]:"AGX_TONE_MAPPING",[ko]:"NEUTRAL_TONE_MAPPING",[Bo]:"CUSTOM_TONE_MAPPING"};function Im(n,e,t,i,s,r){let A=new hn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,o=null,l=null,c=new nn;c.setAttribute("position",new _n([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new _n([0,2,0,0,2,0],2));let u=new ps({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new xn(c,u),f=new DA(-1,1,1,-1,0,1),g=null,y=null,p=!1,m,S=null,C=[],b=!1;this.setSize=function(T,w){A.setSize(T,w),a!==null&&a.setSize(T,w),o!==null&&o.setSize(T,w);for(let d=0;d<C.length;d++){let v=C[d];v.setSize&&v.setSize(T,w)}},this.setEffects=function(T){C=T,b=C.length>0&&C[0].isRenderPass===!0;let w=A.width,d=A.height;C.length>0&&a===null&&(a=new hn(w,d,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),o=new hn(w,d,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&C.some(N=>N.needsDepthTexture===!0);v!==(A.depthTexture!==null)&&(v===!0&&l===null&&(l=new Jn(w,d),r===!0&&(l.format=Qn,l.type=zi)),A.dispose(),A.depthTexture=v?l:null,A.resolveDepthBuffer=v,A.storeMultisampledDepthBuffer=v);for(let N=0;N<C.length;N++){let R=C[N];R.setSize&&R.setSize(w,d),v&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(T,w){if(p||T.toneMapping===On&&C.length===0)return!1;if(S=w,w!==null){let d=w.width,v=w.height;(A.width!==d||A.height!==v)&&this.setSize(d,v)}return b===!1&&T.setRenderTarget(A),m=T.toneMapping,T.toneMapping=On,!0},this.hasRenderPass=function(){return b},this.end=function(T,w){T.toneMapping=m,p=!0;let d=A,v=a;for(let N=0;N<C.length;N++){let R=C[N];R.enabled!==!1&&(R.render(T,v,d,w),R.needsSwap!==!1&&(d=v,v=v===a?o:a))}if(g!==T.outputColorSpace||y!==T.toneMapping){g=T.outputColorSpace,y=T.toneMapping,u.defines={},$e.getTransfer(g)===At&&(u.defines.SRGB_TRANSFER="");let N=Dm[y];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=d.texture,T.setRenderTarget(S),T.render(h,f),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){A.dispose(),a!==null&&a.dispose(),o!==null&&o.dispose(),c.dispose(),u.dispose()}}var Xh=new tn,qh=new Jn(1,1),Yh=new js(1),Zh=new Xs,Jh=new fA,Kh=new $s,bh=[],wh=[],Eh=new Float32Array(16),Th=new Float32Array(9),Ph=new Float32Array(4);function Ms(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=bh[s];if(r===void 0&&(r=new Float32Array(s),bh[s]=r),e!==0){i.toArray(r,0);for(let A=1,a=0;A!==e;++A)a+=t,n[A].toArray(r,a)}return r}function Rt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ma(n,e){let t=wh[e];t===void 0&&(t=new Int32Array(e),wh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Lm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Nm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;n.uniform2fv(this.addr,e),Dt(t,e)}}function Um(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;n.uniform3fv(this.addr,e),Dt(t,e)}}function Fm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;n.uniform4fv(this.addr,e),Dt(t,e)}}function Om(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Rt(t,i))return;Ph.set(i),n.uniformMatrix2fv(this.addr,!1,Ph),Dt(t,i)}}function Bm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Rt(t,i))return;Th.set(i),n.uniformMatrix3fv(this.addr,!1,Th),Dt(t,i)}}function zm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Rt(t,i))return;Eh.set(i),n.uniformMatrix4fv(this.addr,!1,Eh),Dt(t,i)}}function km(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Hm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;n.uniform2iv(this.addr,e),Dt(t,e)}}function Gm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;n.uniform3iv(this.addr,e),Dt(t,e)}}function Vm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;n.uniform4iv(this.addr,e),Dt(t,e)}}function Wm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Xm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;n.uniform2uiv(this.addr,e),Dt(t,e)}}function qm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;n.uniform3uiv(this.addr,e),Dt(t,e)}}function Ym(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;n.uniform4uiv(this.addr,e),Dt(t,e)}}function Sa(n){return n.version===0&&(n.compareFunction=$o,n.needsUpdate=!0),n}function Zm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Sa(qh):r=Xh,t.setTexture2D(e||r,s)}function Jm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Jh,s)}function Km(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Sa(Yh):r=Kh,t.setTextureCube(e||r,s)}function Qm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Zh,s)}function $m(n){switch(n){case 5126:return Lm;case 35664:return Nm;case 35665:return Um;case 35666:return Fm;case 35674:return Om;case 35675:return Bm;case 35676:return zm;case 5124:case 35670:return km;case 35667:case 35671:return Hm;case 35668:case 35672:return Gm;case 35669:case 35673:return Vm;case 5125:return Wm;case 36294:return Xm;case 36295:return qm;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Zm;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return Km;case 36289:case 36303:case 36311:case 36292:return Qm}}function jm(n,e){n.uniform1fv(this.addr,e)}function eg(n,e){let t=Ms(e,this.size,2);n.uniform2fv(this.addr,t)}function tg(n,e){let t=Ms(e,this.size,3);n.uniform3fv(this.addr,t)}function ng(n,e){let t=Ms(e,this.size,4);n.uniform4fv(this.addr,t)}function ig(n,e){let t=Ms(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function sg(n,e){let t=Ms(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function rg(n,e){let t=Ms(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ag(n,e){n.uniform1iv(this.addr,e)}function ag(n,e){n.uniform2iv(this.addr,e)}function og(n,e){n.uniform3iv(this.addr,e)}function lg(n,e){n.uniform4iv(this.addr,e)}function cg(n,e){n.uniform1uiv(this.addr,e)}function hg(n,e){n.uniform2uiv(this.addr,e)}function ug(n,e){n.uniform3uiv(this.addr,e)}function dg(n,e){n.uniform4uiv(this.addr,e)}function fg(n,e,t){let i=this.cache,s=e.length,r=Ma(t,s);Rt(i,r)||(n.uniform1iv(this.addr,r),Dt(i,r));let A;this.type===n.SAMPLER_2D_SHADOW?A=Sa(qh):A=Xh;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||A,r[a])}function pg(n,e,t){let i=this.cache,s=e.length,r=Ma(t,s);Rt(i,r)||(n.uniform1iv(this.addr,r),Dt(i,r));for(let A=0;A!==s;++A)t.setTexture3D(e[A]||Jh,r[A])}function mg(n,e,t){let i=this.cache,s=e.length,r=Ma(t,s);Rt(i,r)||(n.uniform1iv(this.addr,r),Dt(i,r));let A;this.type===n.SAMPLER_CUBE_SHADOW?A=Sa(Yh):A=Kh;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||A,r[a])}function gg(n,e,t){let i=this.cache,s=e.length,r=Ma(t,s);Rt(i,r)||(n.uniform1iv(this.addr,r),Dt(i,r));for(let A=0;A!==s;++A)t.setTexture2DArray(e[A]||Zh,r[A])}function _g(n){switch(n){case 5126:return jm;case 35664:return eg;case 35665:return tg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return Ag;case 35667:case 35671:return ag;case 35668:case 35672:return og;case 35669:case 35673:return lg;case 5125:return cg;case 36294:return hg;case 36295:return ug;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return gg}}var dl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$m(t.type)}},fl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_g(t.type)}},pl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,A=s.length;r!==A;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},hl=/(\w+)(\])?(\[|\.)?/g;function Ch(n,e){n.seq.push(e),n.map[e.id]=e}function xg(n,e,t){let i=n.name,s=i.length;for(hl.lastIndex=0;;){let r=hl.exec(i),A=hl.lastIndex,a=r[1],o=r[2]==="]",l=r[3];if(o&&(a=a|0),l===void 0||l==="["&&A+2===s){Ch(t,l===void 0?new dl(a,n,e):new fl(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new pl(a),Ch(t,u)),t=u}}}var vs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let A=0;A<i;++A){let a=e.getActiveUniform(t,A),o=e.getUniformLocation(t,a.name);xg(a,o,this)}let s=[],r=[];for(let A of this.seq)A.type===e.SAMPLER_2D_SHADOW||A.type===e.SAMPLER_CUBE_SHADOW||A.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(A):r.push(A);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,A=t.length;r!==A;++r){let a=t[r],o=i[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let A=e[s];A.id in t&&i.push(A)}return i}};function Rh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var vg=37297,yg=0;function Mg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let A=s;A<r;A++){let a=A+1;i.push(`${a===e?">":" "} ${a}: ${t[A]}`)}return i.join(`
`)}var Dh=new Fe;function Sg(n){$e._getMatrix(Dh,$e.workingColorSpace,n);let e=`mat3( ${Dh.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(n)){case Gs:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ih(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let A=/ERROR: 0:(\d+)/.exec(r);if(A){let a=parseInt(A[1]);return t.toUpperCase()+`

`+r+`

`+Mg(n.getShaderSource(e),a)}else return r}function bg(n,e){let t=Sg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wg={[No]:"Linear",[Uo]:"Reinhard",[Fo]:"Cineon",[Oo]:"ACESFilmic",[zo]:"AgX",[ko]:"Neutral",[Bo]:"Custom"};function Eg(n,e){let t=wg[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var va=new k;function Tg(){$e.getLuminanceCoefficients(va);let n=va.x.toFixed(4),e=va.y.toFixed(4),t=va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function Cg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Rg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),A=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[A]={type:r.type,location:n.getAttribLocation(e,A),locationSize:a}}return t}function fr(n){return n!==""}function Lh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Nh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ml(n){return n.replace(Dg,Ig)}function Ig(n,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ml(t)}var Lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uh(n){return n.replace(Lg,Ng)}function Ng(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fh(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Ug={[ir]:"SHADOWMAP_TYPE_PCF",[gs]:"SHADOWMAP_TYPE_VSM"};function Fg(n){return Ug[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Og={[_s]:"ENVMAP_MODE_REFRACTION"};function Bg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Og[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zg={[Lo]:"ENVMAP_BLENDING_MULTIPLY",[jc]:"ENVMAP_BLENDING_MIX",[eh]:"ENVMAP_BLENDING_ADD"};function kg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":zg[n.combine]||"ENVMAP_BLENDING_NONE"}function Hg(n,e,t,i){let s=n.getContext(),r=t.defines,A=t.vertexShader,a=t.fragmentShader,o=Fg(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Bg(t),u=kg(t),h=Pg(t),f=Cg(r),g=s.createProgram(),y,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(fr).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(fr).join(`
`),p.length>0&&(p+=`
`)):(y=[Fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),p=[Fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==On?"#define TONE_MAPPING":"",t.toneMapping!==On?Ze.tonemapping_pars_fragment:"",t.toneMapping!==On?Eg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,bg("linearToOutputTexel",t.outputColorSpace),Tg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fr).join(`
`)),A=ml(A),A=Lh(A,t),A=Nh(A,t),a=ml(a),a=Lh(a,t),a=Nh(a,t),A=Uh(A),a=Uh(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===hr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=m+y+A,C=m+p+a,b=Rh(s,s.VERTEX_SHADER,S),T=Rh(s,s.FRAGMENT_SHADER,C);s.attachShader(g,b),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(R){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",B=s.getShaderInfoLog(b)||"",X=s.getShaderInfoLog(T)||"",D=U.trim(),V=B.trim(),Y=X.trim(),W=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,b,T);else{let H=Ih(s,b,"vertex"),ee=Ih(s,T,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+H+`
`+ee)}else D!==""?Ue("WebGLProgram: Program Info Log:",D):(V===""||Y==="")&&(K=!1);K&&(R.diagnostics={runnable:W,programLog:D,vertexShader:{log:V,prefix:y},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(b),s.deleteShader(T),d=new vs(s,g),v=Rg(s,g)}let d;this.getUniforms=function(){return d===void 0&&w(this),d};let v;this.getAttributes=function(){return v===void 0&&w(this),v};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,vg)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=T,this}var Gg=0,gl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new _l(e),t.set(e,i)),i}},_l=class{constructor(e){this.id=Gg++,this.code=e,this.usedTimes=0}};function Vg(n){return n===vi||n===lr||n===cr}function Wg(n,e,t,i,s,r){let A=new qs,a=new gl,o=new Set,l=[],c=new Map,u=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(d){return o.add(d),d===0?"uv":`uv${d}`}function g(d,v,N,R,U,B){let X=R.fog,D=U.geometry,V=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?R.environment:null,Y=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,W=e.get(d.envMap||V,Y),K=h[d.type],H=i.precision;d.precision!==null&&(H=i.getMaxPrecision(d.precision),H!==d.precision&&Ue("WebGLProgram.getParameters:",d.precision,"not supported, using",H,"instead."));let ee=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ie=ee!==void 0?ee.length:0,Se=0;D.morphAttributes.position!==void 0&&(Se=1),D.morphAttributes.normal!==void 0&&(Se=2),D.morphAttributes.color!==void 0&&(Se=3);let Oe,Q,ge,ye;if(K){let _e=zn[K];Oe=_e.vertexShader,Q=_e.fragmentShader}else{Oe=d.vertexShader,Q=d.fragmentShader;let _e=a.getVertexShaderStage(d),at=a.getFragmentShaderStage(d);a.update(d,_e,at),ge=_e.id,ye=at.id}let be=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Be=U.isInstancedMesh===!0,ut=U.isBatchedMesh===!0,Ne=!!d.map,nt=!!d.matcap,rt=!!W,ke=rt&&W.isPMREMTexture===!0,gt=!!d.aoMap,Mt=!!d.lightMap,It=!!d.bumpMap&&d.wireframe===!1,dt=!!d.normalMap,pn=!!d.displacementMap,ne=!!d.emissiveMap,re=!!d.metalnessMap,Ie=!!d.roughnessMap,Re=d.anisotropy>0,I=d.clearcoat>0,He=d.diffuseRoughness>0,Ge=d.dispersion>0,Xe=d.retroreflectivity>0,ae=d.iridescence>0,yt=d.sheen>0,Le=d.transmission>0,Ve=Re&&!!d.anisotropyMap,M=I&&!!d.clearcoatMap,_=I&&!!d.clearcoatNormalMap,O=I&&!!d.clearcoatRoughnessMap,se=He&&!!d.diffuseRoughnessMap,te=ae&&!!d.iridescenceMap,le=ae&&!!d.iridescenceThicknessMap,fe=yt&&!!d.sheenColorMap,J=yt&&!!d.sheenRoughnessMap,$=!!d.specularMap,he=!!d.specularColorMap,P=!!d.specularIntensityMap,j=Le&&!!d.transmissionMap,Z=Le&&!!d.thicknessMap,ue=!!d.gradientMap,oe=!!d.alphaMap,ce=d.alphaTest>0,Ce=!!d.alphaHash,Ye=!!d.extensions,Ae=On;d.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(Ae=n.toneMapping);let De=ke?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,qe={shaderID:K,shaderType:d.type,shaderName:d.name,vertexShader:Oe,fragmentShader:Q,defines:d.defines,customVertexShaderID:ge,customFragmentShaderID:ye,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:H,batching:ut,batchingColor:ut&&U._colorsTexture!==null,instancing:Be,instancingColor:Be&&U.instanceColor!==null,instancingMorph:Be&&U.morphTexture!==null,outputColorSpace:be===null?n.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Ne,matcap:nt,envMap:rt,envMapMode:rt&&W.mapping,envMapPMREM:ke,envMapMaxLod:ke?De.length-1:null,envMapSize:ke?De[0].width:null,aoMap:gt,lightMap:Mt,bumpMap:It,normalMap:dt,displacementMap:pn,emissiveMap:ne,normalMapObjectSpace:dt&&d.normalMapType===ih,normalMapTangentSpace:dt&&d.normalMapType===Jo,packedNormalMap:dt&&d.normalMapType===Jo&&Vg(d.normalMap.format),metalnessMap:re,roughnessMap:Ie,anisotropy:Re,anisotropyMap:Ve,clearcoat:I,clearcoatMap:M,clearcoatNormalMap:_,clearcoatRoughnessMap:O,diffuseRoughness:He,diffuseRoughnessMap:se,dispersion:Ge,retroreflection:Xe,iridescence:ae,iridescenceMap:te,iridescenceThicknessMap:le,sheen:yt,sheenColorMap:fe,sheenRoughnessMap:J,specularMap:$,specularColorMap:he,specularIntensityMap:P,transmission:Le,transmissionMap:j,thicknessMap:Z,gradientMap:ue,opaque:d.transparent===!1&&d.blending===xi&&d.alphaToCoverage===!1,alphaMap:oe,alphaTest:ce,alphaHash:Ce,combine:d.combine,mapUv:Ne&&f(d.map.channel),aoMapUv:gt&&f(d.aoMap.channel),lightMapUv:Mt&&f(d.lightMap.channel),bumpMapUv:It&&f(d.bumpMap.channel),normalMapUv:dt&&f(d.normalMap.channel),displacementMapUv:pn&&f(d.displacementMap.channel),emissiveMapUv:ne&&f(d.emissiveMap.channel),metalnessMapUv:re&&f(d.metalnessMap.channel),roughnessMapUv:Ie&&f(d.roughnessMap.channel),anisotropyMapUv:Ve&&f(d.anisotropyMap.channel),clearcoatMapUv:M&&f(d.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(d.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(d.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(d.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&f(d.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(d.sheenRoughnessMap.channel),specularMapUv:$&&f(d.specularMap.channel),specularColorMapUv:he&&f(d.specularColorMap.channel),specularIntensityMapUv:P&&f(d.specularIntensityMap.channel),transmissionMapUv:j&&f(d.transmissionMap.channel),thicknessMapUv:Z&&f(d.thicknessMap.channel),alphaMapUv:oe&&f(d.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(dt||Re),vertexNormals:!!D.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!D.attributes.uv&&(Ne||oe),fog:!!X,useFog:d.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||D.attributes.normal===void 0&&dt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Se,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:B.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ae,decodeVideoTexture:Ne&&d.map.isVideoTexture===!0&&$e.getTransfer(d.map.colorSpace)===At,decodeVideoTextureEmissive:ne&&d.emissiveMap.isVideoTexture===!0&&$e.getTransfer(d.emissiveMap.colorSpace)===At,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Fn,flipSided:d.side===Kt,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Ye&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&d.extensions.multiDraw===!0||ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return qe.vertexUv1s=o.has(1),qe.vertexUv2s=o.has(2),qe.vertexUv3s=o.has(3),o.clear(),qe}function y(d){let v=[];if(d.shaderID?v.push(d.shaderID):(v.push(d.customVertexShaderID),v.push(d.customFragmentShaderID)),d.defines!==void 0)for(let N in d.defines)v.push(N),v.push(d.defines[N]);return d.isRawShaderMaterial===!1&&(p(v,d),m(v,d),v.push(n.outputColorSpace)),v.push(d.customProgramCacheKey),v.join()}function p(d,v){d.push(v.precision),d.push(v.outputColorSpace),d.push(v.envMapMode),d.push(v.envMapPMREM),d.push(v.envMapMaxLod),d.push(v.envMapSize),d.push(v.mapUv),d.push(v.alphaMapUv),d.push(v.lightMapUv),d.push(v.aoMapUv),d.push(v.bumpMapUv),d.push(v.normalMapUv),d.push(v.displacementMapUv),d.push(v.emissiveMapUv),d.push(v.metalnessMapUv),d.push(v.roughnessMapUv),d.push(v.anisotropyMapUv),d.push(v.clearcoatMapUv),d.push(v.clearcoatNormalMapUv),d.push(v.clearcoatRoughnessMapUv),d.push(v.diffuseRoughnessMapUv),d.push(v.iridescenceMapUv),d.push(v.iridescenceThicknessMapUv),d.push(v.sheenColorMapUv),d.push(v.sheenRoughnessMapUv),d.push(v.specularMapUv),d.push(v.specularColorMapUv),d.push(v.specularIntensityMapUv),d.push(v.transmissionMapUv),d.push(v.thicknessMapUv),d.push(v.combine),d.push(v.fogExp2),d.push(v.sizeAttenuation),d.push(v.morphTargetsCount),d.push(v.numSunLights),d.push(v.numDirLights),d.push(v.numPointLights),d.push(v.numSpotLights),d.push(v.numSpotLightMaps),d.push(v.numHemiLights),d.push(v.numRectAreaLights),d.push(v.numSunLightShadows),d.push(v.numDirLightShadows),d.push(v.numPointLightShadows),d.push(v.numSpotLightShadows),d.push(v.numSpotLightShadowsWithMaps),d.push(v.numLightProbes),d.push(v.numLightProbeGrids),d.push(v.shadowMapType),d.push(v.toneMapping),d.push(v.numClippingPlanes),d.push(v.numClipIntersection),d.push(v.depthPacking)}function m(d,v){A.disableAll(),v.instancing&&A.enable(0),v.instancingColor&&A.enable(1),v.instancingMorph&&A.enable(2),v.matcap&&A.enable(3),v.envMap&&A.enable(4),v.normalMapObjectSpace&&A.enable(5),v.normalMapTangentSpace&&A.enable(6),v.clearcoat&&A.enable(7),v.iridescence&&A.enable(8),v.alphaTest&&A.enable(9),v.vertexColors&&A.enable(10),v.vertexAlphas&&A.enable(11),v.vertexUv1s&&A.enable(12),v.vertexUv2s&&A.enable(13),v.vertexUv3s&&A.enable(14),v.vertexTangents&&A.enable(15),v.anisotropy&&A.enable(16),v.alphaHash&&A.enable(17),v.batching&&A.enable(18),v.dispersion&&A.enable(19),v.retroreflection&&A.enable(24),v.diffuseRoughness&&A.enable(25),v.batchingColor&&A.enable(20),v.gradientMap&&A.enable(21),v.packedNormalMap&&A.enable(22),v.vertexNormals&&A.enable(23),d.push(A.mask),A.disableAll(),v.fog&&A.enable(0),v.useFog&&A.enable(1),v.flatShading&&A.enable(2),v.logarithmicDepthBuffer&&A.enable(3),v.reversedDepthBuffer&&A.enable(4),v.skinning&&A.enable(5),v.morphTargets&&A.enable(6),v.morphNormals&&A.enable(7),v.morphColors&&A.enable(8),v.premultipliedAlpha&&A.enable(9),v.shadowMapEnabled&&A.enable(10),v.doubleSided&&A.enable(11),v.flipSided&&A.enable(12),v.useDepthPacking&&A.enable(13),v.dithering&&A.enable(14),v.transmission&&A.enable(15),v.sheen&&A.enable(16),v.opaque&&A.enable(17),v.pointsUvs&&A.enable(18),v.decodeVideoTexture&&A.enable(19),v.decodeVideoTextureEmissive&&A.enable(20),v.alphaToCoverage&&A.enable(21),v.numLightProbeGrids>0&&A.enable(22),v.hasPositionAttribute&&A.enable(23),d.push(A.mask)}function S(d){let v=h[d.type],N;if(v){let R=zn[v];N=gh.clone(R.uniforms)}else N=d.uniforms;return N}function C(d,v){let N=c.get(v);return N!==void 0?++N.usedTimes:(N=new Hg(n,v,d,s),l.push(N),c.set(v,N)),N}function b(d){if(--d.usedTimes===0){let v=l.indexOf(d);l[v]=l[l.length-1],l.pop(),c.delete(d.cacheKey),d.destroy()}}function T(d){a.remove(d)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:S,acquireProgram:C,releaseProgram:b,releaseShaderCache:T,programs:l,dispose:w}}function Xg(){let n=new WeakMap;function e(A){return n.has(A)}function t(A){let a=n.get(A);return a===void 0&&(a={},n.set(A,a)),a}function i(A){n.delete(A)}function s(A,a,o){n.get(A)[a]=o}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function qg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Oh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Bh(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function A(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,g,y,p,m){let S=n[e];return S===void 0?(S={id:h.id,object:h,geometry:f,material:g,materialVariant:A(h),groupOrder:y,renderOrder:h.renderOrder,z:p,group:m},n[e]=S):(S.id=h.id,S.object=h,S.geometry=f,S.material=g,S.materialVariant=A(h),S.groupOrder=y,S.renderOrder=h.renderOrder,S.z=p,S.group=m),e++,S}function o(h,f,g,y,p,m,S){S.reversedDepth===!0&&(p=-p);let C=a(h,f,g,y,p,m);g.transmission>0?i.push(C):g.transparent===!0?s.push(C):t.push(C)}function l(h,f,g,y,p,m){let S=a(h,f,g,y,p,m);g.transmission>0?i.unshift(S):g.transparent===!0?s.unshift(S):t.unshift(S)}function c(h,f){t.length>1&&t.sort(h||qg),i.length>1&&i.sort(f||Oh),s.length>1&&s.sort(f||Oh)}function u(){for(let h=e,f=n.length;h<f;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function Yg(){let n=new WeakMap;function e(i,s){let r=n.get(i),A;return r===void 0?(A=new Bh,n.set(i,[A])):s>=r.length?(A=new Bh,r.push(A)):A=r[s],A}function t(){n=new WeakMap}return{get:e,dispose:t}}function Zg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new et};break;case"SpotLight":t={position:new k,direction:new k,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function Jg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Kg=0;function Qg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $g(n){let e=new Zg,t=Jg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new k);let s=new k,r=new pt,A=new pt;function a(l){let c=0,u=0,h=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let f=0,g=0,y=0,p=0,m=0,S=0,C=0,b=0,T=0,w=0,d=0,v=0,N=0,R=0;l.sort(Qg);for(let B=0,X=l.length;B<X;B++){let D=l[B],V=D.color,Y=D.intensity,W=D.distance,K=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===vi?K=D.shadow.map.texture:K=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)c+=V.r*Y,u+=V.g*Y,h+=V.b*Y;else if(D.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(D.sh.coefficients[H],Y);R++}else if(D.isSunLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ee=D.shadow,ie=t.get(D);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),i.sunShadow[g]=ie,i.sunShadowMap[g]=K;let Se=ee.getViewportCount();for(let Oe=0;Oe<Se;Oe++)i.sunShadowMatrix[y+Oe]=ee.getMatrix(Oe),i.sunShadowCascade[y+Oe]=ee._cascadeData[Oe];y+=Se,g++}i.sun[f]=H,f++}else if(D.isDirectionalLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ee=D.shadow,ie=t.get(D);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,i.directionalShadow[p]=ie,i.directionalShadowMap[p]=K,i.directionalShadowMatrix[p]=D.shadow.matrix,T++}i.directional[p]=H,p++}else if(D.isSpotLight){let H=e.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(V).multiplyScalar(Y),H.distance=W,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,i.spot[S]=H;let ee=D.shadow;if(D.map&&(i.spotLightMap[v]=D.map,v++,ee.updateMatrices(D),D.castShadow&&N++),i.spotLightMatrix[S]=ee.matrix,D.castShadow){let ie=t.get(D);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,i.spotShadow[S]=ie,i.spotShadowMap[S]=K,d++}S++}else if(D.isRectAreaLight){let H=e.get(D);H.color.copy(V).multiplyScalar(Y),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),i.rectArea[C]=H,C++}else if(D.isPointLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){let ee=D.shadow,ie=t.get(D);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,ie.shadowCameraNear=ee.camera.near,ie.shadowCameraFar=ee.camera.far,i.pointShadow[m]=ie,i.pointShadowMap[m]=K,i.pointShadowMatrix[m]=D.shadow.matrix,w++}i.point[m]=H,m++}else if(D.isHemisphereLight){let H=e.get(D);H.skyColor.copy(D.color).multiplyScalar(Y),H.groundColor.copy(D.groundColor).multiplyScalar(Y),i.hemi[b]=H,b++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=h;let U=i.hash;(U.sunLength!==f||U.directionalLength!==p||U.pointLength!==m||U.spotLength!==S||U.rectAreaLength!==C||U.hemiLength!==b||U.numSunShadows!==g||U.numDirectionalShadows!==T||U.numPointShadows!==w||U.numSpotShadows!==d||U.numSpotMaps!==v||U.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=p,i.spot.length=S,i.rectArea.length=C,i.point.length=m,i.hemi.length=b,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+v-N,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=R,U.sunLength=f,U.directionalLength=p,U.pointLength=m,U.spotLength=S,U.rectAreaLength=C,U.hemiLength=b,U.numSunShadows=g,U.numDirectionalShadows=T,U.numPointShadows=w,U.numSpotShadows=d,U.numSpotMaps=v,U.numLightProbes=R,i.version=Kg++)}function o(l,c){let u=0,h=0,f=0,g=0,y=0,p=0,m=c.matrixWorldInverse;for(let S=0,C=l.length;S<C;S++){let b=l[S];if(b.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(m),u++}else if(b.isDirectionalLight){let T=i.directional[h];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),h++}else if(b.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(b.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),A.identity(),r.copy(b.matrixWorld),r.premultiply(m),A.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(A),T.halfHeight.applyMatrix4(A),y++}else if(b.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let T=i.hemi[p];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:a,setupView:o,state:i}}function zh(n){let e=new $g(n),t=[],i=[],s=[];function r(u){c.camera=u,t.length=0,i.length=0,s.length=0}function A(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function o(){e.setup(t),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:A,pushShadow:a}}function jg(n){let e=new WeakMap;function t(s,r=0){let A=e.get(s),a;return A===void 0?(a=new zh(n),e.set(s,[a])):r>=A.length?(a=new zh(n),A.push(a)):a=A[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var e0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t0=`uniform sampler2D shadow_pass;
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
}`,n0=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],i0=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],kh=new pt,dr=new k,ul=new k;function s0(n,e,t){let i=new Ni,s=new Je,r=new Je,A=new mt,a=new xA,o=new vA,l={},c=t.maxTextureSize,u={[_i]:Kt,[Kt]:_i,[Fn]:Fn},h=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:e0,fragmentShader:t0}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new nn;g.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new xn(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ir;let m=this.type;this.render=function(w,d,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Nc&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ir);let N=n.getRenderTarget(),R=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Fi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let X=m!==this.type;X&&d.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(V=>V.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,V=w.length;D<V;D++){let Y=w[D],W=Y.shadow;if(W===void 0){Ue("WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let K=W.getFrameExtents();s.multiply(K),r.copy(W.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/K.x),s.x=r.x*K.x,W.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/K.y),s.y=r.y*K.y,W.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=H,W.map===null||X===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===gs){if(Y.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new hn(s.x,s.y,{format:vi,type:Cn,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),W.map.texture.name=Y.name+".shadowMap",W.map.depthTexture=new Jn(s.x,s.y,Pn),W.map.depthTexture.name=Y.name+".shadowMapDepth",W.map.depthTexture.format=Zn,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ft,W.map.depthTexture.magFilter=Ft}else Y.isPointLight?(W.map=new pr(s.x),W.map.depthTexture=new js(s.x,Tn)):(W.map=new hn(s.x,s.y),W.map.depthTexture=new Jn(s.x,s.y,Tn)),W.map.depthTexture.name=Y.name+".shadowMap",W.map.depthTexture.format=Zn,this.type===ir?(W.map.depthTexture.compareFunction=H?Qo:Ko,W.map.depthTexture.minFilter=Zt,W.map.depthTexture.magFilter=Zt):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ft,W.map.depthTexture.magFilter=Ft);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let ee=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Y.isPointLight!==!0&&W.updateMatrices(Y,v);let ie=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:v.layers;for(let Se=0;Se<ee;Se++){let Oe=W.getCamera(Se);if(Y.isPointLight){let Q=W.camera,ge=W.matrix,ye=Y.distance||Q.far;ye!==Q.far&&(Q.far=ye,Q.updateProjectionMatrix()),dr.setFromMatrixPosition(Y.matrixWorld),Q.position.copy(dr),ul.copy(Q.position),ul.add(n0[Se]),Q.up.copy(i0[Se]),Q.lookAt(ul),Q.updateMatrixWorld(),ge.makeTranslation(-dr.x,-dr.y,-dr.z),kh.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),W._frustum.setFromProjectionMatrix(kh,Q.coordinateSystem,Q.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,Se),n.clear();else{Se===0&&(n.setRenderTarget(W.map),n.clear());let Q=W.getViewport(Se);A.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),B.viewport(A)}i=W.getFrustum(Se),b(d,v,Oe,Y,ie,this.type)}W.isPointLightShadow!==!0&&this.type===gs&&S(W,v),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(N,R,U)};function S(w,d){let v=e.update(y);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new hn(s.x,s.y,{format:vi,type:Cn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(d,null,v,h,y,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(d,null,v,f,y,null)}function C(w,d,v,N){let R=null,U=v.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)R=U;else if(R=v.isPointLight===!0?o:a,n.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let B=R.uuid,X=d.uuid,D=l[B];D===void 0&&(D={},l[B]=D);let V=D[X];V===void 0&&(V=R.clone(),D[X]=V,d.addEventListener("dispose",T)),R=V}if(R.visible=d.visible,R.wireframe=d.wireframe,N===gs?R.side=d.shadowSide!==null?d.shadowSide:d.side:R.side=d.shadowSide!==null?d.shadowSide:u[d.side],R.alphaMap=d.alphaMap,R.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,R.map=d.map,R.clipShadows=d.clipShadows,R.clippingPlanes=d.clippingPlanes,R.clipIntersection=d.clipIntersection,R.displacementMap=d.displacementMap,R.displacementScale=d.displacementScale,R.displacementBias=d.displacementBias,R.wireframeLinewidth=d.wireframeLinewidth,R.linewidth=d.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=n.properties.get(R);B.light=v}return R}function b(w,d,v,N,R,U){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&U===gs)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,w.matrixWorld);let D=e.update(w),V=w.material;if(Array.isArray(V)){let Y=D.groups;for(let W=0,K=Y.length;W<K;W++){let H=Y[W],ee=V[H.materialIndex];if(ee&&ee.visible){let ie=C(w,ee,N,U);w.onBeforeShadow(n,w,d,v,D,ie,H),n.renderBufferDirect(v,null,D,ie,w,H),w.onAfterShadow(n,w,d,v,D,ie,H)}}}else if(V.visible){let Y=C(w,V,N,U);w.onBeforeShadow(n,w,d,v,D,Y,null),n.renderBufferDirect(v,null,D,Y,w,null),w.onAfterShadow(n,w,d,v,D,Y,null)}}let X=w.children;for(let D=0,V=X.length;D<V;D++)b(X[D],d,v,N,R,U)}function T(w){w.target.removeEventListener("dispose",T);for(let v in l){let N=l[v],R=w.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function r0(n,e){function t(){let P=!1,j=new mt,Z=null,ue=new mt(0,0,0,0);return{setMask:function(oe){Z!==oe&&!P&&(n.colorMask(oe,oe,oe,oe),Z=oe)},setLocked:function(oe){P=oe},setClear:function(oe,ce,Ce,Ye,Ae){Ae===!0&&(oe*=Ye,ce*=Ye,Ce*=Ye),j.set(oe,ce,Ce,Ye),ue.equals(j)===!1&&(n.clearColor(oe,ce,Ce,Ye),ue.copy(j))},reset:function(){P=!1,Z=null,ue.set(-1,0,0,0)}}}function i(){let P=!1,j=!1,Z=null,ue=null,oe=null;return{setReversed:function(ce){if(j!==ce){let Ce=e.get("EXT_clip_control");ce?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),j=ce;let Ye=oe;oe=null,this.setClear(Ye)}},getReversed:function(){return j},setTest:function(ce){ce?me(n.DEPTH_TEST):Be(n.DEPTH_TEST)},setMask:function(ce){Z!==ce&&!P&&(n.depthMask(ce),Z=ce)},setFunc:function(ce){if(j&&(ce=fh[ce]),ue!==ce){switch(ce){case tA:n.depthFunc(n.NEVER);break;case nA:n.depthFunc(n.ALWAYS);break;case iA:n.depthFunc(n.LESS);break;case cs:n.depthFunc(n.LEQUAL);break;case sA:n.depthFunc(n.EQUAL);break;case rA:n.depthFunc(n.GEQUAL);break;case AA:n.depthFunc(n.GREATER);break;case aA:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=ce}},setLocked:function(ce){P=ce},setClear:function(ce){oe!==ce&&(oe=ce,j&&(ce=1-ce),n.clearDepth(ce))},reset:function(){P=!1,Z=null,ue=null,oe=null,j=!1}}}function s(){let P=!1,j=null,Z=null,ue=null,oe=null,ce=null,Ce=null,Ye=null,Ae=null;return{setTest:function(De){P||(De?me(n.STENCIL_TEST):Be(n.STENCIL_TEST))},setMask:function(De){j!==De&&!P&&(n.stencilMask(De),j=De)},setFunc:function(De,qe,_e){(Z!==De||ue!==qe||oe!==_e)&&(n.stencilFunc(De,qe,_e),Z=De,ue=qe,oe=_e)},setOp:function(De,qe,_e){(ce!==De||Ce!==qe||Ye!==_e)&&(n.stencilOp(De,qe,_e),ce=De,Ce=qe,Ye=_e)},setLocked:function(De){P=De},setClear:function(De){Ae!==De&&(n.clearStencil(De),Ae=De)},reset:function(){P=!1,j=null,Z=null,ue=null,oe=null,ce=null,Ce=null,Ye=null,Ae=null}}}let r=new t,A=new i,a=new s,o={},l=new WeakMap,c={},u={},h={},f=new WeakMap,g=[],y=null,p=!1,m=null,S=null,C=null,b=null,T=null,w=null,d=null,v=new et(0,0,0),N=0,R=!1,U=null,B=null,X=null,D=null,V=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,K=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),W=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),W=K>=2);let ee=null,ie={},Se=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),Q=new mt().fromArray(Se),ge=new mt().fromArray(Oe);function ye(P,j,Z,ue){let oe=new Uint8Array(4),ce=n.createTexture();n.bindTexture(P,ce),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ce=0;Ce<Z;Ce++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(j+Ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return ce}let be={};be[n.TEXTURE_2D]=ye(n.TEXTURE_2D,n.TEXTURE_2D,1),be[n.TEXTURE_CUBE_MAP]=ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[n.TEXTURE_2D_ARRAY]=ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),be[n.TEXTURE_3D]=ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),A.setClear(1),a.setClear(0),me(n.DEPTH_TEST),A.setFunc(cs),It(!1),dt(To),me(n.CULL_FACE),gt(Fi);function me(P){c[P]!==!0&&(n.enable(P),c[P]=!0)}function Be(P){c[P]!==!1&&(n.disable(P),c[P]=!1)}function ut(P,j){return h[P]!==j?(n.bindFramebuffer(P,j),h[P]=j,P===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=j),P===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=j),!0):!1}function Ne(P,j){let Z=g,ue=!1;if(P){Z=f.get(j),Z===void 0&&(Z=[],f.set(j,Z));let oe=P.textures;if(Z.length!==oe.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,Ce=oe.length;ce<Ce;ce++)Z[ce]=n.COLOR_ATTACHMENT0+ce;Z.length=oe.length,ue=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,ue=!0);ue&&n.drawBuffers(Z)}function nt(P){return y!==P?(n.useProgram(P),y=P,!0):!1}let rt={[Oi]:n.FUNC_ADD,[Fc]:n.FUNC_SUBTRACT,[Oc]:n.FUNC_REVERSE_SUBTRACT};rt[Bc]=n.MIN,rt[zc]=n.MAX;let ke={[kc]:n.ZERO,[Hc]:n.ONE,[Gc]:n.SRC_COLOR,[Do]:n.SRC_ALPHA,[Zc]:n.SRC_ALPHA_SATURATE,[qc]:n.DST_COLOR,[Wc]:n.DST_ALPHA,[Vc]:n.ONE_MINUS_SRC_COLOR,[Io]:n.ONE_MINUS_SRC_ALPHA,[Yc]:n.ONE_MINUS_DST_COLOR,[Xc]:n.ONE_MINUS_DST_ALPHA,[Jc]:n.CONSTANT_COLOR,[Kc]:n.ONE_MINUS_CONSTANT_COLOR,[Qc]:n.CONSTANT_ALPHA,[$c]:n.ONE_MINUS_CONSTANT_ALPHA};function gt(P,j,Z,ue,oe,ce,Ce,Ye,Ae,De){if(P===Fi){p===!0&&(Be(n.BLEND),p=!1);return}if(p===!1&&(me(n.BLEND),p=!0),P!==Uc){if(P!==m||De!==R){if((S!==Oi||T!==Oi)&&(n.blendEquation(n.FUNC_ADD),S=Oi,T=Oi),De)switch(P){case xi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Po:n.blendFunc(n.ONE,n.ONE);break;case Co:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ro:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ze("WebGLState: Invalid blending: ",P);break}else switch(P){case xi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Po:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Co:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ro:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",P);break}C=null,b=null,w=null,d=null,v.set(0,0,0),N=0,m=P,R=De}return}oe=oe||j,ce=ce||Z,Ce=Ce||ue,(j!==S||oe!==T)&&(n.blendEquationSeparate(rt[j],rt[oe]),S=j,T=oe),(Z!==C||ue!==b||ce!==w||Ce!==d)&&(n.blendFuncSeparate(ke[Z],ke[ue],ke[ce],ke[Ce]),C=Z,b=ue,w=ce,d=Ce),(Ye.equals(v)===!1||Ae!==N)&&(n.blendColor(Ye.r,Ye.g,Ye.b,Ae),v.copy(Ye),N=Ae),m=P,R=!1}function Mt(P,j){P.side===Fn?Be(n.CULL_FACE):me(n.CULL_FACE);let Z=P.side===Kt;j&&(Z=!Z),It(Z),P.blending===xi&&P.transparent===!1?gt(Fi):gt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),A.setFunc(P.depthFunc),A.setTest(P.depthTest),A.setMask(P.depthWrite),r.setMask(P.colorWrite);let ue=P.stencilWrite;a.setTest(ue),ue&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ne(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):Be(n.SAMPLE_ALPHA_TO_COVERAGE)}function It(P){U!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),U=P)}function dt(P){P!==Ic?(me(n.CULL_FACE),P!==B&&(P===To?n.cullFace(n.BACK):P===Lc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Be(n.CULL_FACE),B=P}function pn(P){P!==X&&(W&&n.lineWidth(P),X=P)}function ne(P,j,Z){P?(me(n.POLYGON_OFFSET_FILL),(D!==j||V!==Z)&&(D=j,V=Z,A.getReversed()&&(j=-j,Z=-Z),n.polygonOffset(j,Z))):Be(n.POLYGON_OFFSET_FILL)}function re(P){P?me(n.SCISSOR_TEST):Be(n.SCISSOR_TEST)}function Ie(P){P===void 0&&(P=n.TEXTURE0+Y-1),ee!==P&&(n.activeTexture(P),ee=P)}function Re(P,j,Z){Z===void 0&&(ee===null?Z=n.TEXTURE0+Y-1:Z=ee);let ue=ie[Z];ue===void 0&&(ue={type:void 0,texture:void 0},ie[Z]=ue),(ue.type!==P||ue.texture!==j)&&(ee!==Z&&(n.activeTexture(Z),ee=Z),n.bindTexture(P,j||be[P]),ue.type=P,ue.texture=j)}function I(){let P=ie[ee];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function He(){try{n.compressedTexImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function Ge(){try{n.compressedTexImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function Xe(){try{n.texSubImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function ae(){try{n.texSubImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function yt(){try{n.compressedTexSubImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function Le(){try{n.compressedTexSubImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function Ve(){try{n.texStorage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function M(){try{n.texStorage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function _(){try{n.texImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function O(){try{n.texImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function se(P){return u[P]!==void 0?u[P]:n.getParameter(P)}function te(P,j){u[P]!==j&&(n.pixelStorei(P,j),u[P]=j)}function le(P){Q.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),Q.copy(P))}function fe(P){ge.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),ge.copy(P))}function J(P,j){let Z=l.get(j);Z===void 0&&(Z=new WeakMap,l.set(j,Z));let ue=Z.get(P);ue===void 0&&(ue=n.getUniformBlockIndex(j,P.name),n.uniformBlockBinding(j,ue,ue),Z.set(P,ue))}function $(P,j,Z){let oe=l.get(j).get(P);o[oe]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,oe,Z),o[oe]=Z)}function he(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),A.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},u={},ee=null,ie={},h={},o={},f=new WeakMap,g=[],y=null,p=!1,m=null,S=null,C=null,b=null,T=null,w=null,d=null,v=new et(0,0,0),N=0,R=!1,U=null,B=null,X=null,D=null,V=null,Q.set(0,0,n.canvas.width,n.canvas.height),ge.set(0,0,n.canvas.width,n.canvas.height),r.reset(),A.reset(),a.reset()}return{buffers:{color:r,depth:A,stencil:a},enable:me,disable:Be,bindFramebuffer:ut,drawBuffers:Ne,useProgram:nt,setBlending:gt,setMaterial:Mt,setFlipSided:It,setCullFace:dt,setLineWidth:pn,setPolygonOffset:ne,setScissorTest:re,activeTexture:Ie,bindTexture:Re,unbindTexture:I,compressedTexImage2D:He,compressedTexImage3D:Ge,texImage2D:_,texImage3D:O,pixelStorei:te,getParameter:se,updateUBOMapping:J,uniformBlockBinding:$,texStorage2D:Ve,texStorage3D:M,texSubImage2D:Xe,texSubImage3D:ae,compressedTexSubImage2D:yt,compressedTexSubImage3D:Le,scissor:le,viewport:fe,reset:he}}function A0(n,e,t,i,s,r,A){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Je,c=new WeakMap,u=new Set,h,f=new WeakMap,g=new Set,y=new FinalizationRegistry(M=>g.delete(M)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(M,_){return p?new OffscreenCanvas(M,_):Ws("canvas")}function S(M,_,O){let se=1,te=Ve(M);if((te.width>O||te.height>O)&&(se=O/Math.max(te.width,te.height)),se<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let le=Math.floor(se*te.width),fe=Math.floor(se*te.height);h===void 0&&(h=m(le,fe));let J=_?m(le,fe):h;return J.width=le,J.height=fe,J.getContext("2d").drawImage(M,0,0,le,fe),Ue("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+le+"x"+fe+")."),J}else return"data"in M&&Ue("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),M;return M}function C(M){return M.generateMipmaps}function b(M){n.generateMipmap(M)}function T(M){return M.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?n.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(M,_,O,se,te,le=!1){if(M!==null){if(n[M]!==void 0)return n[M];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let fe;se&&(fe=e.get("EXT_texture_norm16"),fe||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=_;if(_===n.RED&&(O===n.FLOAT&&(J=n.R32F),O===n.HALF_FLOAT&&(J=n.R16F),O===n.UNSIGNED_BYTE&&(J=n.R8),O===n.UNSIGNED_SHORT&&fe&&(J=fe.R16_EXT),O===n.SHORT&&fe&&(J=fe.R16_SNORM_EXT)),_===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.R8UI),O===n.UNSIGNED_SHORT&&(J=n.R16UI),O===n.UNSIGNED_INT&&(J=n.R32UI),O===n.BYTE&&(J=n.R8I),O===n.SHORT&&(J=n.R16I),O===n.INT&&(J=n.R32I)),_===n.RG&&(O===n.FLOAT&&(J=n.RG32F),O===n.HALF_FLOAT&&(J=n.RG16F),O===n.UNSIGNED_BYTE&&(J=n.RG8),O===n.UNSIGNED_SHORT&&fe&&(J=fe.RG16_EXT),O===n.SHORT&&fe&&(J=fe.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.RG8UI),O===n.UNSIGNED_SHORT&&(J=n.RG16UI),O===n.UNSIGNED_INT&&(J=n.RG32UI),O===n.BYTE&&(J=n.RG8I),O===n.SHORT&&(J=n.RG16I),O===n.INT&&(J=n.RG32I)),_===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.RGB8UI),O===n.UNSIGNED_SHORT&&(J=n.RGB16UI),O===n.UNSIGNED_INT&&(J=n.RGB32UI),O===n.BYTE&&(J=n.RGB8I),O===n.SHORT&&(J=n.RGB16I),O===n.INT&&(J=n.RGB32I)),_===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),O===n.UNSIGNED_INT&&(J=n.RGBA32UI),O===n.BYTE&&(J=n.RGBA8I),O===n.SHORT&&(J=n.RGBA16I),O===n.INT&&(J=n.RGBA32I)),_===n.RGB&&(O===n.UNSIGNED_SHORT&&fe&&(J=fe.RGB16_EXT),O===n.SHORT&&fe&&(J=fe.RGB16_SNORM_EXT),O===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),_===n.RGBA){let $=le?Gs:$e.getTransfer(te);O===n.FLOAT&&(J=n.RGBA32F),O===n.HALF_FLOAT&&(J=n.RGBA16F),O===n.UNSIGNED_BYTE&&(J=$===At?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT&&fe&&(J=fe.RGBA16_EXT),O===n.SHORT&&fe&&(J=fe.RGBA16_SNORM_EXT),O===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function d(M,_){let O;return M?_===null||_===Tn||_===zi?O=n.DEPTH24_STENCIL8:_===Pn?O=n.DEPTH32F_STENCIL8:_===xs&&(O=n.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Tn||_===zi?O=n.DEPTH_COMPONENT24:_===Pn?O=n.DEPTH_COMPONENT32F:_===xs&&(O=n.DEPTH_COMPONENT16),O}function v(M,_){return C(M)===!0||M.isFramebufferTexture&&M.minFilter!==Ft&&M.minFilter!==Zt?Math.log2(Math.max(_.width,_.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?_.mipmaps.length:1}function N(M){let _=new WeakRef(M);i.get(M).__ref=_,g.add(_),y.register(M,_,_)}function R(M){let _=i.get(M).__ref;_!==void 0&&(g.delete(_),y.unregister(_))}function U(M){X(M.target)}function B(M){D(M.target)}function X(M){M.removeEventListener("dispose",U),R(M),Y(M),M.isVideoTexture&&c.delete(M),M.isHTMLTexture&&u.delete(M)}function D(M){M.removeEventListener("dispose",B),R(M),K(M)}function V(){for(let M of g){let _=M.deref();_!==void 0&&(_.isRenderTarget===!0?D(_):X(_))}g.clear(),u.clear()}function Y(M){let _=i.get(M);if(_.__webglInit===void 0)return;let O=M.source,se=f.get(O);if(se){let te=se[_.__cacheKey];te.usedTimes--,te.usedTimes===0&&W(M),Object.keys(se).length===0&&f.delete(O)}i.remove(M)}function W(M){let _=i.get(M);n.deleteTexture(_.__webglTexture);let O=M.source,se=f.get(O);delete se[_.__cacheKey],A.memory.textures--}function K(M){let _=i.get(M);_.__depthDisposeCallback&&_.__depthDisposeCallback();let O=M.depthTexture;if(O&&O.renderTarget===M&&X(O),M.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(_.__webglFramebuffer[te]))for(let le=0;le<_.__webglFramebuffer[te].length;le++)n.deleteFramebuffer(_.__webglFramebuffer[te][le]);else n.deleteFramebuffer(_.__webglFramebuffer[te]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[te])}else{if(Array.isArray(_.__webglFramebuffer))for(let te=0;te<_.__webglFramebuffer.length;te++)n.deleteFramebuffer(_.__webglFramebuffer[te]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let te=0;te<_.__webglColorRenderbuffer.length;te++)_.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[te]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let se=M.textures;for(let te=0,le=se.length;te<le;te++){let fe=i.get(se[te]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),A.memory.textures--),i.remove(se[te])}i.remove(M)}let H=0;function ee(){H=0}function ie(){return H}function Se(M){H=M}function Oe(){let M=H;return M>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,M}function Q(M){let _=[];return _.push(M.wrapS),_.push(M.wrapT),_.push(M.wrapR||0),_.push(M.magFilter),_.push(M.minFilter),_.push(M.anisotropy),_.push(M.internalFormat),_.push(M.format),_.push(M.type),_.push(M.generateMipmaps),_.push(M.mipmapsAutoUpdate),_.push(M.premultiplyAlpha),_.push(M.flipY),_.push(M.unpackAlignment),_.push(M.colorSpace),_.join()}function ge(M,_){let O=i.get(M);if(M.isVideoTexture&&yt(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&O.__version!==M.version){let se=M.image;if(se===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(O,M,_);return}}else M.isExternalTexture&&(O.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+_)}function ye(M,_){let O=i.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&O.__version!==M.version){Mt(O,M,_);return}else M.isExternalTexture&&(O.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+_)}function be(M,_){let O=i.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&O.__version!==M.version){Mt(O,M,_);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+_)}function me(M,_){let O=i.get(M);if(M.version>0&&O.__version!==M.version){It(O,M,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+_)}let Be={[oA]:n.REPEAT,[Ln]:n.CLAMP_TO_EDGE,[lA]:n.MIRRORED_REPEAT},ut={[Ft]:n.NEAREST,[th]:n.NEAREST_MIPMAP_NEAREST,[sr]:n.NEAREST_MIPMAP_LINEAR,[Zt]:n.LINEAR,[FA]:n.LINEAR_MIPMAP_NEAREST,[Kn]:n.LINEAR_MIPMAP_LINEAR},Ne={[rh]:n.NEVER,[$o]:n.ALWAYS,[Ah]:n.LESS,[Ko]:n.LEQUAL,[ah]:n.EQUAL,[Qo]:n.GEQUAL,[oh]:n.GREATER,[lh]:n.NOTEQUAL};function nt(M,_){if(_.type===Pn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Zt||_.magFilter===FA||_.magFilter===sr||_.magFilter===Kn||_.minFilter===Zt||_.minFilter===FA||_.minFilter===sr||_.minFilter===Kn)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(M,n.TEXTURE_WRAP_S,Be[_.wrapS]),n.texParameteri(M,n.TEXTURE_WRAP_T,Be[_.wrapT]),(M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY)&&n.texParameteri(M,n.TEXTURE_WRAP_R,Be[_.wrapR]),n.texParameteri(M,n.TEXTURE_MAG_FILTER,ut[_.magFilter]),n.texParameteri(M,n.TEXTURE_MIN_FILTER,ut[_.minFilter]),_.compareFunction&&(n.texParameteri(M,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(M,n.TEXTURE_COMPARE_FUNC,Ne[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ft||_.minFilter!==sr&&_.minFilter!==Kn||_.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(M,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function rt(M,_){let O=!1;M.__webglInit===void 0&&(M.__webglInit=!0,_.addEventListener("dispose",U),N(_));let se=_.source,te=f.get(se);te===void 0&&(te={},f.set(se,te));let le=Q(_);if(le!==M.__cacheKey){te[le]===void 0&&(te[le]={texture:n.createTexture(),usedTimes:0},A.memory.textures++,O=!0),te[le].usedTimes++;let fe=te[M.__cacheKey];fe!==void 0&&(te[M.__cacheKey].usedTimes--,fe.usedTimes===0&&W(_)),M.__cacheKey=le,M.__webglTexture=te[le].texture}return O}function ke(M,_,O){return Math.floor(Math.floor(M/O)/_)}function gt(M,_,O,se){let le=M.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,O,se,_.data);else{le.sort((P,j)=>P.start-j.start);let fe=0;for(let P=1;P<le.length;P++){let j=le[fe],Z=le[P],ue=j.start+j.count,oe=ke(Z.start,_.width,4),ce=ke(j.start,_.width,4);Z.start<=ue+1&&oe===ce&&ke(Z.start+Z.count-1,_.width,4)===oe?j.count=Math.max(j.count,Z.start+Z.count-j.start):(++fe,le[fe]=Z)}le.length=fe+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),$=t.getParameter(n.UNPACK_SKIP_PIXELS),he=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let P=0,j=le.length;P<j;P++){let Z=le[P],ue=Math.floor(Z.start/4),oe=Math.ceil(Z.count/4),ce=ue%_.width,Ce=Math.floor(ue/_.width),Ye=oe,Ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(n.TEXTURE_2D,0,ce,Ce,Ye,Ae,O,se,_.data)}M.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,$),t.pixelStorei(n.UNPACK_SKIP_ROWS,he)}}function Mt(M,_,O){let se=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(se=n.TEXTURE_3D);let te=rt(M,_),le=_.source;t.bindTexture(se,M.__webglTexture,n.TEXTURE0+O);let fe=i.get(le);if(le.version!==fe.__version||te===!0){if(t.activeTexture(n.TEXTURE0+O),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let Ae=$e.getPrimaries($e.workingColorSpace),De=_.colorSpace===$n?null:$e.getPrimaries(_.colorSpace),qe=_.colorSpace===$n||Ae===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let $=S(_.image,!1,s.maxTextureSize);$=Le(_,$);let he=r.convert(_.format,_.colorSpace),P=r.convert(_.type),j=w(_.internalFormat,he,P,_.normalized,_.colorSpace,_.isVideoTexture);nt(se,_);let Z,ue=_.mipmaps,oe=_.isVideoTexture!==!0,ce=fe.__version===void 0||te===!0,Ce=le.dataReady,Ye=v(_,$);if(_.isDepthTexture)j=d(_.format===Qn,_.type),ce&&(oe?t.texStorage2D(n.TEXTURE_2D,1,j,$.width,$.height):t.texImage2D(n.TEXTURE_2D,0,j,$.width,$.height,0,he,P,null));else if(_.isDataTexture)if(ue.length>0){oe&&ce&&t.texStorage2D(n.TEXTURE_2D,Ye,j,ue[0].width,ue[0].height);for(let Ae=0,De=ue.length;Ae<De;Ae++)Z=ue[Ae],oe?Ce&&t.texSubImage2D(n.TEXTURE_2D,Ae,0,0,Z.width,Z.height,he,P,Z.data):t.texImage2D(n.TEXTURE_2D,Ae,j,Z.width,Z.height,0,he,P,Z.data);_.generateMipmaps=!1}else oe?(ce&&t.texStorage2D(n.TEXTURE_2D,Ye,j,$.width,$.height),Ce&&gt(_,$,he,P)):t.texImage2D(n.TEXTURE_2D,0,j,$.width,$.height,0,he,P,$.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){oe&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,j,ue[0].width,ue[0].height,$.depth);for(let Ae=0,De=ue.length;Ae<De;Ae++)if(Z=ue[Ae],_.format!==Rn)if(he!==null)if(oe){if(Ce)if(_.layerUpdates.size>0){let qe=rl(Z.width,Z.height,_.format,_.type);for(let _e of _.layerUpdates){let at=Z.data.subarray(_e*qe/Z.data.BYTES_PER_ELEMENT,(_e+1)*qe/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ae,0,0,_e,Z.width,Z.height,1,he,at)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ae,0,0,0,Z.width,Z.height,$.depth,he,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ae,j,Z.width,Z.height,$.depth,0,Z.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ae,0,0,0,Z.width,Z.height,$.depth,he,P,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ae,j,Z.width,Z.height,$.depth,0,he,P,Z.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{oe&&ce&&t.texStorage2D(n.TEXTURE_2D,Ye,j,ue[0].width,ue[0].height);for(let Ae=0,De=ue.length;Ae<De;Ae++)Z=ue[Ae],_.format!==Rn?he!==null?oe?Ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,Ae,0,0,Z.width,Z.height,he,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,Ae,j,Z.width,Z.height,0,Z.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Ce&&t.texSubImage2D(n.TEXTURE_2D,Ae,0,0,Z.width,Z.height,he,P,Z.data):t.texImage2D(n.TEXTURE_2D,Ae,j,Z.width,Z.height,0,he,P,Z.data)}else if(_.isDataArrayTexture)if(oe){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,j,$.width,$.height,$.depth),Ce)if(_.layerUpdates.size>0){let Ae=rl($.width,$.height,_.format,_.type);for(let De of _.layerUpdates){let qe=$.data.subarray(De*Ae/$.data.BYTES_PER_ELEMENT,(De+1)*Ae/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,De,$.width,$.height,1,he,P,qe)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,he,P,$.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,j,$.width,$.height,$.depth,0,he,P,$.data);else if(_.isData3DTexture)oe?(ce&&t.texStorage3D(n.TEXTURE_3D,Ye,j,$.width,$.height,$.depth),Ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,he,P,$.data)):t.texImage3D(n.TEXTURE_3D,0,j,$.width,$.height,$.depth,0,he,P,$.data);else if(_.isFramebufferTexture){if(ce)if(oe)t.texStorage2D(n.TEXTURE_2D,Ye,j,$.width,$.height);else{let Ae=$.width,De=$.height;for(let qe=0;qe<Ye;qe++)t.texImage2D(n.TEXTURE_2D,qe,j,Ae,De,0,he,P,null),Ae>>=1,De>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){let Ae=n.canvas;if(Ae.hasAttribute("layoutsubtree")||Ae.setAttribute("layoutsubtree","true"),$.parentNode!==Ae){Ae.appendChild($),u.add(_),Ae.onpaint=De=>{let qe=De.changedElements;for(let _e of u)qe.includes(_e.image)&&(_e.needsUpdate=!0)},Ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,$);else{let qe=n.RGBA,_e=n.RGBA,at=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,qe,_e,at,$)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ue.length>0){if(oe&&ce){let Ae=Ve(ue[0]);t.texStorage2D(n.TEXTURE_2D,Ye,j,Ae.width,Ae.height)}for(let Ae=0,De=ue.length;Ae<De;Ae++)Z=ue[Ae],oe?Ce&&t.texSubImage2D(n.TEXTURE_2D,Ae,0,0,he,P,Z):t.texImage2D(n.TEXTURE_2D,Ae,j,he,P,Z);_.generateMipmaps=!1}else if(oe){if(ce){let Ae=Ve($);t.texStorage2D(n.TEXTURE_2D,Ye,j,Ae.width,Ae.height)}Ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he,P,$)}else t.texImage2D(n.TEXTURE_2D,0,j,he,P,$);C(_)&&_.mipmapsAutoUpdate===!0&&b(se),fe.__version=le.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function It(M,_,O){if(_.image.length!==6)return;let se=rt(M,_),te=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,M.__webglTexture,n.TEXTURE0+O);let le=i.get(te);if(te.version!==le.__version||se===!0){t.activeTexture(n.TEXTURE0+O);let fe=$e.getPrimaries($e.workingColorSpace),J=_.colorSpace===$n?null:$e.getPrimaries(_.colorSpace),$=_.colorSpace===$n||fe===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let he=_.isCompressedTexture||_.image[0].isCompressedTexture,P=_.image[0]&&_.image[0].isDataTexture,j=[];for(let _e=0;_e<6;_e++)!he&&!P?j[_e]=S(_.image[_e],!0,s.maxCubemapSize):j[_e]=P?_.image[_e].image:_.image[_e],j[_e]=Le(_,j[_e]);let Z=j[0],ue=r.convert(_.format,_.colorSpace),oe=r.convert(_.type),ce=w(_.internalFormat,ue,oe,_.normalized,_.colorSpace),Ce=_.isVideoTexture!==!0,Ye=le.__version===void 0||se===!0,Ae=te.dataReady,De=v(_,Z);nt(n.TEXTURE_CUBE_MAP,_);let qe;if(_.isDepthTexture){if(ce=d(_.format===Qn,_.type),Ye)if(Ce)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ce,Z.width,Z.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,Z.width,Z.height,0,ue,oe,null)}else if(he){Ce&&Ye&&t.texStorage2D(n.TEXTURE_CUBE_MAP,De,ce,Z.width,Z.height);for(let _e=0;_e<6;_e++){qe=j[_e].mipmaps;for(let at=0;at<qe.length;at++){let Lt=qe[at];_.format!==Rn?ue!==null?Ce?Ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at,0,0,Lt.width,Lt.height,ue,Lt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at,ce,Lt.width,Lt.height,0,Lt.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at,0,0,Lt.width,Lt.height,ue,oe,Lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at,ce,Lt.width,Lt.height,0,ue,oe,Lt.data)}}}else{if(qe=_.mipmaps,Ce&&Ye){qe.length>0&&De++;let _e=Ve(j[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,De,ce,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(P){Ce?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,j[_e].width,j[_e].height,ue,oe,j[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,j[_e].width,j[_e].height,0,ue,oe,j[_e].data);for(let at=0;at<qe.length;at++){let ti=qe[at].image[_e].image;Ce?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at+1,0,0,ti.width,ti.height,ue,oe,ti.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at+1,ce,ti.width,ti.height,0,ue,oe,ti.data)}}else{Ce?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ue,oe,j[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,ue,oe,j[_e]);for(let at=0;at<qe.length;at++){let Lt=qe[at];Ce?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at+1,0,0,ue,oe,Lt.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at+1,ce,ue,oe,Lt.image[_e])}}}C(_)&&_.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),le.__version=te.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function dt(M,_,O,se,te,le){let fe=r.convert(O.format,O.colorSpace),J=r.convert(O.type),$=w(O.internalFormat,fe,J,O.normalized,O.colorSpace),he=i.get(_),P=i.get(O);if(P.__renderTarget=_,!he.__hasExternalTextures){let j=Math.max(1,_.width>>le),Z=Math.max(1,_.height>>le);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,le,$,j,Z,_.depth,0,fe,J,null):t.texImage2D(te,le,$,j,Z,0,fe,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,M),ae(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,te,P.__webglTexture,0,Xe(_)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,te,P.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function pn(M,_,O){if(n.bindRenderbuffer(n.RENDERBUFFER,M),_.depthBuffer){let se=_.depthTexture,te=se&&se.isDepthTexture?se.type:null,le=d(_.stencilBuffer,te),fe=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ae(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe(_),le,_.width,_.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe(_),le,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,le,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,M)}else{let se=_.textures;for(let te=0;te<se.length;te++){let le=se[te],fe=r.convert(le.format,le.colorSpace),J=r.convert(le.type),$=w(le.internalFormat,fe,J,le.normalized,le.colorSpace);ae(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe(_),$,_.width,_.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe(_),$,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,$,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ne(M,_,O){let se=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,M),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(_.depthTexture);te.__renderTarget=_;let le=se?_.depthTexture.image[0]:_.depthTexture.image;(!te.__webglTexture||le.width!==_.width||le.height!==_.height)&&(le.width=_.width,le.height=_.height,_.depthTexture.needsUpdate=!0),se?me(_.depthTexture,0):ge(_.depthTexture,0);let fe=te.__webglTexture,J=Xe(_),$=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,he=_.depthTexture.format===Qn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===Zn)ae(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,$,fe,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,he,$,fe,0);else if(_.depthTexture.format===Qn)ae(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,$,fe,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,he,$,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(M){let _=i.get(M),O=M.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==M.depthTexture){let se=M.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),se){let te=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,se.removeEventListener("dispose",te)};se.addEventListener("dispose",te),_.__depthDisposeCallback=te}_.__boundDepthTexture=se}if(M.depthTexture&&!_.__autoAllocateDepthBuffer)if(O)for(let se=0;se<6;se++)ne(_.__webglFramebuffer[se],M,se);else M.texture.mipmaps.length>0?ne(_.__webglFramebuffer[0],M,0):ne(_.__webglFramebuffer,M,0);else if(O){_.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[se]),_.__webglDepthbuffer[se]===void 0)_.__webglDepthbuffer[se]=n.createRenderbuffer(),pn(_.__webglDepthbuffer[se],M,!1);else{let te=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=_.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,le)}}else if(M.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),pn(_.__webglDepthbuffer,M,!1);else{let te=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(M,_,O){let se=i.get(M);_!==void 0&&dt(se.__webglFramebuffer,M,M.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&re(M)}function Re(M){let _=M.texture,O=i.get(M),se=i.get(_);M.addEventListener("dispose",B),N(M);let te=M.textures,le=M.isWebGLCubeRenderTarget===!0,fe=te.length>1;if(fe||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=_.version,A.memory.textures++),le){O.__webglFramebuffer=[];for(let J=0;J<6;J++)if(_.mipmaps.length>0){O.__webglFramebuffer[J]=[];for(let $=0;$<_.mipmaps.length;$++)O.__webglFramebuffer[J][$]=n.createFramebuffer()}else O.__webglFramebuffer[J]=n.createFramebuffer()}else{if(_.mipmaps.length>0){O.__webglFramebuffer=[];for(let J=0;J<_.mipmaps.length;J++)O.__webglFramebuffer[J]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(fe)for(let J=0,$=te.length;J<$;J++){let he=i.get(te[J]);he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture(),A.memory.textures++)}if(M.samples>0&&ae(M)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let J=0;J<te.length;J++){let $=te[J];O.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[J]);let he=r.convert($.format,$.colorSpace),P=r.convert($.type),j=w($.internalFormat,he,P,$.normalized,$.colorSpace,M.isXRRenderTarget===!0),Z=Xe(M);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,j,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,O.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),M.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),pn(O.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),nt(n.TEXTURE_CUBE_MAP,_);for(let J=0;J<6;J++)if(_.mipmaps.length>0)for(let $=0;$<_.mipmaps.length;$++)dt(O.__webglFramebuffer[J][$],M,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,$);else dt(O.__webglFramebuffer[J],M,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);C(_)?b(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let J=0,$=te.length;J<$;J++){let he=te[J],P=i.get(he),j=n.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(j=M.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,P.__webglTexture),nt(j,he),dt(O.__webglFramebuffer,M,he,n.COLOR_ATTACHMENT0+J,j,0),C(he)&&b(j)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(J=M.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,se.__webglTexture),nt(J,_),_.mipmaps.length>0)for(let $=0;$<_.mipmaps.length;$++)dt(O.__webglFramebuffer[$],M,_,n.COLOR_ATTACHMENT0,J,$);else dt(O.__webglFramebuffer,M,_,n.COLOR_ATTACHMENT0,J,0);C(_)?b(J):_.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}M.depthBuffer&&re(M)}function I(M){let _=M.textures;for(let O=0,se=_.length;O<se;O++){let te=_[O];if(C(te)&&te.mipmapsAutoUpdate===!0){let le=T(M),fe=i.get(te).__webglTexture;t.bindTexture(le,fe),b(le),t.unbindTexture()}}}let He=[];function Ge(M){if(M.samples>0){if(ae(M)===!1){let _=M.textures,O=M.width,se=M.height,te=n.COLOR_BUFFER_BIT,le=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(M),J=_.length>1;if(J)for(let he=0;he<_.length;he++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let he=0;he<_.length;he++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[he]);let P=i.get(_[he]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,P,0)}n.blitFramebuffer(0,0,O,se,0,0,O,se,te,n.NEAREST),o===!0&&(He.length=0,He.push(n.COLOR_ATTACHMENT0+he),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&He.push(le),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,He))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let he=0;he<_.length;he++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,fe.__webglColorRenderbuffer[he]);let P=i.get(_[he]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,P,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&o){let _=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Xe(M){return Math.min(s.maxSamples,M.samples)}function ae(M){let _=i.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function yt(M){let _=A.render.frame;c.get(M)!==_&&(c.set(M,_),M.update())}function Le(M,_){let O=M.colorSpace,se=M.format,te=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||O!==Hs&&O!==$n&&($e.getTransfer(O)===At?(se!==Rn||te!==fn)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",O)),_}function Ve(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(l.width=M.naturalWidth||M.width,l.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(l.width=M.displayWidth,l.height=M.displayHeight):(l.width=M.width,l.height=M.height),l}this.allocateTextureUnit=Oe,this.resetTextureUnits=ee,this.getTextureUnits=ie,this.setTextureUnits=Se,this.setTexture2D=ge,this.setTexture2DArray=ye,this.setTexture3D=be,this.setTextureCube=me,this.rebindTextures=Ie,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=ae,this.dispose=V}function a0(n,e){function t(i,s=$n){let r,A=$e.getTransfer(s);if(i===fn)return n.UNSIGNED_BYTE;if(i===BA)return n.UNSIGNED_SHORT_4_4_4_4;if(i===zA)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wo)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xo)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Go)return n.BYTE;if(i===Vo)return n.SHORT;if(i===xs)return n.UNSIGNED_SHORT;if(i===OA)return n.INT;if(i===Tn)return n.UNSIGNED_INT;if(i===Pn)return n.FLOAT;if(i===Cn)return n.HALF_FLOAT;if(i===qo)return n.ALPHA;if(i===Yo)return n.RGB;if(i===Rn)return n.RGBA;if(i===Zn)return n.DEPTH_COMPONENT;if(i===Qn)return n.DEPTH_STENCIL;if(i===Zo)return n.RED;if(i===kA)return n.RED_INTEGER;if(i===vi)return n.RG;if(i===HA)return n.RG_INTEGER;if(i===GA)return n.RGBA_INTEGER;if(i===rr||i===Ar||i===ar||i===or)if(A===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===VA||i===WA||i===XA||i===qA)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===VA)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===WA)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===XA)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qA)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===YA||i===ZA||i===JA||i===KA||i===QA||i===lr||i===$A)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===YA||i===ZA)return A===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===JA)return A===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===KA)return r.COMPRESSED_R11_EAC;if(i===QA)return r.COMPRESSED_SIGNED_R11_EAC;if(i===lr)return r.COMPRESSED_RG11_EAC;if(i===$A)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===jA||i===ea||i===ta||i===na||i===ia||i===sa||i===ra||i===Aa||i===aa||i===oa||i===la||i===ca||i===ha||i===ua)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===jA)return A===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ea)return A===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ta)return A===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===na)return A===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ia)return A===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sa)return A===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ra)return A===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Aa)return A===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===aa)return A===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===oa)return A===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===la)return A===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ca)return A===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ha)return A===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ua)return A===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===da||i===fa||i===pa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===da)return A===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ma||i===ga||i===cr||i===_a)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ma)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ga)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===cr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_a)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var o0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l0=`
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

}`,xl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new er(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Un({vertexShader:o0,fragmentShader:l0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xn(new tr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vl=class extends Nn{constructor(e,t){super();let i=this,s=null,r=1,A=null,a="local-floor",o=1,l=null,c=null,u=null,h=null,f=null,g=null,y=typeof XRWebGLBinding<"u",p=new xl,m={},S=t.getContextAttributes(),C=null,b=null,T=[],w=[],d=new Je,v=null,N=null,R=new cn;R.viewport=new mt;let U=new cn;U.viewport=new mt;let B=[R,U],X=new IA,D=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ge=T[Q];return ge===void 0&&(ge=new ds,T[Q]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(Q){let ge=T[Q];return ge===void 0&&(ge=new ds,T[Q]=ge),ge.getGripSpace()},this.getHand=function(Q){let ge=T[Q];return ge===void 0&&(ge=new ds,T[Q]=ge),ge.getHandSpace()};function Y(Q){let ge=w.indexOf(Q.inputSource);if(ge===-1)return;let ye=T[ge];ye!==void 0&&(ye.update(Q.inputSource,Q.frame,l||A),ye.dispatchEvent({type:Q.type,data:Q.inputSource}))}function W(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",K);for(let Q=0;Q<T.length;Q++){let ge=w[Q];ge!==null&&(w[Q]=null,T[Q].disconnect(ge))}D=null,V=null,p.reset();for(let Q in m)delete m[Q];if(e.setRenderTarget(C),f=null,h=null,u=null,s=null,b=null,Oe.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(d.width,d.height,!1),N!==null){let Q=N.camera;Q.fov=N.fov,Q.zoom=N.zoom,Q.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||A},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",W),s.addEventListener("inputsourceschange",K),S.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(d),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,be=null,me=null;S.depth&&(me=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=S.stencil?Qn:Zn,be=S.stencil?zi:Tn);let Be={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Be),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new hn(h.textureWidth,h.textureHeight,{format:Rn,type:fn,depthTexture:new Jn(h.textureWidth,h.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ye={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new hn(f.framebufferWidth,f.framebufferHeight,{format:Rn,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),l=null,A=await s.requestReferenceSpace(a),Oe.setContext(s),Oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(Q){for(let ge=0;ge<Q.removed.length;ge++){let ye=Q.removed[ge],be=w.indexOf(ye);be>=0&&(w[be]=null,T[be].disconnect(ye))}for(let ge=0;ge<Q.added.length;ge++){let ye=Q.added[ge],be=w.indexOf(ye);if(be===-1){for(let Be=0;Be<T.length;Be++)if(Be>=w.length){w.push(ye),be=Be;break}else if(w[Be]===null){w[Be]=ye,be=Be;break}if(be===-1)break}let me=T[be];me&&me.connect(ye)}}function H(Q,ge){ge===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ge.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ge=Q.near,ye=Q.far;p.texture!==null&&(p.depthNear>0&&(ge=p.depthNear),p.depthFar>0&&(ye=p.depthFar)),X.near=U.near=R.near=ge,X.far=U.far=R.far=ye,(D!==X.near||V!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),D=X.near,V=X.far),X.layers.mask=Q.layers.mask|6,R.layers.mask=X.layers.mask&-5,U.layers.mask=X.layers.mask&-3;let be=Q.parent,me=X.cameras;H(X,be);for(let Be=0;Be<me.length;Be++)H(me[Be],be);X.projectionMatrix.copy(R.projectionMatrix),X.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&Q.isPerspectiveCamera&&(N={camera:Q,fov:Q.fov,zoom:Q.zoom}),ee(Q,X,be)};function ee(Q,ge,ye){ye===null?Q.matrix.copy(ge.matrixWorld):(Q.matrix.copy(ye.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ge.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ge.projectionMatrix),Q.projectionMatrixInverse.copy(ge.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=hA*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(h===null&&f===null))return o},this.setFoveation=function(Q){o=Q,h!==null&&(h.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(X)},this.getCameraTexture=function(Q){return m[Q]};let ie=null;function Se(Q,ge){if(c=ge.getViewerPose(l||A),g=ge,c!==null){let ye=c.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let be=!1;ye.length!==X.cameras.length&&(X.cameras.length=0,be=!0);for(let Ne=0;Ne<ye.length;Ne++){let nt=ye[Ne],rt=null;if(f!==null)rt=f.getViewport(nt);else{let gt=u.getViewSubImage(h,nt);rt=gt.viewport,Ne===0&&(e.setRenderTargetTextures(b,gt.colorTexture,gt.depthStencilTexture),e.setRenderTarget(b))}let ke=B[Ne];ke===void 0&&(ke=new cn,ke.layers.enable(Ne),ke.viewport=new mt,B[Ne]=ke),ke.matrix.fromArray(nt.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(nt.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(rt.x,rt.y,rt.width,rt.height),Ne===0&&(X.matrix.copy(ke.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),be===!0&&X.cameras.push(ke)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let Ne=u.getDepthInformation(ye[0]);Ne&&Ne.isValid&&Ne.texture&&p.init(Ne,s.renderState)}if(me&&me.includes("camera-access")&&y){e.state.unbindTexture(),u=i.getBinding();for(let Ne=0;Ne<ye.length;Ne++){let nt=ye[Ne].camera;if(nt){let rt=m[nt];rt||(rt=new er,m[nt]=rt);let ke=u.getCameraImage(nt);rt.sourceTexture=ke}}}}for(let ye=0;ye<T.length;ye++){let be=w[ye],me=T[ye];be!==null&&me!==void 0&&me.update(be,ge,l||A)}ie&&ie(Q,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),g=null}let Oe=new Hh;Oe.setAnimationLoop(Se),this.setAnimationLoop=function(Q){ie=Q},this.dispose=function(){}}},c0=new pt,Qh=new Fe;Qh.set(-1,0,0,0,1,0,0,0,1);function h0(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,nl(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,S,C,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),c(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(A(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?o(p,m,S,C):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Kt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Kt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let S=e.get(m),C=S.envMap,b=S.envMapRotation;C&&(p.envMap.value=C,p.envMapRotation.value.setFromMatrix4(c0.makeRotationFromEuler(b)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Qh),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function A(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function o(p,m,S,C){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=C*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,S){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Kt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let S=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function u0(n,e,t,i){let s={},r={};function A(S,C){let b=C.program;i.uniformBlockBinding(S,b,s[S.id])}function a(S,C){let b=s[S.id];b===void 0&&(g(S),b=o(S),s[S.id]=b,S.addEventListener("dispose",p));let T=C.program;i.updateUBOMapping(S,T);let w=e.render.frame;r[S.id]!==w&&(l(S),r[S.id]=w)}function o(S){let C=n.createBuffer(),b=S.__size,T=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,b,T),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function l(S){let C=s[S.id],b=S.uniforms,T=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let w=0,d=b.length;w<d;w++){let v=b[w];if(Array.isArray(v))for(let N=0,R=v.length;N<R;N++)c(v[N],w,N,T);else c(v,w,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(S,C,b,T){if(h(S,C,b,T)===!0){let w=S.__offset,d=S.value;if(Array.isArray(d)){let v=0;for(let N=0;N<d.length;N++){let R=d[N],U=y(R,!0);u(R,S.__data,v),v+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(d,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,S.__data)}}function u(S,C,b){typeof S=="number"||typeof S=="boolean"?C[b]=S:S.isMatrix3?(C[b]=S.elements[0],C[b+1]=S.elements[1],C[b+2]=S.elements[2],C[b+3]=0,C[b+4]=S.elements[3],C[b+5]=S.elements[4],C[b+6]=S.elements[5],C[b+7]=0,C[b+8]=S.elements[6],C[b+9]=S.elements[7],C[b+10]=S.elements[8],C[b+11]=0):ArrayBuffer.isView(S)?C.set(S.subarray(0,C.length-b),b):S.toArray(C,b)}function h(S,C,b,T){let w=S.value,d=C+"_"+b;if(Array.isArray(w)){T[d]===void 0&&(T[d]=[]);let v=T[d],N=!1;for(let R=0;R<w.length;R++)f(w[R],v,R)===!0&&(N=!0);return N}return f(w,T,d)}function f(S,C,b){if(C[b]===void 0)return typeof S=="number"||typeof S=="boolean"?C[b]=S:ArrayBuffer.isView(S)?C[b]=S.slice():C[b]=S.clone(),!0;{let T=C[b];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return C[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(T.equals(S)===!1)return T.copy(S),!0}}return!1}function g(S){let C=S.uniforms,b=0,T=16;for(let d=0,v=C.length;d<v;d++){let N=Array.isArray(C[d])?C[d]:[C[d]];for(let R=0,U=N.length;R<U;R++){let B=N[R],X=Array.isArray(B.value)?B.value:[B.value],D=Array.isArray(C[d])||Array.isArray(B.value),V=b;for(let W=0,K=X.length;W<K;W++){let H=X[W],ee=y(H,D),ie=b%T,Se=ie%ee.boundary,Oe=ie+Se;b+=Se,Oe!==0&&T-Oe<ee.storage&&(b+=T-Oe),W===0&&(V=b),b+=ee.storage}let Y=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new Y((b-V)/Float32Array.BYTES_PER_ELEMENT),B.__offset=V}}let w=b%T;return w>0&&(b+=T-w),S.__size=b,S.__cache={},this}function y(S,C){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",S),C===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(S){let C=S.target;C.removeEventListener("dispose",p),n.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function m(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:A,update:a,dispose:m}}var d0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bn=null;function f0(){return Bn===null&&(Bn=new mA(d0,16,16,vi,Cn),Bn.name="DFG_LUT",Bn.minFilter=Zt,Bn.magFilter=Zt,Bn.wrapS=Ln,Bn.wrapT=Ln,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}var ys=class{constructor(e={}){let{canvas:t=hh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:A=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:f=fn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=A;let y=f,p=new Set([GA,HA,kA]),m=new Set([fn,Tn,xs,zi,BA,zA]),S=new Uint32Array(4),C=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},T=null,w=null,d=[],v=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,B=null,X=null,D=null,V=null;this._outputColorSpace=ln;let Y=0,W=0,K=null,H=-1,ee=null,ie=new mt,Se=new mt,Oe=null,Q=new et(0),ge=0,ye=t.width,be=t.height,me=1,Be=null,ut=null,Ne=new mt(0,0,ye,be),nt=new mt(0,0,ye,be),rt=!1,ke=new Ni,gt=new gA,Mt=!1,It=!1,dt=new pt,pn=new k,ne=new mt,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function Re(){return K===null?me:1}let I=i;function He(x,L){return t.getContext(x,L)}let Ge,Xe,ae,yt,Le,Ve,M,_,O,se,te,le,fe,J,$,he,P,j,Z,ue,oe,ce,Ce;try{let x={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",_e,!1),I===null){let L="webgl2";if(I=He(L,x),I===null)throw He(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(x){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),ze("WebGLRenderer: "+x.message),x}function Ye(){Ge=new wm(I),Ge.init(),oe=new a0(I,Ge),Xe=new fm(I,Ge,e,oe),ae=new r0(I,Ge),Xe.reversedDepthBuffer&&h&&ae.buffers.depth.setReversed(!0),X=I.createFramebuffer(),D=I.createFramebuffer(),V=I.createFramebuffer(),yt=new Pm(I),Le=new Xg,Ve=new A0(I,Ge,ae,Le,Xe,oe,yt),M=new bm(R),_=new Cd(I),ce=new um(I,_),O=new Em(I,_,yt,ce),se=new Rm(I,O,_,ce,yt),j=new Cm(I,Xe,Ve),$=new pm(Le),te=new Wg(R,M,Ge,Xe,ce,$),le=new h0(R,Le),fe=new Yg,J=new jg(Ge),P=new hm(R,M,ae,se,g,o),he=new s0(R,se,Xe),Ce=new u0(I,yt,Xe,ae),Z=new dm(I,Ge,yt),ue=new Tm(I,Ge,yt),yt.programs=te.programs,R.capabilities=Xe,R.extensions=Ge,R.properties=Le,R.renderLists=fe,R.shadowMap=he,R.state=ae,R.info=yt}y!==fn&&(N=new Im(y,t.width,t.height,a,s,r));let Ae=new vl(R,I);this.xr=Ae,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let x=Ge.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=Ge.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(x){x!==void 0&&(me=x,this.setSize(ye,be,!1))},this.getSize=function(x){return x.set(ye,be)},this.setSize=function(x,L,G=!0){if(Ae.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=x,be=L,t.width=Math.floor(x*me),t.height=Math.floor(L*me),G===!0&&(t.style.width=x+"px",t.style.height=L+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,x,L)},this.getDrawingBufferSize=function(x){return x.set(ye*me,be*me).floor()},this.setDrawingBufferSize=function(x,L,G){ye=x,be=L,me=G,t.width=Math.floor(x*G),t.height=Math.floor(L*G),this.setViewport(0,0,x,L)},this.setEffects=function(x){if(y===fn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let L=0;L<x.length;L++)if(x[L].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(ie)},this.getViewport=function(x){return x.copy(Ne)},this.setViewport=function(x,L,G,F){x.isVector4?Ne.set(x.x,x.y,x.z,x.w):Ne.set(x,L,G,F),ae.viewport(ie.copy(Ne).multiplyScalar(Re()).round())},this.getScissor=function(x){return x.copy(nt)},this.setScissor=function(x,L,G,F){x.isVector4?nt.set(x.x,x.y,x.z,x.w):nt.set(x,L,G,F),ae.scissor(Se.copy(nt).multiplyScalar(Re()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(x){ae.setScissorTest(rt=x)},this.setOpaqueSort=function(x){Be=x},this.setTransparentSort=function(x){ut=x},this.getClearColor=function(x){return x.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(x=!0,L=!0,G=!0){let F=0;if(x){let z=!1;if(K!==null){let pe=K.texture.format;z=p.has(pe)}if(z){let pe=K.texture.type,Me=m.has(pe),de=P.getClearColor(),ve=P.getClearAlpha(),Te=de.r,We=de.g,Ke=de.b;Me?(S[0]=Te,S[1]=We,S[2]=Ke,S[3]=ve,I.clearBufferuiv(I.COLOR,0,S)):(C[0]=Te,C[1]=We,C[2]=Ke,C[3]=ve,I.clearBufferiv(I.COLOR,0,C))}else F|=I.COLOR_BUFFER_BIT}L&&(F|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(F|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&I.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),B=x},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),P.dispose(),fe.dispose(),J.dispose(),Ve.dispose(),Le.dispose(),M.dispose(),se.dispose(),O.dispose(),ce.dispose(),Ce.dispose(),te.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",Ul),Ae.removeEventListener("sessionend",Fl),wi.stop()};function De(x){x.preventDefault(),el("WebGLRenderer: Context Lost."),U=!0}function qe(){el("WebGLRenderer: Context Restored."),U=!1;let x=yt.autoReset,L=he.enabled,G=he.autoUpdate,F=he.needsUpdate,z=he.type;Ye(),yt.autoReset=x,he.enabled=L,he.autoUpdate=G,he.needsUpdate=F,he.type=z}function _e(x){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function at(x){let L=x.target;L.removeEventListener("dispose",at),Lt(L)}function Lt(x){ti(x),Le.remove(x)}function ti(x){let L=Le.get(x).programs;L!==void 0&&(L.forEach(function(G){te.releaseProgram(G)}),x.isShaderMaterial&&te.releaseShaderCache(x))}this.renderBufferDirect=function(x,L,G,F,z,pe){L===null&&(L=re);let Me=z.isMesh&&z.matrixWorld.determinantAffine()<0,de=Iu(x,L,G,F,z);ae.setMaterial(F,Me);let ve=G.index,Te=1;if(F.wireframe===!0){if(ve=O.getWireframeAttribute(G),ve===void 0)return;Te=2}let We=G.drawRange,Ke=G.attributes.position,we=We.start*Te,Qe=(We.start+We.count)*Te;pe!==null&&(we=Math.max(we,pe.start*Te),Qe=Math.min(Qe,(pe.start+pe.count)*Te)),ve!==null?(we=Math.max(we,0),Qe=Math.min(Qe,ve.count)):Ke!=null&&(we=Math.max(we,0),Qe=Math.min(Qe,Ke.count));let St=Qe-we;if(St<0||St===1/0)return;ce.setup(z,F,de,G,ve);let ht,ot=Z;if(ve!==null&&(ht=_.get(ve),ot=ue,ot.setIndex(ht)),z.isMesh)F.wireframe===!0?(ae.setLineWidth(F.wireframeLinewidth*Re()),ot.setMode(I.LINES)):ot.setMode(I.TRIANGLES);else if(z.isLine){let Ht=F.linewidth;Ht===void 0&&(Ht=1),ae.setLineWidth(Ht*Re()),z.isLineSegments?ot.setMode(I.LINES):z.isLineLoop?ot.setMode(I.LINE_LOOP):ot.setMode(I.LINE_STRIP)}else z.isPoints?ot.setMode(I.POINTS):z.isSprite&&ot.setMode(I.TRIANGLES);if(z.isBatchedMesh)if(Ge.get("WEBGL_multi_draw"))ot.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ht=z._multiDrawStarts,Ee=z._multiDrawCounts,Yt=z._multiDrawCount,st=ve?_.get(ve).bytesPerElement:1,Ei=Le.get(F).currentProgram.getUniforms();for(let Gt=0;Gt<Yt;Gt++)Ei.setValue(I,"_gl_DrawID",Gt),ot.render(Ht[Gt]/st,Ee[Gt])}else if(z.isInstancedMesh)ot.renderInstances(we,St,z.count);else if(G.isInstancedBufferGeometry){let Ht=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ee=Math.min(G.instanceCount,Ht);ot.renderInstances(we,St,Ee)}else ot.render(we,St)};function Nl(x,L,G,F){B!==null&&x.isNodeMaterial&&B.setObject(F,x),Mt===!0&&$.setState(x,G,!1),x.transparent===!0&&x.side===Fn&&x.forceSinglePass===!1?(x.side=Kt,x.needsUpdate=!0,Rs(x,L,F),x.side=_i,x.needsUpdate=!0,Rs(x,L,F),x.side=Fn):Rs(x,L,F)}this.compile=function(x,L,G=null){G===null&&(G=x),B!==null&&B.renderStart(x,L,G),w=J.get(G),w.init(L),v.push(w),G.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(w.pushLight(z),z.castShadow&&w.pushShadow(z))}),x!==G&&x.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(w.pushLight(z),z.castShadow&&w.pushShadow(z))}),w.setupLights(),B!==null&&B.updateLights(w.state.lightsArray),It=this.localClippingEnabled,Mt=$.init(this.clippingPlanes,It),Mt===!0&&$.setGlobalState(this.clippingPlanes,L),B!==null&&he.render(w.state.shadowsArray,G,L);let F=new Set;return x.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let pe=z.material;if(pe)if(Array.isArray(pe))for(let Me=0;Me<pe.length;Me++){let de=pe[Me];Nl(de,G,L,z),F.add(de)}else Nl(pe,G,L,z),F.add(pe)}),w=v.pop(),B!==null&&B.renderEnd(),F},this.compileAsync=function(x,L,G=null){let F=this.compile(x,L,G);return new Promise(z=>{function pe(){if(F.forEach(function(Me){let ve=Le.get(Me).currentProgram;(ve===void 0||ve.isReady())&&F.delete(Me)}),F.size===0){z(x);return}setTimeout(pe,10)}Ge.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Ba=null;function Ru(x){Ba&&Ba(x)}function Ul(){wi.stop()}function Fl(){wi.start()}let wi=new Hh;wi.setAnimationLoop(Ru),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(x){Ba=x,Ae.setAnimationLoop(x),x===null?wi.stop():wi.start()},Ae.addEventListener("sessionstart",Ul),Ae.addEventListener("sessionend",Fl),this.render=function(x,L){if(L!==void 0&&L.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(x,L);let G=Ae.enabled===!0&&Ae.isPresenting===!0,F=N!==null&&(K===null||G)&&N.begin(R,K);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(L),L=Ae.getCamera()),x.isScene===!0&&x.onBeforeRender(R,x,L,K),w=J.get(x,v.length),w.init(L),w.state.textureUnits=Ve.getTextureUnits(),v.push(w),dt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?gt.setFromArrayCamera(L):ke.setFromProjectionMatrix(dt,gn,L.reversedDepth),It=this.localClippingEnabled,Mt=$.init(this.clippingPlanes,It),T=fe.get(x,d.length),T.init(),d.push(T),this.info.render.frame++,Ae.enabled===!0&&Ae.isPresenting===!0){let Me=R.xr.getDepthSensingMesh();Me!==null&&za(Me,L,-1/0,R.sortObjects)}za(x,L,0,R.sortObjects),T.finish(),B!==null&&B.updateLights(w.state.lightsArray),R.sortObjects===!0&&T.sort(Be,ut),Ie=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,Ie&&P.addToRenderList(T,x),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&$.beginShadows();let z=w.state.shadowsArray;if(he.render(z,x,L),Mt===!0&&$.endShadows(),(F&&N.hasRenderPass())===!1){let Me=T.opaque,de=T.transmissive;if(w.setupLights(),L.isArrayCamera){let ve=L.cameras;if(de.length>0)for(let Te=0,We=ve.length;Te<We;Te++){let Ke=ve[Te];Bl(Me,de,x,Ke)}Ie&&P.render(x);for(let Te=0,We=ve.length;Te<We;Te++){let Ke=ve[Te];Ol(T,x,Ke,Ke.viewport)}}else de.length>0&&Bl(Me,de,x,L),Ie&&P.render(x),Ol(T,x,L)}K!==null&&W===0&&(Ve.updateMultisampleRenderTarget(K),Ve.updateRenderTargetMipmap(K)),F&&N.end(R),x.isScene===!0&&x.onAfterRender(R,x,L),ce.resetDefaultState(),H=-1,ee=null,v.pop(),v.length>0?(w=v[v.length-1],Ve.setTextureUnits(w.state.textureUnits),Mt===!0&&$.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,d.pop(),d.length>0?T=d[d.length-1]:T=null,B!==null&&B.renderEnd()};function za(x,L,G,F){if(x.visible===!1)return;if(x.layers.test(L.layers)){if(x.isGroup)G=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(L);else if(x.isLight)w.pushLight(x),x.castShadow&&w.pushShadow(x);else if(x.isSprite){let Me=L.isArrayCamera?gt:ke;if(!x.frustumCulled||x.intersectsFrustum(Me)){F&&ne.setFromMatrixPosition(x.matrixWorld).applyMatrix4(dt);let de=se.update(x),ve=x.material;ve.visible&&T.push(x,de,ve,G,ne.z,null,L)}}else if(x.isMesh||x.isLine||x.isPoints){let Me=L.isArrayCamera?gt:ke;if(!x.frustumCulled||x.intersectsFrustum(Me)){let de=se.update(x),ve=x.material;if(F&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),ne.copy(x.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),ne.copy(de.boundingSphere.center)),ne.applyMatrix4(x.matrixWorld).applyMatrix4(dt)),Array.isArray(ve)){let Te=de.groups;for(let We=0,Ke=Te.length;We<Ke;We++){let we=Te[We],Qe=ve[we.materialIndex];Qe&&Qe.visible&&T.push(x,de,Qe,G,ne.z,we,L)}}else ve.visible&&T.push(x,de,ve,G,ne.z,null,L)}}}let pe=x.children;for(let Me=0,de=pe.length;Me<de;Me++)za(pe[Me],L,G,F)}function Ol(x,L,G,F){let{opaque:z,transmissive:pe,transparent:Me}=x;w.setupLightsView(G),Mt===!0&&$.setGlobalState(R.clippingPlanes,G),F&&ae.viewport(ie.copy(F)),z.length>0&&br(z,L,G),pe.length>0&&br(pe,L,G),Me.length>0&&br(Me,L,G),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Bl(x,L,G,F){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[F.id]===void 0){let we=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[F.id]=new hn(1,1,{generateMipmaps:!0,type:we?Cn:fn,minFilter:Kn,samples:Math.max(4,Xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let pe=w.state.transmissionRenderTarget[F.id],Me=F.viewport||ie;pe.setSize(Me.z*R.transmissionResolutionScale,Me.w*R.transmissionResolutionScale);let de=R.getRenderTarget(),ve=R.getActiveCubeFace(),Te=R.getActiveMipmapLevel();R.setRenderTarget(pe),R.getClearColor(Q),ge=R.getClearAlpha(),ge<1&&R.setClearColor(16777215,.5),R.clear(),Ie&&P.render(G);let We=R.toneMapping;R.toneMapping=On;let Ke=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),w.setupLightsView(F),Mt===!0&&$.setGlobalState(R.clippingPlanes,F),br(x,G,F),Ve.updateMultisampleRenderTarget(pe),Ve.updateRenderTargetMipmap(pe),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let Qe=0,St=L.length;Qe<St;Qe++){let ht=L[Qe],{object:ot,geometry:Ht,material:Ee,group:Yt}=ht;if(Ee.side===Fn&&ot.layers.test(F.layers)){let st=Ee.side;Ee.side=Kt,Ee.needsUpdate=!0,zl(ot,G,F,Ht,Ee,Yt),Ee.side=st,Ee.needsUpdate=!0,we=!0}}we===!0&&(Ve.updateMultisampleRenderTarget(pe),Ve.updateRenderTargetMipmap(pe))}R.setRenderTarget(de,ve,Te),R.setClearColor(Q,ge),Ke!==void 0&&(F.viewport=Ke),R.toneMapping=We}function br(x,L,G){let F=L.isScene===!0?L.overrideMaterial:null;for(let z=0,pe=x.length;z<pe;z++){let Me=x[z],{object:de,geometry:ve,group:Te}=Me,We=Me.material;We.allowOverride===!0&&F!==null&&(We=F),de.layers.test(G.layers)&&zl(de,L,G,ve,We,Te)}}function zl(x,L,G,F,z,pe){B!==null&&z.isNodeMaterial&&B.setObject(x,z),x.onBeforeRender(R,L,G,F,z,pe),x.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),z.onBeforeRender(R,L,G,F,x,pe),z.transparent===!0&&z.side===Fn&&z.forceSinglePass===!1?(z.side=Kt,z.needsUpdate=!0,R.renderBufferDirect(G,L,F,z,x,pe),z.side=_i,z.needsUpdate=!0,R.renderBufferDirect(G,L,F,z,x,pe),z.side=Fn):R.renderBufferDirect(G,L,F,z,x,pe),x.onAfterRender(R,L,G,F,z,pe)}function kl(x){let L=0;for(let G of x)G.texture!==null&&L++;return L}function Rs(x,L,G){L.isScene!==!0&&(L=re);let F=Le.get(x),z=w.state.lights,pe=w.state.shadowsArray,Me=z.state.version,de=te.getParameters(x,z.state,pe,L,G,w.state.lightProbeGridArray),ve=te.getProgramCacheKey(de),Te=F.programs;F.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,F.fog=L.fog;let We=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;F.envMap=M.get(x.envMap||F.environment,We),F.envMapRotation=F.environment!==null&&x.envMap===null?L.environmentRotation:x.envMapRotation,Te===void 0&&(x.addEventListener("dispose",at),Te=new Map,F.programs=Te,F.programVariants=new Map);let Ke=Te.get(ve);if(Ke!==void 0){if(F.currentProgram===Ke&&F.lightsStateVersion===Me)return Gl(x,de),Ke}else de.uniforms=te.getUniforms(x),B!==null&&x.isNodeMaterial&&B.build(x,G,de),x.onBeforeCompile(de,R),Ke=te.acquireProgram(de,ve),Te.set(ve,Ke),F.uniforms=de.uniforms;let we=F.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(we.clippingPlanes=$.uniform),Gl(x,de),F.needsLights=Nu(x),F.lightsStateVersion=Me,F.needsLights&&(we.ambientLightColor.value=z.state.ambient,we.lightProbe.value=z.state.probe,we.sunLights.value=z.state.sun,we.sunLightShadows.value=z.state.sunShadow,we.directionalLights.value=z.state.directional,we.directionalLightShadows.value=z.state.directionalShadow,we.spotLights.value=z.state.spot,we.spotLightShadows.value=z.state.spotShadow,we.rectAreaLights.value=z.state.rectArea,we.ltc_1.value=z.state.rectAreaLTC1,we.ltc_2.value=z.state.rectAreaLTC2,we.pointLights.value=z.state.point,we.pointLightShadows.value=z.state.pointShadow,we.hemisphereLights.value=z.state.hemi,we.sunShadowMatrix.value=z.state.sunShadowMatrix,we.sunShadowCascade.value=z.state.sunShadowCascade,we.directionalShadowMatrix.value=z.state.directionalShadowMatrix,we.spotLightMatrix.value=z.state.spotLightMatrix,we.spotLightMap.value=z.state.spotLightMap,we.pointShadowMatrix.value=z.state.pointShadowMatrix),F.numLightProbeGrids=kl(w.state.lightProbeGridArray),F.currentProgram=Ke,F.uniformsList=null,Ke}function Du(x,L,G,F,z){let pe=Le.get(x),Me=pe.currentProgram.id+","+F+","+z,de=pe.programVariants.get(Me);return de===void 0?(de=Rs(x,L,G),pe.programVariants.set(Me,de)):(pe.currentProgram=de,pe.uniformsList=null,pe.outputColorSpace=F,pe.toneMapping=z),de}function Hl(x){if(x.uniformsList===null){let L=x.currentProgram.getUniforms();x.uniformsList=vs.seqWithValue(L.seq,x.uniforms)}return x.uniformsList}function Gl(x,L){let G=Le.get(x);G.outputColorSpace=L.outputColorSpace,G.batching=L.batching,G.batchingColor=L.batchingColor,G.instancing=L.instancing,G.instancingColor=L.instancingColor,G.instancingMorph=L.instancingMorph,G.skinning=L.skinning,G.morphTargets=L.morphTargets,G.morphNormals=L.morphNormals,G.morphColors=L.morphColors,G.morphTargetsCount=L.morphTargetsCount,G.numClippingPlanes=L.numClippingPlanes,G.numIntersection=L.numClipIntersection,G.vertexAlphas=L.vertexAlphas,G.vertexTangents=L.vertexTangents,G.toneMapping=L.toneMapping}function Iu(x,L,G,F,z){L.isScene!==!0&&(L=re),Ve.resetTextureUnits();let pe=L.fog,Me=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?L.environment:null,de=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:$e.workingColorSpace,ve=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Te=M.get(F.envMap||Me,ve),We=F.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ke=!!G.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),we=!!G.morphAttributes.position,Qe=!!G.morphAttributes.normal,St=!!G.morphAttributes.color,ht=On;F.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ht=R.toneMapping);let ot=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ht=ot!==void 0?ot.length:0,Ee=Le.get(F),Yt=w.state.lights;if(Mt===!0&&(It===!0||x!==ee)){let xt=x===ee&&F.id===H;$.setState(F,x,xt)}let st=!1,Ei=!1;F.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==Yt.state.version||z.isBatchedMesh&&Ee.batching===!1||!z.isBatchedMesh&&Ee.batching===!0||z.isBatchedMesh&&Ee.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Ee.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Ee.instancing===!1||!z.isInstancedMesh&&Ee.instancing===!0||z.isSkinnedMesh&&Ee.skinning===!1||!z.isSkinnedMesh&&Ee.skinning===!0||z.isInstancedMesh&&Ee.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ee.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ee.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ee.instancingMorph===!1&&z.morphTexture!==null||Ee.envMap!==Te||F.fog===!0&&Ee.fog!==pe||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==$.numPlanes||Ee.numIntersection!==$.numIntersection)||Ee.vertexAlphas!==We||Ee.vertexTangents!==Ke||Ee.morphTargets!==we||Ee.morphNormals!==Qe||Ee.morphColors!==St||Ee.morphTargetsCount!==Ht||Ee.numLightProbeGrids!==kl(w.state.lightProbeGridArray)?st=!0:(Ee.outputColorSpace!==de||Ee.toneMapping!==ht)&&(Ei=!0):(st=!0,Ee.__version=F.version);let Gt=Ee.currentProgram;(st===!0||Ei===!0)&&(Gt=Ei===!0?Du(F,L,z,de,ht):Rs(F,L,z),B&&F.isNodeMaterial&&B.onUpdateProgram(F,Gt,Ee));let wr=!1,ni=!1,Ti=!1,tt=Gt.getUniforms(),kt=Ee.uniforms;if(ae.useProgram(Gt.program)&&(wr=!0,ni=!0,Ti=!0),F.id!==H&&(H=F.id,ni=!0),wr||ee!==x){ae.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),tt.setValue(I,"projectionMatrix",x.projectionMatrix),tt.setValue(I,"viewMatrix",x.matrixWorldInverse);let Nt=tt.map.cameraPosition;Nt!==void 0&&Nt.setValue(I,pn.setFromMatrixPosition(x.matrixWorld)),Xe.logarithmicDepthBuffer&&tt.setValue(I,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&tt.setValue(I,"isOrthographic",x.isOrthographicCamera===!0),ee!==x&&(ee=x,ni=!0,Ti=!0)}if(Ee.needsLights&&(Yt.state.sunShadowMap.length>0&&tt.setValue(I,"sunShadowMap",Yt.state.sunShadowMap,Ve),Yt.state.directionalShadowMap.length>0&&tt.setValue(I,"directionalShadowMap",Yt.state.directionalShadowMap,Ve),Yt.state.spotShadowMap.length>0&&tt.setValue(I,"spotShadowMap",Yt.state.spotShadowMap,Ve),Yt.state.pointShadowMap.length>0&&tt.setValue(I,"pointShadowMap",Yt.state.pointShadowMap,Ve)),z.isSkinnedMesh){tt.setOptional(I,z,"bindMatrix"),tt.setOptional(I,z,"bindMatrixInverse");let xt=z.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),tt.setValue(I,"boneTexture",xt.boneTexture,Ve))}z.isBatchedMesh&&(tt.setOptional(I,z,"batchingTexture"),tt.setValue(I,"batchingTexture",z._matricesTexture,Ve),tt.setOptional(I,z,"batchingIdTexture"),tt.setValue(I,"batchingIdTexture",z._indirectTexture,Ve),tt.setOptional(I,z,"batchingColorTexture"),z._colorsTexture!==null&&tt.setValue(I,"batchingColorTexture",z._colorsTexture,Ve));let yn=G.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&j.update(z,G,Gt),(ni||Ee.receiveShadow!==z.receiveShadow)&&(Ee.receiveShadow=z.receiveShadow,tt.setValue(I,"receiveShadow",z.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&L.environment!==null&&(kt.envMapIntensity.value=L.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=f0()),ni){if(tt.setValue(I,"toneMappingExposure",R.toneMappingExposure),Ee.needsLights&&Lu(kt,Ti),pe&&F.fog===!0&&le.refreshFogUniforms(kt,pe),le.refreshMaterialUniforms(kt,F,me,be,w.state.transmissionRenderTarget[x.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let xt=b,Nt=0;for(let Hn of w.state.lightProbeGridArray)Hn.texture!==null&&(xt.textures[Nt]=Hn.texture,xt.min[Nt]=Hn.boundingBox.min,xt.max[Nt]=Hn.boundingBox.max,xt.resolution[Nt]=Hn.resolution,Nt++);for(let Hn in xt)xt[Hn].length=Nt;kt.probesSH.value=xt.textures,kt.probesMin.value=xt.min,kt.probesMax.value=xt.max,kt.probesResolution.value=xt.resolution}vs.upload(I,Hl(Ee),kt,Ve)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(vs.upload(I,Hl(Ee),kt,Ve),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&tt.setValue(I,"center",z.center),tt.setValue(I,"modelViewMatrix",z.modelViewMatrix),tt.setValue(I,"normalMatrix",z.normalMatrix),tt.setValue(I,"modelMatrix",z.matrixWorld),F.uniformsGroups!==void 0){let xt=F.uniformsGroups;for(let Nt=0,Hn=xt.length;Nt<Hn;Nt++){let Wl=xt[Nt];Ce.update(Wl,Gt),Ce.bind(Wl,Gt)}}return Gt}function Lu(x,L){x.ambientLightColor.needsUpdate=L,x.lightProbe.needsUpdate=L,x.sunLights.needsUpdate=L,x.sunLightShadows.needsUpdate=L,x.directionalLights.needsUpdate=L,x.directionalLightShadows.needsUpdate=L,x.pointLights.needsUpdate=L,x.pointLightShadows.needsUpdate=L,x.spotLights.needsUpdate=L,x.spotLightShadows.needsUpdate=L,x.rectAreaLights.needsUpdate=L,x.hemisphereLights.needsUpdate=L}function Nu(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(x,L,G){let F=Le.get(x);F.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Le.get(x.texture).__webglTexture=L,Le.get(x.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:G,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,L){let G=Le.get(x);G.__webglFramebuffer=L,G.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(x,L=0,G=0){K=x,Y=L,W=G;let F=null,z=!1,pe=!1;if(x){let de=Le.get(x);if(de.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(I.FRAMEBUFFER,de.__webglFramebuffer),ie.copy(x.viewport),Se.copy(x.scissor),Oe=x.scissorTest,ae.viewport(ie),ae.scissor(Se),ae.setScissorTest(Oe),H=-1;return}else if(de.__webglFramebuffer===void 0)Ve.setupRenderTarget(x);else if(de.__hasExternalTextures)Ve.rebindTextures(x,Le.get(x.texture).__webglTexture,Le.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let We=x.depthTexture;if(de.__boundDepthTexture!==We){if(We!==null&&Le.has(We)&&(x.width!==We.image.width||x.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(x)}}let ve=x.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(pe=!0);let Te=Le.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Te[L])?F=Te[L][G]:F=Te[L],z=!0):x.samples>0&&Ve.useMultisampledRTT(x)===!1?F=Le.get(x).__webglMultisampledFramebuffer:Array.isArray(Te)?F=Te[G]:F=Te,ie.copy(x.viewport),Se.copy(x.scissor),Oe=x.scissorTest}else ie.copy(Ne).multiplyScalar(me).floor(),Se.copy(nt).multiplyScalar(me).floor(),Oe=rt;if(G!==0&&(F=X),ae.bindFramebuffer(I.FRAMEBUFFER,F)&&ae.drawBuffers(x,F),ae.viewport(ie),ae.scissor(Se),ae.setScissorTest(Oe),z){let de=Le.get(x.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+L,de.__webglTexture,G)}else if(pe){let de=L;for(let ve=0;ve<x.textures.length;ve++){let Te=Le.get(x.textures[ve]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+ve,Te.__webglTexture,G,de)}}else if(x!==null&&G!==0){let de=Le.get(x.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,de.__webglTexture,G)}H=-1};function Vl(x){let L=Le.get(x);return(L.__readFormat!==x.format||L.__readType!==x.type)&&(L.__readFormat=x.format,L.__readType=x.type,L.__formatReadable=Xe.textureFormatReadable(x.format),L.__typeReadable=Xe.textureTypeReadable(x.type)),L}this.readRenderTargetPixels=function(x,L,G,F,z,pe,Me,de=0){if(!(x&&x.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Le.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Me!==void 0&&(ve=ve[Me],Array.isArray(ve)&&(ve=ve[0])),ve){ae.bindFramebuffer(I.FRAMEBUFFER,ve);try{let Te=x.textures[de],We=Te.format,Ke=Te.type;x.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+de);let we=Vl(Te);if(we.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=x.width-F&&G>=0&&G<=x.height-z&&I.readPixels(L,G,F,z,oe.convert(We),oe.convert(Ke),pe)}finally{let Te=K!==null?Le.get(K).__webglFramebuffer:null;ae.bindFramebuffer(I.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(x,L,G,F,z,pe,Me,de=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Le.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Me!==void 0&&(ve=ve[Me],Array.isArray(ve)&&(ve=ve[0])),ve)if(L>=0&&L<=x.width-F&&G>=0&&G<=x.height-z){ae.bindFramebuffer(I.FRAMEBUFFER,ve);let Te=x.textures[de],We=Te.format,Ke=Te.type;x.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+de);let we=Vl(Te);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Qe),I.bufferData(I.PIXEL_PACK_BUFFER,pe.byteLength,I.STREAM_READ),I.readPixels(L,G,F,z,oe.convert(We),oe.convert(Ke),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let St=K!==null?Le.get(K).__webglFramebuffer:null;ae.bindFramebuffer(I.FRAMEBUFFER,St);let ht=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await dh(I,ht,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Qe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,pe),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(Qe),I.deleteSync(ht),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,L=null,G=0){let F=Math.pow(2,-G),z=Math.floor(x.image.width*F),pe=Math.floor(x.image.height*F),Me=L!==null?L.x:0,de=L!==null?L.y:0;Ve.setTexture2D(x,0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,Me,de,z,pe),ae.unbindTexture()},this.copyTextureToTexture=function(x,L,G=null,F=null,z=0,pe=0){let Me,de,ve,Te,We,Ke,we,Qe,St,ht=x.isCompressedTexture?x.mipmaps[pe]:x.image;if(G!==null)Me=G.max.x-G.min.x,de=G.max.y-G.min.y,ve=G.isBox3?G.max.z-G.min.z:1,Te=G.min.x,We=G.min.y,Ke=G.isBox3?G.min.z:0;else{let tt=Math.pow(2,-z);Me=Math.floor(ht.width*tt),de=Math.floor(ht.height*tt),x.isDataArrayTexture?ve=ht.depth:x.isData3DTexture?ve=Math.floor(ht.depth*tt):ve=1,Te=0,We=0,Ke=0}F!==null?(we=F.x,Qe=F.y,St=F.z):(we=0,Qe=0,St=0);let ot=oe.convert(L.format),Ht=oe.convert(L.type),Ee;L.isData3DTexture?(Ve.setTexture3D(L,0),Ee=I.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ve.setTexture2DArray(L,0),Ee=I.TEXTURE_2D_ARRAY):(Ve.setTexture2D(L,0),Ee=I.TEXTURE_2D),ae.activeTexture(I.TEXTURE0),ae.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,L.flipY),ae.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ae.pixelStorei(I.UNPACK_ALIGNMENT,L.unpackAlignment);let Yt=ae.getParameter(I.UNPACK_ROW_LENGTH),st=ae.getParameter(I.UNPACK_IMAGE_HEIGHT),Ei=ae.getParameter(I.UNPACK_SKIP_PIXELS),Gt=ae.getParameter(I.UNPACK_SKIP_ROWS),wr=ae.getParameter(I.UNPACK_SKIP_IMAGES);ae.pixelStorei(I.UNPACK_ROW_LENGTH,ht.width),ae.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ht.height),ae.pixelStorei(I.UNPACK_SKIP_PIXELS,Te),ae.pixelStorei(I.UNPACK_SKIP_ROWS,We),ae.pixelStorei(I.UNPACK_SKIP_IMAGES,Ke);let ni=x.isDataArrayTexture||x.isData3DTexture,Ti=L.isDataArrayTexture||L.isData3DTexture;if(x.isDepthTexture){let tt=Le.get(x),kt=Le.get(L),yn=Le.get(tt.__renderTarget),xt=Le.get(kt.__renderTarget);ae.bindFramebuffer(I.READ_FRAMEBUFFER,yn.__webglFramebuffer),ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Nt=0;Nt<ve;Nt++)ni&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Le.get(x).__webglTexture,z,Ke+Nt),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Le.get(L).__webglTexture,pe,St+Nt)),I.blitFramebuffer(Te,We,Te+Me,We+de,we,Qe,we+Me,Qe+de,I.DEPTH_BUFFER_BIT,I.NEAREST);ae.bindFramebuffer(I.READ_FRAMEBUFFER,null),ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(z!==0||x.isRenderTargetTexture||Le.has(x)){let tt=Le.get(x),kt=Le.get(L);ae.bindFramebuffer(I.READ_FRAMEBUFFER,D),ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,V);for(let yn=0;yn<ve;yn++)ni?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,tt.__webglTexture,z,Ke+yn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,tt.__webglTexture,z),Ti?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,kt.__webglTexture,pe,St+yn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,kt.__webglTexture,pe),z!==0?I.blitFramebuffer(Te,We,Te+Me,We+de,we,Qe,we+Me,Qe+de,I.COLOR_BUFFER_BIT,I.NEAREST):Ti?I.copyTexSubImage3D(Ee,pe,we,Qe,St+yn,Te,We,Me,de):I.copyTexSubImage2D(Ee,pe,we,Qe,Te,We,Me,de);ae.bindFramebuffer(I.READ_FRAMEBUFFER,null),ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ti?x.isDataTexture||x.isData3DTexture?I.texSubImage3D(Ee,pe,we,Qe,St,Me,de,ve,ot,Ht,ht.data):L.isCompressedArrayTexture?I.compressedTexSubImage3D(Ee,pe,we,Qe,St,Me,de,ve,ot,ht.data):I.texSubImage3D(Ee,pe,we,Qe,St,Me,de,ve,ot,Ht,ht):x.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,pe,we,Qe,Me,de,ot,Ht,ht.data):x.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,pe,we,Qe,ht.width,ht.height,ot,ht.data):I.texSubImage2D(I.TEXTURE_2D,pe,we,Qe,Me,de,ot,Ht,ht);ae.pixelStorei(I.UNPACK_ROW_LENGTH,Yt),ae.pixelStorei(I.UNPACK_IMAGE_HEIGHT,st),ae.pixelStorei(I.UNPACK_SKIP_PIXELS,Ei),ae.pixelStorei(I.UNPACK_SKIP_ROWS,Gt),ae.pixelStorei(I.UNPACK_SKIP_IMAGES,wr),pe===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&I.generateMipmap(Ee),ae.unbindTexture()},this.initRenderTarget=function(x){Le.get(x).__webglFramebuffer===void 0&&Ve.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Ve.setTextureCube(x,0):x.isData3DTexture?Ve.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Ve.setTexture2DArray(x,0):Ve.setTexture2D(x,0),ae.unbindTexture()},this.resetState=function(){Y=0,W=0,K=null,ae.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};var Hi={w:720,h:360,bits:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMT5//8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQD7///kBAAAA4OP/////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw8f////8fAE74sP////8fAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7//////3/A9/////////9/PoAfAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8MDP//f//x/A////////////z/9/AAAAAAAAAAAAAAAAAAAAAIAPAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/IP7//j/f+D///////////////8HAAAAAAAAAAAAAAAAAABgfeCHzwEAAAAAAAD8DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/7/5/P//D/z//////////////30AAAAAAAAAAEAjBwAAAADAA08bAAAAAAAAAAD/AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///zz//fAcD//////////////wwAAAAAAADgL8/8HwAAAAAAAAAAAAAAAAAAAADz/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AMAgP+///8BAOD//////////////wMAAAAAAABAfz/AAAAAAAAAAAAAAAAAAAAAAADgPzgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP444P/9//8H8P//////////////PwAAAAAAAAAg//8HAAAAAAAAAAAAAAAAAAAAAAAAAP4DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAODxAVf+//+B////////////////HwIAAAAAAAAAhD8cAAAAAAAAAAAAAAAAAAAAAAAAgD8QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMgPADgAHwDv/w8A+P///////////////xEAAAAAAAAAAB/4AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/gEAYAAAAAj8bwAAwP///////////////wUAAAAAAAAA4AcAAAAAAAAAAAAAAAAAAAAAAAQAAPgHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/xhgAADAP/j//w8A4P//////////////FwAAAAAAAAAAAAMAAAAAAAAAAAAAAPADAAAAAAAAAPw/AAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAD4Ay/wALYfwD8AwAAAwH/5////////////fwQAAAAAAAAAAAAAAAAAAAAAAAAAzP8AAAAAAACAg////wUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzP/BH/gPAD8APwAAAAAA/P///////////wEAAAAAAAAAAAAAAAAAAAAAAADg/wEAAAAAAAD+/////w0AAAAAgPj9AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P//zwEPn////wEAAAAA8P//////////fw0AAAAAAAAAAAAAAAAAAAAAAAD8AwAAAAAAAP7//////wcAAAAAAPzf8wUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAHAAAAHP///QAAAAAAwP//////////vwEAAAAAAAAAAAAAAAAAAAAAAAD/AAAAAAAA0P///////wAAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID/GAAAAAAAAAAAAAAAAAAAgP///////////wAAAAAAAAAAAAAAAAAAAAAAAMAfAAAAAAAA4P//////DwMAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wAAMMA//Ac+QAAAAAAAAP/////////ffwAAAAAAAAAAAAAAAAAAAAAAAPAHAAAAAAAAuv//////2QQAAAAAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAID/fw4AdYAP/sHPv38AAAAAAP7////////nAQAAAAAAAAAAAAAAAAAAAAAAAPgAAABwAAD+7/////8P//8fgP8BAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD/9+cxH5g/zuDnfwAAAAAAAPv////////3DwAAAAAAAAAAAAAAAAAAAAAAAH4AAAD8QUD+//////////v///8DAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD/8f9/P8B/DPDHP+8DAAAAAP7/////////DAAAAAAAAAAAAAAAAAAAAAAAAH4AAAD+QfDw//////////////8GAMD//AMAAAAAAAAAAAAAAAAAAAAAAAAAAIB//P//fgA+DvDv//8TAAAAAN7/////////DwAAAAAAAAAAAAAAAAAAAAAAgH8AAAD+ef+n//////////////8HAoD/8wMAAAAAAAAAHwAAAADAAAAAAAAAAAAOwP//fwCAP4Cf////AwAAAND///////+fHwAAAAAAAAAAAAAAAAAAAAAAAPoAAMD/+fDf//////////////8H//f//38AAAAAAADAAAAAAAD9fwAAAAAAAAAA8P///wCAf8D/////OwAAADj+//////8eHwAAAAAAAAAAAABA1gYAAAAAAOAHAID/8f+/////////////////////////fwAAAAAAAAAAAOD///8AAAAAAAIAAL7//x+A/wH4//v/nwAAANj///////9zAAAAAAAAAAAAAACw+z8AAAAAAABgAMD/8f/f/////////////////////////wAAAAAAAAAAAPz/////HwAA90ccwP///zcYfgDggMH//wIAAPz6////////AQAAAAAAAAAAAGD//7cDAAAAAACAH8D/+f///////////////////////////wAA5/8BAAAAAP7//////wd/////A/D/+w/46CPgHyT+/wcAAAD8//////8/AAAAAAAAAAAAAPz///9fAAAADgAA/gP/8f//////////////////////////////wf9/AwAA8P///////////////+c/HBD44ffAH4D4fwAAAAD8//////8PAAAAAAAAAAAA4Pn/////BwAAAgxw/j/84/v///////////////////////////v/////HwAA8P///////////////wOAOQB4+H/0B4Dj/wsAAID+/////w8AAAAAAAAAAAAAKP//////PwAP4Nf/////4/f//////////////////////////////////wEAgP///////////////wcf/8fN/v/4D+CD/38AACD9////PwAAAAAAAAAAAAAAwP///////wEH/P//////4////////////////////////////////////wMAAP///////////////////v/////9H0AA//8DAPD/////HwAAAAAAAAAAAAAAgP///////wMH////////8P////////////////////////////////////MBAPj//////////////////v////9/DwDA//8fAMD/////DwAAAAAAAAAAAAAA+P/////z/wP+//////9z/P///////////////////////////////////f8P8MD///////////////////////9PAAD4//kHAOD////vAQAADIADAAAAAAAA9P////8P/HD/////////////////////////////////////////////+f8H/v///////////////////////893AADg/+AHAMD9//8fAAAAnv8HAAAAAAAA/v8f/v8/AP7/////////////////////////////////////////////AX8A+P/////////////////////////xAOD//8MBAID///8AAAAA+P8fAAAAAAAA/P8H+P8fAP//////////////////////////////////////////////ADgA+M/////////////////////////5B/D7/xcAAADx/38AAAAA+f8PAAAAAACA//8D/v8/Pv///////////////////////////////////////////789AAAAAMD////////////////////////4H0DA/x8AAAD+/18AAAAA8P8BAAAAAADg//8D////8P////////////////////////////////////////////8fAAAAAMD/////////////////////fw/8eACA/38AAAD+/38AAAAAgB8AAAAAAAD6///B//////////////////////////////////////////////////8fAAB4APj//////////////////////wcgABgAfjwAAAD8/z8AAAAAAAAAAAAAAAD//z/w//////////////////////////////////////////////////8/AAAAwP//////////////////////fwAADgAA5CMAAAD4/w8AAAAAAAAAAAAAAID//w/8//////////////////////////////////////////////////97AAAA4P//////////////////////PwAAAvE7gA8AAADg/wcAAAAAAAAAAAQAAPj//wf4/////////////////////////////////////////////z////8AAAAA8P//////////////////////HwAAAPH/AAAAAADg/wcAAAAAAAAAAAAAAPz//wf4////////////////////////////////////////////Bz7//w8AAAAA4P////P/////////////////DwAAAOD/AQAAAACA/wcAAAAAAAAAAAAAAPz//wP4////////////////////////////////////////////AQf//wEAAAAAQP7//374////////////////BwAAAOD/HwAAAAAA8QcAAAAAAAAAAAAAAPz//wf4////////////////////////////////////////////AMH/fwAAAAAAnP//f/6D////////////////BwAAAOD/n0AAAAAAYAMAAAAAAAAAAAAgAPz//5/wB/z///////////////////////////////////////8/APAnEAAAAAAAAPD/Pw8AwP7/////////////AwAAAOD/H+AAAAAAAAAAAAAAAAAAAAAAAPT//z8AAP7///////////////////////////////////////8fAHwAAAAAAAAAAPD/DwMAAPz/////////////AwAAAPD/H+ABAAAAAAAAAAAAAAAAAAAAAPTf/x+A//////////////////////////////////////8fEAA/AD8AAAAAAAAAABDaHwAAAHD/////////////FwAAAPj/b/gDAAAAAAAAAAAAAAAAAAAAAPjH/wOA//////////////////////////////////////8PAAAAgJ8AAAAAAAAAAADgzwAAAAD7////////////PwAAAOD///8DAAAAAAAAAAAAAAAAAOQBAOCB/wEQ/v////////////////////////////////////8BAAAA4A8AAAAAAAAAAADgcQAAAADp////////////fwAAAMD///8PAAAAAAAAAAAAAAAAAOAAAACA/yEA/v////////////////////////////////////8AAAAA/D8AAAAAAAAAAAB4OAAAAADr////////////fwAAAID///8PAAAAAAAAAAAAAAAAAPgPAAAY/xE4/v///////////////////////////////////z8AAAAA/D8AAAAAAAAAAAAcAAAAAACM/////////////38AAID///8fAAAAAAAAAAAAAAAAAPAHAAAe/gP8/////////////////////////////////////x8AAAAA/z8AAAAAAAAAAIAHAAAAAACk//////////////8AAIb///8fAAAAAAAAAAAAAAAAAOAHAAA//AD8/////////////////////////////////////w8AAAAA/38AAAAAAAAAAPAAAAAAAABg/v////////////8HAMD///9/AAAAAAAAAAAAAAAAAMgPAAAPDQD8/////////////////////////////////////wMAAACA/w8AAAAAAAAAAEwAAAAAAADg////////////////AfD///9/AQAAAAAAAAAAAAAAAMIfAAD2IQD8/////////////////////////////////////wAAAACA/w8AAAAAAAAAgAMAAAAAAABA8P//////////////D/7/////DwAAAAAAAAAAAAAAgB8eAADOABj/////////////////////////////////////PwgAAACA/w+AAAAAAAAAAAAAAAAAAAAA8P//////////////B/7/////BwAAAAAAAAAAAAAA8B9+AAA8A////////////////////////////////////////6MgAAAA/wAAAAAAAAAABAAAAAAAAABA+P//////////////D/z/////fAAAAAAAAAAAAAAA8A/8AAD+7////////////////////////////////////////+chAAAA/wAAAAAAAACAAAAAAAAAAACAoP//////////////D/z//////wAAAAAAAAAAAAAA4I//Afj///////////////////////////////////////////83AAAA/wAAAAAAAAAAAAAAAAAAAAAAof//////////////T/z//////wAAAAAAAAAAAAAA4A//B/7///////////////////////////////////////////93AAAAHwAAAAAAAAgAAAAAAAAAAAAAAv7/////////////D/j//////wEAAAAAAAAAAAAA+If/B/7///////////////////////////////////////////8/AAAAHgAAAAAAYAAAAAAAAAAAAAAAAP//////////////f/z/////fwAAAAAAAAAAAAAAcMD/A/////////////////////////////////////////////9zAAAADgAAAAAAAAAAAAAAAAAAAAAAAP7///////////////7/////xwAAAAAAAAAAAAAAAAD8x/////////////////////////////////////////////9xAAAABgAAAAAAAAAAAAAAAAAAAAAAgPn/////////////////////wwAAAAAAAAAAAAAAAIA/+P////////////////////////////////////////////9xAAAAAQAAAAAAAAAAAAAAAAAAAAAAAP///////////////////w/yYAAAAAAAAAAAAAAAACAB+P/////////////////////////////////////////////xAADAAAAAAAAAAAAAAAAAAAAAAAAAADz//////////////////wMDsAAAAAAAAAAAAAAAAAAA/v/////////////////////////////////////////////xAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD8/////////////////wAM8B0AAAAAAAAAAAAAAADg//////////////////////////////////////////////8xAQAAAAAAAAAAAAAAAAAAAAAAAAAAAMD5////////////////P38A+A8AAAAAAAAAAAAAAADi//////////////////////////////////////////////8wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID4////////////////338A/B8AAAAAAAAAAAAAAID///////////////////////////////////////////////8QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID7////////////////7z8A/mcAAAAAAAAAAAAAAAD+/////////////////////////////////////////////38QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD7/////////////////z8AADIAAAAAAAAAAAAAAADw////////////3////////////////////////////////z8wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////79AACAAAAAAAAAAAAAAAADw////////////4///D/z//////////////////////////x9wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+//////////////+//3/mAAAAAAAAAAAAAAAAAADA/////////59/4P//A/z//////////////////////////w8QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////////+jAAAAAAAAAAAAAAAAAADA////+////w888P//APz//////////////////////////wcAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////3/w8/AAAAAAAAAAAAAAAAAADA////+P///wf8/f9/gP///////////////////////////wMYAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////+cDAAAAAAAAAAAAAAAAAADA////wf///wMY+P8/wP///////////////////////////wEwQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////P3AAAAAAAAAAAAAAAAAAAADg///5wf///wEAwP8/4P///////////////////////////wB4BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////DzAAAAAAAAAAAAAAAAAAAADg/3/gA////wEAgP9/wP//////////////////////////fwD4AwAAAAAAAAAAAAAAAAAAAAAAAAAAAID/////////////////BwAAAAAAAAAAAAAAAAAAwP//fxjgD/z//wAAAP5/gP//////////////////////////HgD4BwAAAAAAAAAAAAAAAAAAAAAAAAAAAID/////////////////AwAAAAAAAAAAAAAAAAAAwP//PwDQD/D//wAAAPh/AP7///////////////////////9/BAD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAID/////////////////AwAAAAAAAAAAAAAAAAAAgP//PwCGH8D//wAAAPj/AP7///////////////////////8fAABhAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////BwAAAAAAAAAAAAAAAAAAwP//PwAG/oD//wB+APj/AfL///////////////////////8PAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////8/AAAAAAAAAAAAAAAAAAAAgP//DwAA+IH//4P/A/z/A+D///////////////////////8HAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////8/AAAAAAAAAAAAAAAAAAAAgP//AwAH4If/cvD/////B+T/////////////////////8/8HAAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID///////////////8PAAAAAAAAAAAAAAAAAAAAwP//AQAGwJPf4f//////B/7/////////////////////8f8BAAAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////8PAAAAAAAAAAAAAAAAAAAAwP//YAAGAIE/8P//////B/j///////////////////9/eH4AAAAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////38FAAAAAAAAAAAAAAAAAAAA4P9/AAAGAAN+8P//////B/j///////////////////8/CHgAAAAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/////////////38DAAAAAAAAAAAAAAACAAAA4P//AAAAAAE8wP//////A/D///////////////////8HAPgAAIAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8/////////////z8DAAAAAAAAAAAAAAAAAAAAwP9/AAAAgAHI4f//////A/D///////////////////8PAPwBAIADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw/////////////38BAAAAAAAAAAAAAAAgAAAAwP8/AAAAPgA64P//////A/D///////////////////8/AuADAMADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4/////////////38AAAAAAAAAAAAAAAAAAAAAwP8PAAAIOAA4gP//////H/D///////////////////8/H8AHAOADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw//////////////8AAAAAAAAAAAAAAAAAAAAAAPgEwPs/IAAAgJ9f////P/z/////////////////////B/AHAP4BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw//////////////8AAAAAAAAAAAAAAAAAAAAAABAA/v8fAAAAAAgO////////////////////////////AeAHBP8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg//////////////8BAAAAAAAAAAAAAAAAAAAAABCA//8/AAAAAAAA////////////////////////////AOAHAP8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/////////////38AAAAAAAAAAAAAAAAAAAAAAHDh//8/AACAFwAM//////////////////////////9/AOAH/j8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/////////////38AAAAAAAAAAAAAAAAAAAAAAPj///9/AAAAAAAG//////////////////////////8/ACAA3xkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v///////////w8AAAAAAAAAAAAAAAAAAAAAAPj///8PAAAAAACA////////////////////////////AQDE+QEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///////////wMAAAAAAAAAAAAAAAAAAAAAAP7///8/AAAAAACA////////////////////////////AQAongAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P///////////wEAAAAAAAAAAAAAAAAAAAAAgP////8/AAAAAADA////////////////////////////ARD4AgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P///////////wAAAAAAAAAAAAAAAAAAAEAAwP//////DwAcAADA////////////////////////////AwDyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP//////////fwAAAAAAAAAAAAAAAAAAAAAA4P//////fwA/AADA////////////////////////////BwBgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP//////////PwAAAAAAAAAAAAAAAAAAAAAA4P//////fwD/AwDg////////////////////////////DwB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgMP/////////HwAAAAAAAAAAAAAAAAAAAAAA8P///////wH/f/Dx////////////////////////////BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMf/////////HwAAAAAAAAAAAAAAAAAAAAAA8P///////w//////////////////////////////////BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMf//////5fwHwAAAAAAAAAAAAAAAAAAAAAA4P//////////////////////////////////////////BQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAI7/////yx8gPgAAAAAAAAAAAAAAAAAAAAAA8P//////////////////4f//////////////////////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADz/////AywAPAAAAAAAAAAAAAAAAAAAAAAA+P/////////////d////4P//////////////////////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADj/////AQAAeAAAAAAAAAAAAAAAAAAAABAA/P/////////////f////wf//////////////////////BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADL+//8/AAAAeAAAAAAAAAAAAAAAAAAAAEAA/v/////////////7////gf//////////////////////AwAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHT4//8fAAAAfAAAAAAAAAAAAAAAAAAAAADA//////////////+H////A///////////////////////AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPj4//8fAAAA+AAAAAAAAAAAAAAAAAAAAADg//////////////8P////B/z/////////////////////AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDx//8fAAAA8AAAAAAAAAAAAAAAAAAAAADg//////////////8P////D7j8//////////////////9/AAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIDh//8fAAAA8AAAAAAAAAAAAAAAAAAAAAD4//////////////8P/v//DwD8//////////////////9/AIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADh//8/AAAA4AAAAAAAAAAAAAAAAAAAAAD4//////////////8f/P//TwD5//////////////////9/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACD//8fAAAAQAAAAAAAAAAAAAAAAAAAAAD8//////////////8//P//X4ABXOD///////////////9/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//8fAAAAAAgAAAAAAAAAAAAAAAAAAAD8//////////////8//P//f+ABAMD///////////////8fDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAO/v8fAAAAABAAAAAAAAAAAAAAAAAAAAD+//////////////9/+P///+ADAID///////////////8PBgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAY/P8fAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////9/4P////8PAAD///////////////8HBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQ+P8PAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////9/4P////8/AAD+//////////////8BBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P8PAAAA/wEIAAAAAAAAAAAAAAAAAID/////////////////wP////9/AADg/////9///////z8AAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P8PAACA8QcAAAAAAAAAAAAAAAAAAID/////////////////wf//////AAD8/P///z///////wcAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P8fAAAABB8AAAAAAAAAAAAAAAAAAMD/////////////////w/////9/AAD4/v///wf//////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP8fAPADAHgAAAAAAAAAAAAAAAAAAMD/////////////////w/////8/AADw/v//PwD///9/EAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAA4P8/APgDAPAAAAAAAAAAAAAAAAAAAID/////////////////g/////8fAAAg/P//PwD+//8/EAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P8/APgBAOAPAAAAAAAAAAAAAAAAAAD/////////////////A/////8vAAAA/P//HwD8//8fAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAA4P9/APgBAADgBgAAAAAAAAAAAAAAAID/////////////////B/z///8HAAAA/v//AwD4//8POAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAwP//APwBAADAPwAAAAAAAAAAAAAAAID/////////////////B/z///8PAAAA/P//AwD4//8PHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AP4BAACAfwAAAAAAAAAAAAAAAAD/////////////////B/z///8DAAAA/P//AQDw//8HHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz/9/8AAHjwSxwAAAAAAAAAAAAAAAD/////////////////H/j///8BAAAA/P//AADg//8PAAAAHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD///8AAAAAAEAAAAAAAAAAAAAAAAD/////////////////H/D//38AAAAA/P9/AADg//8fAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD//38AAAAAAAAAAAAAAAAAAAAAAAD/////////////////P+D//z8AAAAA/P8fAADg//8/AAAAHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/38AAAAAAAAAAAAAAAAAAAAAAID/////////////////P+D//wcAAAAA+P8fAADg+v9/AAAAHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4+38AAAAAAAAwAAAAAAAAAAAAAID/////////////////P8D//wEAAAAA+P8DAADw+P//AAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA4H//AAAAAAAAAAAAAAAAAAAAAID/////////////////f+D//wAAAAAA+P8BAAAA+P//AQAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP//AAAAAAAAAAAAAAAAAAAAAcD/////////////////f+D/fwAAAAAA8P8AAAAA8P//AwAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP//AQAAAAAAAAAAAAAAAAAAAOD//////////////////8P/BwAAAAAA8P8AAAAA8P//AwAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwAAAAAAAAAAAAAAAAAAAMD//////////////////8f/AwAAAAAA4P8AAAAA8P//AwAAJgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD/AQAAAAAAAAAAAAAAAAAAAID//////////////////69/AAAAAAAA4P8AAAAA8P//AwAA1QEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID+AQAAAAAgAAAAAAAAAAAAAMD//////////////////98HAAAAAAAA4P8BAAAA4Pz/BwAAhgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+AQAAAAAAAAAAAAAAAAAAAMD//////////////////78BAAAAAAAAwP8AAAAC4Pz/BwAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8AQAAAwAAAAAAAAAAAAAAAID//////////////////38AAAAAAAAAwP8AAAAA4OD/AwAAxAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AQCAAQAAAAAAAAAAAAAAAAD+/////////////////z8AIAAAAAAAgP8AAAAC4MD/AwAAEAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAADweAAAAAAAAAAAAAAAAAD//////////////////38APgAAAAAAAP8AAAAAYMD/AwAAsAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAQD+fwAgAAAAAAAAAAAAAAD4///////////////////4PwAAAAAAAP8AAAAAcMD/AAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAQD+/o8nAAAAAAAAAAAAAAD4////////////////////PwAAAAAAAH8AAAAAIAAeAABAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACgAwD+/P8fAAAAAAAAAAAAAADg////////////////////PwAAAAAAAD4BAAAAIAAcAAAgIAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABw///P8/AAAAAAAAAAAAAADg////////////////////HwAAAAAAAH4DAAAA4AAMAAAQQAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/pn///8/AAAAAAAAAAAAAADA////////////////////HwAAAAAAAA4DAAAA8AAAAAAIABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcPj/////AQAAAAAAAAAAAADA////////////////////DwAAAAAAAAwHAAAA4AEAAAAAwB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4Pj/////AwAAAAAAAAAAAACA////////////////////DwAAAAAAAAAHAAAAwAAAAAAAUB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQPD/////BwAAAAAAAAAAAAAA////////////////////BwAAAAAAAAAPAAAAgAEAAAAEEBcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD/////DwAAAAAAAAAAAAAA/v//////////////////AwAAAAAAAAAPAAAAAAcAAAAGAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD/////HwAAAAAAAAAAAAAA+P//D/7/////////////AwAAAAAAAAAHAAAAAA8AAAAHAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD//////w8AAAAAAAAAAAAA8P//APz/////////////AwAAAAAAAAAAAAAAAB4AAAAfAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD//////38AAAAAAAAAAAAA4P89APj/////////////AQAAAAAAAAAAAADAAz4AAIB/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD///////8AAAAAAAAAAAAAgAcAAPj/////////////AAAAAAAAAAAAAACAD34AAOAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD///////8BAAAAAAAAAAAAAAAAAAD8////////////AAAAAAAAAAAAAAAAH34AAPAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD///////8DAAAAAAAAAAAAAAAAAAD6//////////9/AAAAAAAAAAAAAAAAPnwAAfgHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD///////8DAAAAAAAAAAAAAAAAAADw//////////8/AAAAAAAAAAAAAAAAfHgAAPwHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///////8DAAAAAAAAAAAAAAAAAADw//////////8fAAAAAAAAAAAAAACA+HgAgP8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPj///////8HAAAAAAAAAAAAAAAAAADw//////////8HAAAAAAAAAAAAAAAA8PEAwP8PAAABAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAPz///////8PAAAAAAAAAAAAAAAAAAD4//////////8DAAAAAAAAAAAAAAAA4McAyP8PAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz///////8PAAAAAAAAAAAAAAAAAAD4//////////8AAAAAAAAAAAAAAAAAxB8A/P8fBIIBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////8HAAAAAAAAAAAAAAAAAAD4/////////38AAAAAAAAAAAAAAAAAyB8A/P8P/4EBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////8XAAAAAAAAAAAAAAAAAAD4/////////z8AAAAAAAAAAAAAAAAAgF8A/P8HAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAgP////////95AAAAAAAAAAAAAAAAAAD4/////////x8AAAAAAAAAAAAAAAAAAH8A/P+HAIBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAgP////////9/AwAAAAAAAAAAAAAAAAD8/////////w8AAAAAAAAAAAAAAAAAAH8A+P+HQMCBjwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP////////+/DwAAAAAAAAAAAAAAAAD8/////////w8AAAAAAAAAAAAAAAAAIP4B8P+DHQDADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP/////////ffwAAAAAAAAAAAAAAAAD4/////////wcAAAAAAAAAAAAAAAAAAP4J8P+BDwIQDxsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP//////////fwAAAAAAAAAAAAAAAAD4/////////wMAAAAAAAAAAAAAAAAAgPwD8P/BDwAAAn4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////wcAAAAAAAAAAAAAAADw/////////wAAAAAAAAAAAAAAAAAAAPif8P/BDQAAHf8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////8BAAAAAAAAAAAAAADg/////////wAAAAAAAAAAAAAAAAAAAPgPAPvAHTAevv8fAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP////////////8HAAAAAAAAAAAAAADA/////////wAAAAAAAAAAAAAAAAAAAPAPAGCBHSAg9P//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP////////////8PAAAAAAAAAAAAAACA////////fwAAAAAAAAAAAAAAAAAAAOAPAACAOQAAwP//A4ACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P////////////8fAAAAAAAAAAAAAAAA////////PwAAAAAAAAAAAAAAAAAAAIAPAACACQAAAP7/B4ABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP//////////////AQAAAAAAAAAAAAAA////////vwAAAAAAAAAAAAAAAAAAAAAPAACAIQAAAPj/D8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP//////////////AwAAAAAAAAAAAAAA////////PwAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAEvD/H34gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP//////////////AwAAAAAAAAAAAAAA/v//////fwAAAAAAAAAAAAAAAAAAAADwAAAAAAAAEOD/fxhAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////AwAAAAAAAAAAAAAA/v//////fwAAAAAAAAAAAAAAAAAAAAD4YQAAAAAAEMD/PwCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7/////////////AwAAAAAAAAAAAAAA/P//////fwAAAAAAAAAAAAAAAAAAAADg/wEAAAAAAMD/PwAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7/////////////AwAAAAAAAAAAAAAA/P//////fwAAAAAAAAAAAAAAAAAAAAAA+R8AABBAAPD/fAAAIgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz/////////////AwAAAAAAAAAAAAAA+P//////fwAAAAAAAAAAAAAAAAAAAAAAwH8AwAMAADh/8AAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz/////////////AwAAAAAAAAAAAAAA+P//////fwAAAAAAAAAAAAAAAAAAAAAAAEAdDzwAAAB+4AEAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPj/////////////AQAAAAAAAAAAAAAA/P//////fwAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAgwBMAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPj/////////////AAAAAAAAAAAAAAAA/P//////fwAAAAAAAAAAAAAAAAAAAAAAAACAgQMAAAAAgA8AAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD/////////////AAAAAAAAAAAAAAAA+P///////wAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////8/AAAAAAAAAAAAAAAA+P///////wEAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD///////////8/AAAAAAAAAAAAAAAA8P///////wEAAAAAAAAAAAAAAAAAAAAAAAAAAABAAQAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD///////////8fAAAAAAAAAAAAAAAA8P///////0EAAAAAAAAAAAAAAAAAAAAAAAAAAAAwBgAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD///////////8PAAAAAAAAAAAAAAAA+P///////wEABAAAAAAAAAAAAAAAAAAAAAAAAABA/wI4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID///////////8PAAAAAAAAAAAAAAAA/P///////wEABAAAAAAAAAAAAAAAAAAAAAAAAADg/wFwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID///////////8DAAAAAAAAAAAAAAAA/v///////wEADAAAAAAAAAAAAAAAAAAAAAAAAADw/wB4AAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////8DAAAAAAAAAAAAAAAA/v///////wEADwAAAAAAAAAAAAAAAAAAAAAAAADw/wF4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////8DAAAAAAAAAAAAAAAA/v///////wEADwAAAAAAAAAAAAAAAAAAAAAAAHD4/wJ4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////8DAAAAAAAAAAAAAAAA/////////wOADwAAAAAAAAAAAAAAAAAAAAAAAPz4fwD4AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8//////////8DAAAAAAAAAAAAAAAA/////////wHAHwAAAAAAAAAAAAAAAAAAAAAAAPz+/wD4BwAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4//////////8DAAAAAAAAAAAAAAAA/////////wHgFwAAAAAAAAAAAAAAAAAAAAAAAP7//wH4BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg//////////8DAAAAAAAAAAAAAAAA/////////wD+DwAAAAAAAAAAAAAAAAAAAAAAgP7//wf4BwAAAAAAAQCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA//////////8DAAAAAAAAAAAAAAAA////////fwD+BwAAAAAAAAAAAAAAAAAAAAAAoP///x/8BwAAAAAAAQAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v////////8DAAAAAAAAAAAAAACA////////DwD/BwAAAAAAAAAAAAAAAAAAAAAA8P///z/8DwAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAA/P////////8DAAAAAAAAAAAAAACA////////AwD/BwAAAAAAAAAAAAAAAAAAAAAA8P//////DwAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P////////8BAAAAAAAAAAAAAAAA////////AwD/BwAAAAAAAAAAAAAAAAAAAAAA8P//////HwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P////////8BAAAAAAAAAAAAAAAA/v//////AQD/AwAAAAAAAAAAAAAAAAAAAAAA+P//////HwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P////////8BAAAAAAAAAAAAAAAA/v////9/AAD+AwAAAAAAAAAAAAAAAAAAAAAA+P//////PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P////////8AAAAAAAAAAAAAAAAA/P////8fAAD+AwAAAAAAAAAAAAAAAAAAAAAA/v//////fwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///////38AAAAAAAAAAAAAAAAA/P////8fAAD+AQAIAAAAAAAAAAAAAAAAAADA/////////wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///////38AAAAAAAAAAAAAAAAA+P////8/AAD/AQAAAAAAAAAAAAAAAAAAAAD+/////////wMAAABCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///////z8AAAAAAAAAAAAAAAAA+P////8/AID/AYAAAAAAAAAAAAAAAAAAAAD//////////wMAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///////z8AAAAAAAAAAAAAAAAA8P////9/AID/AAAAAAAAAAAAAAAAAAAAAMD//////////wcAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///////x8AAAAAAAAAAAAAAAAA4P////9/AID/AAAAAAAAAAAAAAAAAAAAAOD//////////wcAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P///////w8AAAAAAAAAAAAAAAAA4P////9/AID/AAAAAAAAAAAAAAAAAAAAAPj//////////z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P//////fwAAAAAAAAAAAAAAAAAA4P////9/AIB/AAAAAAAAAAAAAAAAAAAAAPD//////////z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P//////HwAAAAAAAAAAAAAAAAAA4P////9/AIB/AAAAAAAAAAAAAAAAAAAAAPj//////////38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P//////AwAAAAAAAAAAAAAAAAAA4P////9/AIB/AAAAAAAAAAAAAAAAAAAAAPj///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P//////AQAAAAAAAAAAAAAAAAAA4P////8/AAA/AAAAAAAAAAAAAAAAAAAAAPj///////////8FAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P//////AAAAAAAAAAAAAAAAAAAAwP////8HAAAOAAAAAAAAAAAAAAAAAAAAAPD///////////8FAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P////9/AAAAAAAAAAAAAAAAAAAAwP////8DAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P////9/AAAAAAAAAAAAAAAAAAAAwP////8DAAAAAAAAAAAAAAAAAAAAAAAAAPT///////////8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P////9/AAAAAAAAAAAAAAAAAAAAwP////8DAAAAAAAAAAAAAAAAAAAAAAAAAPj///////////8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P////9/AAAAAAAAAAAAAAAAAAAAgP////8DAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P////9/AAAAAAAAAAAAAAAAAAAAgP////8BAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P////9/AAAAAAAAAAAAAAAAAAAAAP////8BAAAAAAAAAAAAAAAAAAAAAAAAAOD///////////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v////8/AAAAAAAAAAAAAAAAAAAAAP7///8AAAAAAAAAAAAAAAAAAAAAAAAAAOD///////////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v////8fAAAAAAAAAAAAAAAAAAAAAPz//38AAAAAAAAAAAAAAAAAAAAAAAAAAMD///////////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v////8PAAAAAAAAAAAAAAAAAAAAAPz//z8AAAAAAAAAAAAAAAAAAAAAAAAAAMD///////////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v////8NAAAAAAAAAAAAAAAAAAAAAPj//z8AAAAAAAAAAAAAAAAAAAAAAAAAAMD///////////8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v////8BAAAAAAAAAAAAAAAAAAAAAPj//x8AAAAAAAAAAAAAAAAAAAAAAAAAAMD///////////8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v////8BAAAAAAAAAAAAAAAAAAAAAPD//w8AAAAAAAAAAAAAAAAAAAAAAAAAAID///////////8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v////8AAAAAAAAAAAAAAAAAAAAAAPD//wcAAAAAAAAAAAAAAAAAAAAAAAAAAID///8D//////8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v////8AAAAAAAAAAAAAAAAAAAAAAOD//wMAAAAAAAAAAAAAAAAAAAAAAAAAAID//38A+P////8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v///38AAAAAAAAAAAAAAAAAAAAAAPD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAID//wMA8P////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v///38AAAAAAAAAAAAAAAAAAAAAAPD/fwAAAAAAAAAAAAAAAAAAAAAAAAAAAID//wAA4Pf//38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////x8AAAAAAAAAAAAAAAAAAAAAAOD/DwAAAAAAAAAAAAAAAAAAAAAAAAAAAMD/fwAAwPv//38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////9x8AAAAAAAAAAAAAAAAAAAAAAMAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMB/AAAAgPn//z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////jwcAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfAAAAgOj//z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA////HwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD//x8AAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA////HwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMb//w8AAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA////PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID//w8AAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA////fwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//w8AAAAAAKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg////PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//w8AAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg////HwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/wcAAAAAAMAZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4fQAAAAAAAOAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg////AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA//8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg//8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg//8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw//8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAMABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw/z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/gEAAAAAAPsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACg/z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AEAAAAAgB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADQ//8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+AAAAAAAgA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADQ/z8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+AAAAAAAwAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADY/z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAA8AEAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADo/x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw/wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg/wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADs/wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8/wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4/w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADo/w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8/wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8/wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8/wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD6fwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD0PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwPwAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD0XwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACgewAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAegAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABg8wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4gMAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA6L8AAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADIEwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB7AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOQXAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP8AAAAAAAAAAAAAAPwH4A8AAADgzwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4v8BAAAAAAAAAOD/////8X8AwD/4//8DAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwD4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P8/AAAAAAAA/////////48//v//////AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8/////w8AAAD4////////////////////HgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD///////8PAMD/////////////////////PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHxBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAP7///////8HAPD//////////////////////785AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/wLAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+gP////////8HAPz/////////////////////////HwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACn/8HAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAD8i/////////8DAP///////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMP8HAAAAAAAAAAAAAAAAAAAABAEEBCEAMMD//////////38A/v///////////////////////////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcfP4PAAAAAAAAAAAAAAAAABAGAP5//z+cAf////////////8D//////////////////////////////c/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAf/4/AAAAAAAAAAAAAAAAOA4A/v////////////////////+B////////////////////////////////AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB+//w/AAAAAAAAAAAAAAAA/v///////////////////////3/A////////////////////////////////PwAAAAAAAAAAAAAAAAAAAAAAAAAAAIC/AQAAAAAAevx/AAAAAAAAAAAAAAAA/v///////////////////////3/y////////////////////////////////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAEIAAAAAAP5/AAAAAAAAAAAAAADI/////////////////////////z//////////////////////////////////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAPw/9vkRgAMX8P/PAAAAAAAAAAAAAAD//////////////////////////7////////////////////////////////8/AAAAAAAAAAAAAAAAAAAAAAg+AAAAALz/////5z////8/AAAAAAAAAAAAQAD///////////////////////////////////////////////////////////8PAAAAAAAAAAAAAAAAAAAAAAA8ABwDAOD///////////8PAAAAAAAAAAAAQAD8//////////////////////////////////////////////////////////8DAAAAAAAAAAAAAAAAAAAHAP/g/w8GAAD///////////8LAAAAAAAAAAAAAPD//////////////////////////////////////////////////////////58AAAAAAAAAAAAAAAAAAP////////9/8B/4//////////8AAAAAAAAAAAAAAPj//////////////////////////////////////////////////////////wcAAAAAAAAAAAAAAACA/////////////////////////z8AAAAAAAAAAAAA/////////////////////////////////////////////////////////////x8AAAAAAAAAAAAAAMD3////////////////////////fwAAAAAAAAAAAAD//////////////////////////////////////////////////////////////x8AAAAAAAAAAAAAAGzg/////////////////////z8AAQAAAAAAAAAAAPj//////////////////////////////////////////////////////////////z8AAAAAAAAAAADwD8Lg/////////////////////38AAAAAAAAAAAAAwP///////////////////////////////////////////////////////////////38gAAAAAAAAAAD4/+////////////////////////8/AAAAAAAAAAAA+P////////////////////////////////////////////////////////////////8gAAAAAAAAAAAA+P///////////////////////QcAAAAAAADg/wAA//////////////////////////////////////////////////////////////////81AAAAAAAAAAYA////////////////////////wQcA4AEAAAD4HwAA/////////////////////////////////////////////////////////////////3cAAAAAAAAAgH8AAP//////////////////////HwAAHgMAAAD4/wOAD/D//////////////////////////////////////////////////////////////wEAAAAAAAAAAOADAID///////////////////////8AAAwAAAD8/wMAAAXg/////////////////////////////////////////////////////////////wAAAAAAAAAAAAAAAPj///////////////////////8AAAjgAeD/fwAAAPD/////////////////////////////////////////////////////////////PwAAAAAAAAAAAAAAAMD///////////////////////8BBwD8APgfAAAA/v///////////////////////////////////////////////////////////////wEAAAAAAAAAAADA/////////////////////////////wMAAAAAAOD//////////////////////////////////////////////////////////////////wEAAAAAAAAAAAAA8P///////////////////////////x8AAAAAAPj//////////////////////////////////////////////////////////////////x8AAAAAAAAAAAAA4P///////////////////////////w9gAPD/D/7//////////////////////////////////////////////////////////////////z8AAAAAAAAAAAAA+P////////////////////////////8HwP////////////////////////////////////////////////////////////////////////8fAAAAAAD8HwDA//////////////////////////////8f/P////////////////////////////////////////////////////////////////////////9/AAAAAAAA/////////////////////////////////////////////////////////////////////////////////////////////////////////////////wcAAAAAAP////////////////////////////////////////////////////////////////////////////////////////////////////////////////9/////AAD8////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////"};var Gi={ink:"#040608",panel:"#0a0e12",line:"#2b323a",bone:"#e9e2d0",dim:"#8b9198",lamp:"#ffb25a",alarm:"#ff4a26",fallen:"#7c1d14",cold:"#cfe6ff"};var vt=Math.PI/180,bs={lat:80,lon:62},p0=8,$h=9e4,m0=8e3,ba=[.8,2.2],jh=1.6,Vi=326,ws=(n,e)=>{let t=n*vt,i=e*vt;return[Math.cos(t)*Math.sin(i),Math.sin(t),Math.cos(t)*Math.cos(i)]},Ss=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],Wi=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Pa=n=>{let e=Math.hypot(...n);return n.map(t=>t/e)},jn=(n,e)=>Math.acos(Math.max(-1,Math.min(1,Ss(n,e))))/vt,Ca=(n,e,t)=>{let i=jn(n,e)*vt,s=Math.sin(i),r=Math.sin((1-t)*i)/s,A=Math.sin(t*i)/s;return[n[0]*r+e[0]*A,n[1]*r+e[1]*A,n[2]*r+e[2]*A]},g0=n=>()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},Ra=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)/255),_r=Ra(Gi.lamp),Ea=Ra(Gi.alarm),Es=Ra(Gi.cold),_0=Ra(Gi.fallen),Pt=it.map(n=>ws(n.lat,n.lon)),yl=[0,1,2,4,3,5,0],x0=new k(0,1,0),v0=new k(1,0,0),Ta=(n,e,t=new Jt)=>t.setFromAxisAngle(v0,n*vt).multiply(new Jt().setFromAxisAngle(x0,-e*vt)),nu=(()=>{let n=54*vt,e=-12*vt,t=Math.sin(e),i=Ta(bs.lat,bs.lon).invert();return[[Math.cos(n),Math.sin(n),0],[-Math.sin(n)*t,Math.cos(n)*t,Math.cos(e)]].map(s=>new k(...s).applyQuaternion(i).toArray())})(),eu=nu.map(n=>n.map(e=>(e*1.26).toFixed(5))),y0=`precision highp float; uniform mat3 uR; uniform vec2 uC, uV; uniform float uS, uDpr, uT; uniform vec3 uSun; uniform vec4 uHot;
vec4 put(vec2 p) { return vec4(p.x / uV.x * 2.0 - 1.0, 1.0 - p.y / uV.y * 2.0, 0.0, 1.0); }
vec2 flat2(vec3 v) { return uC + vec2(v.x, -v.y) * uS; }
float limb(vec3 v) { return 1.0 - 0.6 * clamp((length(v.xy) - 0.72) / 0.28, 0.0, 1.0); }
const vec4 GONE = vec4(2.0, 2.0, 0.0, 1.0);
float inHot(vec3 q) { return step(uHot.w, dot(q, uHot.xyz)); }                          // inside the ring round the city under attack (uHot: the city, and the cosine of the ring's radius; 2 when there is none)
`,M0=`precision highp float; out vec4 o;
`,tu={disc:["in vec2 position; out vec2 p; uniform float uU; void main() { p = position * (uS + 30.0 * uU); gl_Position = put(uC + vec2(p.x, -p.y)); }",`uniform float uS, uU, uDpr; in vec2 p; void main() { float d = length(p), px = 1.0 / uDpr; vec3 c = mix(vec3(11, 17, 22), vec3(5, 8, 11), clamp(length(p - vec2(-0.215, 0.276) * uS) / uS, 0.0, 1.0)) / 255.0; float a = clamp((uS - d) / px + 0.5, 0.0, 1.0);
      float rim = clamp(1.0 - abs(d - uS) / px * 0.9, 0.0, 1.0) * 0.22; vec3 cold = vec3(${Es}); c = mix(c, cold, a > 0.0 ? rim / max(rim, a) : 1.0); a = max(a, rim);
      if (d > uS + 11.0 * uU) { float g = atan(p.x, p.y) / 0.0523598776, n = floor(g + 0.5); bool big = mod(n + 120.0, 10.0) < 0.5; float off = abs(g - n) * 0.0523598776 * d, end = uS + (big ? 22.0 : 16.0) * uU; float k = clamp(1.0 - off / px, 0.0, 1.0) * step(uS + 12.0 * uU, d) * step(d, end); c = vec3(139, 145, 152) / 255.0; a = k * (big ? 0.6 : 0.3); }
      o = vec4(c, a); }`],land:[`in vec3 position; in vec2 aNear; out vec4 c; out float r; uniform vec2 uReach[18]; void main() { vec3 v = uR * position; if (v.z < 0.03) { gl_Position = GONE; gl_PointSize = 0.0; return; } gl_Position = put(flat2(v)); r = max(uS * ${(1.5/Vi).toFixed(5)} * uDpr, 1.15); gl_PointSize = r + 1.0; r /= gl_PointSize;
      float day = clamp((dot(position, uSun) + 0.1) / 0.3, 0.0, 1.0); c = vec4((vec3(82, 82, 84) + vec3(48, 46, 44) * day) / 255.0, (0.44 + 0.5 * v.z) * limb(v));
      if (aNear.x >= 0.0) { vec2 to = uReach[int(aNear.x)]; float past = aNear.y - to.x; if (past < 0.0) c = vec4(vec3(${_r}), (0.3 + 0.42 * v.z) * limb(v)); else if (past < to.y) c = vec4(vec3(${_0}) * 1.25, (0.5 + 0.5 * v.z) * limb(v)); } c.a *= 1.0 - 0.7 * inHot(position); }`,"in vec4 c; in float r; void main() { vec2 q = abs(gl_PointCoord - 0.5) * 2.0; float w = 1.0 - r, k = clamp((1.0 - max(q.x, q.y)) / max(w, 0.001) * 0.5, 0.0, 1.0); o = vec4(c.rgb, c.a * k); }"],ember:[`in vec3 position; in vec4 aTone; out float a, core, halo; void main() { vec3 v = uR * position; if (v.z < 0.04) { gl_Position = GONE; gl_PointSize = 0.0; return; } gl_Position = put(flat2(v)); float r = max(uS * ${(1.05/Vi).toFixed(5)}, 0.6), all = aTone.w > 0.5 ? r * 5.5 : r + 0.5 / uDpr; halo = aTone.w; core = r / all; gl_PointSize = all * 2.0 * uDpr;
      a = aTone.x * (0.4 + 0.6 * v.z) * limb(v) * (1.0 + 0.32 * sin(6.2831853 * (uT / aTone.y + aTone.z))); }`,"in float a, core, halo; void main() { float d = length(gl_PointCoord - 0.5) * 2.0, soft = max(fwidth(d), 0.01); float k = clamp((core - d) / soft + 0.5, 0.0, 1.0) * a; if (halo > 0.5) k = max(k, 0.16 * a * (1.0 - d * d) * step(d, 1.0)); o = vec4(0.808, 0.22, 0.133, k); }"],ribbon:[`in vec3 position, aTo; in vec4 aCol; in vec3 aHow; in vec2 aDash; out vec4 c; out float side, dash, wide, away; void main() { vec3 a = uR * position, b = uR * aTo, v = aHow.y > 0.5 ? b : a; if (min(a.z, b.z) < 0.02) { gl_Position = GONE; return; } vec2 p = flat2(a), q = flat2(b), n = q - p; n = length(n) < 0.001 ? vec2(0) : normalize(n); n = vec2(-n.y, n.x);
      float half_ = aHow.z * 0.5 + 0.5 / uDpr; side = aHow.x * half_; dash = (aHow.y > 0.5 ? aDash.y : aDash.x) * ${Vi}.0; c = vec4(aCol.rgb, aCol.a * smoothstep(0.02, 0.14, v.z)); wide = aHow.z * 0.5; away = uHot.w - dot(aHow.y > 0.5 ? aTo : position, uHot.xyz); gl_Position = put((aHow.y > 0.5 ? q : p) + n * side); }`,"uniform float uDpr; in vec4 c; in float side, dash, wide, away; void main() { if (away < 0.0) discard; float k = clamp((wide - abs(side)) * uDpr + 0.5, 0.0, 1.0); if (dash > 0.0) k *= step(mod(dash, 10.0), 5.0); o = vec4(c.rgb, c.a * k); }"],spark:[`in vec3 position; in vec4 aCol; in vec2 aKind; out vec4 c; out float kind; void main() { vec3 v = uR * position; if (v.z < 0.06 || aCol.a <= 0.0) { gl_Position = GONE; gl_PointSize = 0.0; return; } gl_Position = put(flat2(v)); kind = aKind.x; gl_PointSize = max(aKind.y * uS / ${Vi}.0, aKind.y * 0.62) * uDpr; c = vec4(aCol.rgb, aCol.a * (kind < 0.5 ? 0.35 + 0.6 * v.z : 1.0)); }`,"in vec4 c; in float kind; void main() { vec2 q = abs(gl_PointCoord - 0.5) * 2.0; float d = kind < 0.5 ? q.x + q.y : kind < 1.5 ? max(q.x, q.y) : length(q), s = max(fwidth(d), 0.02), k = kind < 1.5 ? clamp((0.92 - d) / s + 0.5, 0.0, 1.0) : pow(max(0.0, 1.0 - d), 2.0); o = vec4(c.rgb, c.a * k); }"],lamp:["in vec3 position; in vec2 aOne; out float a, core, own; uniform float uU; void main() { vec3 v = uR * position; own = uHot.w < 1.5 && dot(position, uHot.xyz) > 0.99999 ? 1.0 : 0.0; if (v.z < 0.0) { gl_Position = GONE; gl_PointSize = 0.0; return; } gl_Position = put(flat2(v)); float r = max(30.0 * uU, 19.0) * (1.0 + 0.05 * sin(6.2831853 * (uT / 5.3 + aOne.x))); core = max(3.1 * uU, 2.0) / r; a = smoothstep(0.0, 0.10, v.z) * aOne.y; gl_PointSize = 2.0 * r * uDpr; }",`in float a, core, own; uniform mat3 uR; uniform vec4 uHot; uniform vec2 uC, uV; uniform float uS, uDpr; void main() { float d = length(gl_PointCoord - 0.5) * 2.0; if (d > 1.0) discard; vec2 at = vec2(gl_FragCoord.x / uDpr - uC.x, uC.y - uV.y + gl_FragCoord.y / uDpr) / uS; bool in_ = uHot.w < 1.5 && dot(vec3(at, sqrt(max(0.0, 1.0 - dot(at, at)))), uR * uHot.xyz) > uHot.w; float h = own > 0.5 || in_ ? 0.0 : d < 0.25 ? mix(0.75, 0.30, d * 4.0) : 0.30 * (1.0 - (d - 0.25) / 0.75); vec3 warm = mix(vec3(1.0, 0.769, 0.47), vec3(${_r}), min(1.0, d * 4.0)); float k = clamp((core - d) / max(fwidth(d), 0.01) + 0.5, 0.0, 1.0); o = vec4(mix(warm, vec3(1.0, 0.957, 0.87), k), max(h, k) * a); }`],hot:["in vec2 position; out float side; uniform vec3 uEast, uNorth; void main() { float k = uHot.w, s = sqrt(max(0.0, 1.0 - k * k)), c = cos(position.x), d = sin(position.x); vec3 v = uR * (uHot.xyz * k + (uNorth * c + uEast * d) * s), t = uR * (uEast * c - uNorth * d); if (k > 1.0 || v.z < 0.0) { gl_Position = GONE; return; } side = position.y * (0.75 + 0.5 / uDpr); gl_Position = put(flat2(v) + normalize(vec2(t.y, t.x) + 1e-6) * side); }",`uniform float uDpr; in float side; void main() { o = vec4(${Ea}, clamp((0.75 - abs(side)) * uDpr + 0.5, 0.0, 1.0)); }`],orbit:[`in vec2 position; out vec3 v; out float side, wide; uniform float uU; void main() { wide = min(1.0, 0.7 + 0.3 * uU) * 0.5; float c = cos(position.x), s = sin(position.x); vec3 a = uR * vec3(${eu[0]}), b = uR * vec3(${eu[1]}), t = b * c - a * s; v = a * c + b * s; side = position.y * (wide + 0.5 / uDpr); gl_Position = put(flat2(v) + normalize(vec2(t.y, t.x)) * side); }`,`uniform float uS, uDpr; in vec3 v; in float side, wide; void main() { float k = clamp((wide - abs(side)) * uDpr + 0.5, 0.0, 1.0); if (v.z < 0.0) k *= clamp((length(v.xy) - 1.0) * uS * uDpr + 0.5, 0.0, 1.0); o = vec4(${Es}, k * 0.92); }`]};function wa(n){let e=n.length,t=new Float32Array(e*12),i=new Float32Array(e*12),s=new Float32Array(e*16),r=new Float32Array(e*12),A=new Float32Array(e*8),a=new Uint16Array(e*6);n.forEach((l,c)=>{for(let u=0;u<4;u++)t.set(l.a,(c*4+u)*3),i.set(l.b,(c*4+u)*3),s.set([...l.col,l.alpha],(c*4+u)*4),r.set([u&1?1:-1,u>>1,l.w??1],(c*4+u)*3),A.set(l.dash??[0,0],(c*4+u)*2);a.set([0,1,2,2,1,3].map(u=>u+c*4),c*6)});let o=new nn;return o.setAttribute("position",new Tt(t,3)),o.setAttribute("aTo",new Tt(i,3)),o.setAttribute("aCol",new Tt(s,4)),o.setAttribute("aHow",new Tt(r,3)),o.setAttribute("aDash",new Tt(A,2)),o.setIndex(new Tt(a,1)),o}var gr=(n,e)=>{let t=[],i=0;for(let s=0;s+1<n.length;s++){let r=e.dashed?jn(n[s],n[s+1])*vt:0;t.push({...e,a:n[s],b:n[s+1],dash:e.dashed?[i+1e-4,i+r+1e-4]:null}),i+=r}return t},Ml=(n,e,t=0,i=360,s=6)=>{let r=Pa(Wi([0,1,0],n)),A=Wi(n,r),a=[],o=Math.max(1,Math.round((i-t)/s));for(let l=0;l<=o;l++){let c=(t+(i-t)*l/o)*vt,u=Math.sin(e*vt),h=Math.cos(e*vt);a.push([0,1,2].map(f=>n[f]*h+(A[f]*Math.cos(c)+r[f]*Math.sin(c))*u))}return a},iu=(n,e,t=.45)=>Math.min(e,t*Math.min(...Pt.map((i,s)=>s===n?180:jn(i,Pt[n]))));function S0(){let n=atob(Hi.bits),e=Uint8Array.from(n,d=>d.charCodeAt(0)),t=g0(20350607),i=(d,v)=>Pt.every(N=>jn(N,d)>v),s=(d,v)=>{let N=Math.floor((v+540)%360/360*Hi.w)%Hi.w,R=Math.min(Hi.h-1,Math.max(0,Math.floor((90-d)/180*Hi.h))),U=R*Hi.w+N;return e[U>>3]>>(U&7)&1},r=[];for(let d=89,v=0;d>-84;d-=.66,v++){let N=Math.max(1,Math.round(545*Math.cos(d*vt)));for(let R=0;R<N;R++){let U=-180+(R+v%2*.5)*360/N;s(d,U)&&r.push(...ws(d,U))}}let A=new Float32Array(r.length/3*2).fill(-1),a=Math.cos(9*vt);Pt.forEach((d,v)=>{let N=Pa(Wi([0,1,0],d)),R=Wi(d,N);for(let U=0,B=0;U<r.length;U+=3,B+=2){if(r[U]*d[0]+r[U+1]*d[1]+r[U+2]*d[2]<a)continue;let X=r.slice(U,U+3),D=jn(d,X);A[B]>=0&&A[B+1]<=D||(A[B]=v*3+Math.round((Math.atan2(Ss(X,N),Ss(X,R))/vt-it[v].from+360)/120)%3,A[B+1]=D)}});let o=[],l=[];for(let d=0;o.length<1928*3&&d<4e5;d++){let v=-45+t()*112,N=-180+t()*360;if(!s(v,N)||t()>.1+.9*Math.exp(-(((v-30)/22)**2))||v>59&&N>-75&&N<-10)continue;let R=ws(v,N);i(R,3.4)&&(o.push(...R),l.push(.28+.62*t(),4+5*t(),t(),t()<.07?1:0))}let c=180/68,[u,h]=nu,f=Wi(u,h),g=[],y=[],p=new Map,m=[];for(let d=0,v=0;d<68;d+=[2,3,5,7][v++%4])g.push(d*c*vt);for(let d of[1,-1])g.forEach((v,N)=>g.forEach((R,U)=>{let B=d*Math.cos(v),X=[Math.sin(R)*B,Math.cos(R)*B,d*Math.sin(v)*Math.cos(R)];if(Math.hypot(...X)<1e-6)return;let D=Pa([0,1,2].map(Y=>u[Y]*X[0]+h[Y]*X[1]+f[Y]*X[2]));if(!s(Math.asin(D[1])/vt,Math.atan2(D[0],D[2])/vt)||D[1]<-.77||!i(D,12)||y.some(Y=>jn(Y,D)<5.2))return;let V=y.push(D)-1;for(let[Y,W]of[[`a${N}`,Math.atan2(D.reduce((K,H,ee)=>K+H*u[ee],0),Ss(D,h.map((K,H)=>K*Math.cos(v)+f[H]*Math.sin(v))))],[`b${U}`,Math.atan2(Ss(D,f),Ss(D,h.map((K,H)=>K*Math.cos(R)+u[H]*Math.sin(R))))]])p.has(Y)||p.set(Y,[]),p.get(Y).push([W,V])}));let S=(d,v)=>[.25,.5,.75].every(N=>i(Ca(d,v,N),11)),C=[];for(let d of p.values()){d.sort((R,U)=>R[0]-U[0]);let v=[d[0][1]],N=()=>{v.length>2&&C.push(v.slice(0,5).map(R=>y[R]))};for(let R=1;R<d.length;R++){let[U,B]=[d[R-1][1],d[R][1]];jn(y[U],y[B])<25&&S(y[U],y[B])?(m.push([U,B]),v.push(B)):(N(),v=[B])}N()}let b=[];for(let d=-60;d<=60;d+=30)b.push(...gr(Array.from({length:73},(v,N)=>ws(d,-180+N*5)),{col:Es,alpha:.06,w:.8}));for(let d=-180;d<180;d+=30)b.push(...gr(Array.from({length:35},(v,N)=>ws(-85+N*5,d)),{col:Es,alpha:.06,w:.8}));let T=m.map(([d,v])=>({a:y[d],b:y[v],col:Es,alpha:.2,w:.7})),w=yl.slice(1).map((d,v)=>({a:Pt[yl[v]],b:Pt[d],w:jn(Pt[yl[v]],Pt[d])}));for(let d of w)T.push(...gr(Array.from({length:41},(v,N)=>Ca(d.a,d.b,N/40)),{col:_r,alpha:.5,w:1,dashed:!0}));return Pt.forEach((d,v)=>T.push(...gr(Ml(d,iu(v,2.6),0,360,9),{col:_r,alpha:.5,w:1}))),{dots:r,near:A,fallen:o,tone:l,steles:y,joined:m,walks:C,grid:b,lines:T,legs:w}}function su(n,e){let t=matchMedia("(prefers-reduced-motion: reduce)"),i=S0(),s={uR:{value:new Fe},uC:{value:new Je},uV:{value:new Je(1,1)},uS:{value:1},uU:{value:1},uDpr:{value:1},uT:{value:0},uSun:{value:new k(1,0,0)},uHot:{value:new mt(0,1,0,2)},uEast:{value:new k},uNorth:{value:new k},uReach:{value:new Float32Array(36)}},r=null;try{r=new ys({canvas:n,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"low-power"})}catch{}for(let[ne,re]of[["webglcontextlost",!0],["webglcontextrestored",!1]])n.addEventListener(ne,()=>{re||r?.setClearColor(Gi.ink,1),e.lost?.(re)});let A=new Ys,a=new Ui;A.matrixAutoUpdate=!1;let o=(ne,re,Ie)=>{let Re=new ps({glslVersion:hr,uniforms:s,vertexShader:y0+tu[ne][0],fragmentShader:M0+tu[ne][1],transparent:!0,depthTest:!1,depthWrite:!1,blending:xi}),I=Ie?new Qs(re,Re):new xn(re,Re);return I.frustumCulled=!1,I.matrixAutoUpdate=!1,A.add(I),I},l=ne=>{let re=new nn;for(let[Ie,[Re,I,He]]of Object.entries(ne)){let Ge=new Tt(Re instanceof Float32Array?Re:new Float32Array(Re),I);He&&Ge.setUsage(jo),re.setAttribute(Ie,Ge)}return re},c=new nn;c.setAttribute("position",new Tt(new Float32Array([-1,-1,1,-1,-1,1,1,1]),2)),c.setIndex([0,1,2,2,1,3]),o("disc",c),o("ribbon",wa(i.grid)),o("land",l({position:[i.dots,3],aNear:[i.near,2]}),!0),o("ember",l({position:[i.fallen,3],aTone:[i.tone,4]}),!0),o("ribbon",wa(i.lines));let u=3,h=i.steles.length,f=i.legs.flatMap((ne,re)=>ne.w<12?[]:[.3,.64].map((Ie,Re)=>({...ne,from:Ie+Re*.03*re}))),g=h+u+f.length,y=new Float32Array(g*3),p=new Float32Array(g*4),m=new Float32Array(g*2);for(let ne=0;ne<g;ne++){let re=ne<h?0:ne<h+u?2:1;y.set(i.steles[ne]??[0,1,0],ne*3),p.set(re===1?[1,.851,.651,1]:[...Es,re?0:1],ne*4),m.set([re,[4.6,3.6,17][re]],ne*2)}let S=o("spark",l({position:[y,3,1],aCol:[p,4,1],aKind:[m,2]}),!0),C=o("ribbon",wa([{a:Pt[0],b:Pt[0],col:Ea,alpha:0}])),b=new Float32Array(it.flatMap((ne,re)=>[re*.37%1,1])),T=o("lamp",l({position:[Pt.flat(),3],aOne:[b,2,1]}),!0),w=ne=>{let re=new nn;return re.setAttribute("position",new Tt(new Float32Array(Array.from({length:ne*2+2},(Ie,Re)=>[(Re>>1)/ne*2*Math.PI,Re&1?1:-1]).flat()),2)),re.setIndex(Array.from({length:ne},(Ie,Re)=>[0,1,2,2,1,3].map(I=>I+Re*2)).flat()),re},d=o("hot",w(72));o("orbit",w(256)),r&&(r.setClearColor(Gi.ink,1),r.sortObjects=!1);let v={w:1,h:1,cx:0,cy:0,r:100,near:{cx:0,cy:0}},N=-1,R=-1,U="",B="",X=Ta(bs.lat,bs.lon),D=new Jt,V=new Je,Y=new Jt,W=new pt,K={zoom:1,cx:0,cy:0},H=1,ee=-1/0,ie=0,Se=0,Oe=()=>N>=0?Ta(it[N].lat-9,it[N].lon,D):Ta(bs.lat,bs.lon+(t.matches?0:p0*Math.sin(2*Math.PI*(Se%$h)/$h)),D),Q=()=>ie>0||performance.now()-ee<m0,ge=(ne,re)=>{let Ie=Math.hypot(ne,re);Ie<1e-6||X.premultiply(Y.setFromAxisAngle(new k(re/Ie,ne/Ie,0),Ie/(v.r*K.zoom))).normalize()},ye=()=>{X.copy(Oe()),K.zoom=H=N>=0?jh:1;let ne=N>=0?v.near:v;K.cx=ne.cx,K.cy=ne.cy,V.set(0,0),ee=-1/0},be=new Map,me=0,Be=0,ut=0,Ne=ne=>{let re=n.getBoundingClientRect();return[ne.clientX-re.left,ne.clientY-re.top]},nt=()=>{let[ne,re]=[...be.values()];return Math.hypot(ne[0]-re[0],ne[1]-re[1])};n.addEventListener("pointerdown",ne=>{if(!(ne.button>0)){try{n.setPointerCapture(ne.pointerId)}catch{}be.set(ne.pointerId,Ne(ne)),ie=be.size,ie===1?me=0:(me=99,ie===2&&(Be=nt())),V.set(0,0),ut=ne.timeStamp}}),n.addEventListener("pointermove",ne=>{let re=be.get(ne.pointerId);if(!re)return;let Ie=Ne(ne),Re=(Ie[0]-re[0])/be.size,I=(Ie[1]-re[1])/be.size;if(be.set(ne.pointerId,Ie),me+=Math.hypot(Re,I),!(me<5))if(ee=performance.now(),ge(Re,I),be.size===2){let He=nt();H=K.zoom=Math.min(ba[1],Math.max(ba[0],K.zoom*He/Math.max(1,Be))),Be=He}else{let He=Math.max(4,ne.timeStamp-ut)/1e3;ut=ne.timeStamp,V.lerp(new Je(Re/He,I/He),.35)}});let rt=ne=>{let re=be.get(ne.pointerId);re&&(be.delete(ne.pointerId),ie=be.size,!ie&&((ne.timeStamp-ut>90||t.matches)&&V.set(0,0),me<5&&ne.type==="pointerup"?(V.set(0,0),e.pick(Mt(re))):ee=performance.now()))};n.addEventListener("pointerup",rt),n.addEventListener("pointercancel",rt),n.addEventListener("wheel",ne=>{ne.preventDefault(),!(ne.ctrlKey&&!ne.deltaY)&&(H=Math.min(ba[1],Math.max(ba[0],H*Math.exp(-Math.max(-120,Math.min(120,ne.deltaY*(ne.deltaMode?30:1)))*.0016))),ee=performance.now())},{passive:!1});let ke=new k,gt=(ne,re=Pt[ne])=>(ke.set(...re).applyQuaternion(X),{x:K.cx+ke.x*v.r*K.zoom,y:K.cy-ke.y*v.r*K.zoom,z:ke.z}),Mt=ne=>{let re=null,Ie=30;return it.forEach((Re,I)=>{let He=gt(I),Ge=Math.hypot(He.x-ne[0],He.y-ne[1]);He.z>.02&&Ge<Ie&&(Ie=Ge,re=Re.id)}),re};function It(ne){let re=v.r*K.zoom,Ie=Math.max(3.1*v.r/Vi,2),Re=gt(ne),I=4*vt,He=1/0;return Pt.forEach((Ge,Xe)=>{let ae=gt(Xe);if(Xe===ne||ae.z<=0)return;let yt=jn(Ge,Pt[ne])*vt,Le=Math.hypot(ae.x-Re.x,ae.y-Re.y);I=Math.min(I,yt*.45),He=Math.min(He,yt*(1-(Ie+1.75)/Math.max(Le,.01)))}),Math.max(Math.min(Math.max(I,9/re),He),(Ie+.6)/re)}function dt(ne){let re=`${N}|${N>=0?ne.cities[N].fronts.map(Re=>Re.state):""}`;if(re===U)return;U=re;let Ie=[];N>=0&&ne.cities[N].fronts.forEach((Re,I)=>{let He=it[N].from-50+I*120;Ie.push(...gr(Ml(Pt[N],iu(N,5.8,.84),He,He+100,5),{col:Re.state==="held"?_r:Ea,alpha:Re.state==="held"?.9:1,w:2.4}))}),C.geometry.dispose(),C.geometry=wa(Ie.length?Ie:[{a:Pt[0],b:Pt[0],col:Ea,alpha:0}])}function pn(ne){for(let re=0;re<u;re++){let Ie=17e3+re*4e3,Re=Math.floor(ne/Ie),I=ne-Re*Ie,He=i.walks[(Math.imul(Re+7,2654435761)>>>9)*(re+1)%i.walks.length],Ge=2100,Xe=Math.floor(I/Ge),ae=h+re;Xe<He.length-1?(y.set(Ca(He[Xe],He[Xe+1],I/Ge-Xe),ae*3),p[ae*4+3]=.95*Math.min(1,I/400,(Ge*(He.length-1)-I)/400)):p[ae*4+3]=0}f.forEach((re,Ie)=>y.set(Ca(re.a,re.b,(re.from+ne/(re.w*2600))%1),(h+u+Ie)*3)),S.geometry.attributes.position.needsUpdate=S.geometry.attributes.aCol.needsUpdate=!0}return{get lost(){return!r||r.getContext().isContextLost()},info:()=>({calls:r?.info.render.calls??0,triangles:r?.info.render.triangles??0,points:r?.info.render.points??0,land:i.dots.length/3,fallen:i.fallen.length/3,steles:h,net:i.joined,zoom:K.zoom,chosen:it[N]?.id??null,lamps:it.map((ne,re)=>({id:ne.id,...gt(re),ring:Ml(Pt[re],It(re)/vt).map(Ie=>{let Re=gt(re,Ie);return[Re.x,Re.y]}),wide:It(re)*v.r*K.zoom,core:Math.max(3.1*v.r/Vi,2)})),size:[n.width,n.height]}),layout(ne,re){let Ie=v.w===1;if(v=ne,s.uV.value.set(v.w,v.h),s.uDpr.value=re,s.uU.value=v.r/Vi,r?.setPixelRatio(re),r?.setSize(v.w,v.h,!1),Ie)ye();else if(!Q()){let Re=N>=0?v.near:v;K.cx=Re.cx,K.cy=Re.cy}},choose(ne){N=ne?it.findIndex(re=>re.id===ne):-1,ee=-1/0,V.set(0,0),t.matches&&ye()},settle:ye,war(ne){R=it.findIndex(He=>He.id===ne.offensive.city);let re=ne.date,Ie=re/36e5%24,Re=(re-Date.UTC(new Date(re).getUTCFullYear(),0,0))/864e5;s.uSun.value.set(...ws(23.44*Math.sin(2*Math.PI*(284+Re)/365),(12-Ie)*15)),ne.cities.forEach((He,Ge)=>{b[Ge*2+1]=He.state==="fallen"?0:1});let I=[...b].join();I!==B&&(B=I,T.geometry.attributes.aOne.needsUpdate=!0),ne.cities.forEach((He,Ge)=>He.fronts.forEach((Xe,ae)=>{s.uReach.value.set(He.state==="fallen"?[0,0]:[Xe.state==="lost"?2.6:2.6+Xe.hold*.05,Xe.state==="held"?0:1.5],(Ge*3+ae)*2)})),dt(ne)},frame(ne,re){Se=ne;let Ie=!Q(),Re=1-Math.exp(-re*3.2),I=N>=0?v.near:v;if(!ie&&V.lengthSq()>1&&(ge(V.x*re,V.y*re),V.multiplyScalar(Math.exp(-re*2.6))),Ie&&(X.slerp(Oe(),Re),H=N>=0?jh:1),K.zoom+=(H-K.zoom)*(Ie?Re:1-Math.exp(-re*12)),K.cx+=(I.cx-K.cx)*Re,K.cy+=(I.cy-K.cy)*Re,s.uR.value.setFromMatrix4(W.makeRotationFromQuaternion(X)),s.uC.value.set(K.cx,K.cy),s.uS.value=v.r*K.zoom,s.uT.value=ne/1e3%5040,pn(ne%864e5),d.visible=R>=0,R>=0){let Ge=Pt[R],Xe=Pa(Wi([0,1,0],Ge));s.uHot.value.set(...Ge,Math.cos(It(R))),s.uEast.value.set(...Xe),s.uNorth.value.set(...Wi(Ge,Xe))}else s.uHot.value.w=2;r?.render(A,a),ke.set(0,0,1).applyQuaternion(Y.copy(X).invert());let He={lat:Math.asin(ke.y)/vt,lon:Math.atan2(ke.x,ke.z)/vt,zoom:K.zoom};e.moved(it.map((Ge,Xe)=>gt(Xe)),He)}}}var ru={serif:" !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~·–’−　。〇「」一七三上下东个中久九事二五亚交产京亮人今付们伦保入八公六关再军出到刻前势北区十千南危厂去参口句后四回圣在地场城堡堤塔天夺套存它守定对局岸巢工已巴市常年幸库度座建开强归录彼往得我战投报掉收攻敦数方日早是昵月有末条来果架枷案档械次欧此每比没沦河洲活海游湾灭灯点热熄牧犬球生用画登百的看着知砧票秒称第算类约纪纽线练结美联芯街西训记设试账返还这进远连选造道邦郊重铁闭陷隼静面马驮高黎默，：",bytes:{serif:43624,cond500:7668,cond700:7832}};var Da={"anvil.cn":"data:image/webp;base64,UklGRqIDAABXRUJQVlA4WAoAAAAQAAAANwEAVwAAVlA4TIQDAAAvN8EVECcQEQKBFG52EQb1atvzts2TjwFMuwNESAdoxAzQRtf+O0kkQYEicNx/Ef13IElS26zkbGzCHbe3iA8kSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSd4Afp+2YZf3F1b5Znv+fdIu/8PHl1fV+T8q58cZbz/WpvD1Ze9Vzy/nu/2pdPeJ8UpDrdjptp2lXH+Wctu41jzPN+Z5+YNVRUqZ+kS5zjMAAIBN87ddNTXi0UEHjPU0TdM0TdM0TUfgAnDYR434q90Md0a6ffJ51ODoM8k0XdcWtthatTVHWNY/9Rb8nOd5nud5nueV1W587uie2BufdeMqk2odlYdVx1XN5lJKKeXhR61NWhc7LdZ+e3iP1wLIYm2Xl97dx33V7HUd3u+etAvqTTrch/bfeU1Ddqy1lPMAgJMV/dYJXuoBnzZ8HxeWObUPvG5aPDVOMC0CAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACM7cXYvjI2jG1eHRvGFyunaVox6yrHH0PJFcdozVM6pj9ZdJlmlaRbLKPx+1vr3Tor7BPlvV39WblDlz+zKFPDwuUgdWlJnXtAKaWUUkrZpOM5ErfzZ3Rbb/t1V7COVOWWXPrbjx6i9qqR10XfOBJLUPjVxRS/SD4bYfP60ShoL0FpM6h3waCb+FOVc5pE4V8V+ebt/M/ep2mrqt4T4ZpO3yL1baPVdO3Bvqfpz1ME+1szqjbU45TfoJiPgTXWP6so673TxieL7AifY3jY52Fjodv7U9ZYsPs4NNw+bfDJQT1aft7wXPgeVKw8lvD3kBs8two6Korxr7EwjAGhdmHPUxgHaRwWrrcH2W5Gz4Lf5SEpDIrRrrWOYSUCz15dMhjshvH/pajF9869sUXh2Mij47mrpghvt4HhwSGHgxoNX0jkuLCKnJ2y7FKelXFr6UvHobNhpbHG2laZQZ95eiNq4nenNPsQ9EuGWtaCKta2kQDH8rIyosvj2uA7K76sUx2CR0Ba8uYHlxzG25WarUouVtfdnzUtPVZkhnXWcp9e+xFANks8bbsHdiWQnxsFpJ9fe2u7mKLiCJ2q9s07DHaiQtPq5H0F7omqPGMHl7uzP8FM7/twXrhrZIv2Ck5HVeUp2ty0N+OAxl7KdV7WJcewJSs=","anvil.us":"data:image/webp;base64,UklGRmYDAABXRUJQVlA4WAoAAAAQAAAANwEAaQAAVlA4TEgDAAAvN0EaECcQEQKBFG52EYbs2rbqtlp2UkDk3AJsbgpIrBTw2v33JHyAIyROXj8R/Xfgto0jCdfr1CTjzHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICXWZIkPQIEcz1LCuvy8Kna5RgNH6ryGg2fcfIUDfq2kVJK5r3/KaUT2bSG9IE7gO8W1t5/39hfXLCLKsyzjX/med40xrjO8zzPpg67YJqmaZqml6pZ/bcLt7YFl5QbtGzSVvkDoNUMK9igu4tOPyxhlId+waE6cd81Em7V39ZuapelXcVq+Fx8LHvDbpS926PB35190yhLLpy7ktY3n6aDKVk3Kn1hPVTPAXBKKbWbvlNP9KToi0qEa4dIbTynlGzlXcNakiRJkiRJ0s5o9kXDTEqSJEmSNAiNpcDhxpskSZIkaexLK6a1di6cSzntjMEJ65Jt8Jj0ckmZwC4HQ1hfWYjsEi2R2P3zj5Tn7xvx2fywwrMlNouMZV0TDfX0wfjx9sr1aiyG1ZE8qAWR05SuizQSR0hr0jAd9IVlLoyJWeCV4+qwQoI5j0l1kX5wJiut/JU1oRFX7R2EsGLFcE7pKr1ex6KbEHa4re3DuXkuGe0HOiQ3zPSscRnkUU0TOq3VIbNuVfKy47XvVtnnmmfY6ye2SkvtXtbaOAe6Q8ltpci7yfORgolFkr3laXtuw6g6oGAGVRbcRpVvO235GTfAjujac4dRPdYZ8SfWeqEdx9ub5/bMqmV0ViQZr8siZXyc5upiAtYA8PzuJZBVXfv7sSQz2tHEN41FJAqGpv8JC5McDQ39HZCT8YGRdebQeA4Ls2fmJ8qSq/op0gobI2PJ20aDz423d3J+xIBXYM2HtEZVsBohhjNnevPvA2pXHmnUKQ6aCTBeAsiDr3TGTw0owXjENFfhhg3ZPHi16HEzta2w0fMhM8Rs84ymzzvyPo7hVgjhpnnex1LnnTmpxrnJig/N1iT/9EjavGvrRDNfWnZoNvo5cTmQ6f948m3raLx6rM9O+7ej/MXDwZfFqD/qkIjccWrZm2GppbH6nIkpnEZtwLW7/9gsWNuSL4O160ml4pE9yxnOAWLzaArq4N/t5NjyiaAOJQI=","anvil.ru":"data:image/webp;base64,UklGRm4EAABXRUJQVlA4WAoAAAAQAAAANwEAZQAAVlA4TFAEAAAvN0EZECcQEQKBFG52EYbs2Lbrttl+FCDYKcCiU4AjqIDEPP33BBG4oMEDTj4j+u9AktS42VIOX4liIVhW5AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADfkiT9AgAAAAAAAAAAAOZ6fEl1e57991/SsixvKaWUUkoppZQWqW1P4bVTGowkSZIkSZKkgulfPjQE746/V5IkSZIkSZIkSZIkSZKkMe3FcA454bcf/sqpOW5bbdq5Ixc0ft9u2wt3N/zTwDbGtbodMcOr2ac2YW7z63tm+No4pOrndgPUY3CKIe7YtDxSzcYqFvfQzKtq7ndt8IHAEH1ieXdEamcdmFWPQFRPKaVq7qdOl76l93Ke+Yc25lkPweuXQ0iyOtJM69quChxCkuGnNu6/4FxCUs8ACixCklGgbLAsy7Isy+fNIiQZUlUrDnRu8Nm+1g8zmuHDLxwf690naXPE992GzloeT79PJHvawzFG+9Ut6W8c5y3nnHPOkiTJE+l4pmqNCVh04EA2Cv0DQyyhdRfDnglbYH7aj19/N04xH663dVdv8tvTLmw+MJ54M+/+DKazdK9Qjeo9ygGOPsUu2/xThciTwleTBJwSroHqd0qIsoATwp8otTshfEUZyv86LKl/iICPPp8XrrnwjmNhJcmH2DjqrbpR+vm6UiUzXUMmm3POOeeG166GuFzXQPEwSO88VO+PvYqHgfztociXbGdndmyQ37ma/vKxcbi348VSS165EchhmseIifpUclAjZ/FUCQFP/6pLjteIaku1WuO7rIGqe7zYUcNpHe0jVJyPVtYad7g64dsE27DXbma1Wn+0+eAyTJZRvbOmduhjAvrxfKjmN0M77FGPvX3L+fMQyW8W8naQhrROCB+9wax04ADmM5VK+XbAkbna0DOW5VFUMU9r16kH+voAU33HuDA0YCHIcglrzGPrX3nMiIER8pwQfe6MB0Y8zqs95MPJ208d/fTtjB5h6jJm2e9svucRgk6i/YwpnsAF57QdLM2cEwK5cgyLnXLNqBK29pw5+cS7/hRzz7tHKByGQoLms+xenN6jbEQjW6jGnDUXt90odhaPrLld7Ssv6FLWLvHpJNHzRPRb40gDPt2EpM5p370E35ukdbS1YsA9najRGfeLaG2xhi96ut9lLXUXnTvQlwN3zAjvqN7RJHdlcN3e9EOVeXjq6KW7lO3SmU6Q7JKjtsLTXRgapbj067us2XeozQ9SbPs3MqCR9iVuQx59uhuEdX8lcsCayrrjNoZMzX1zwPtI3epPjWrwLtYbA5SNYFnwEkSC9srNizl+eFATNUJ1afTKhzeoHV3cp3KHaoXBclGofNaQOoB6LXWbcpWz6xnaa6VnedLE29OQOoBtVBsvupUU9uKW8feOqlF43IfGrLclt/2qc1sduW51kkGp5OO/FGGXlrhL99Klbm/jjryNwnvwy3PeOS16IziuS0f/vwo=","rain.cn":"data:image/webp;base64,UklGRowFAABXRUJQVlA4WAoAAAAQAAAANwEAiAAAVlA4TG0FAAAvNwEiECcQEQKBFG52EQbt2LblttHWEIAgOYAxAJtwACSF/HMC+O6Ac997dvdXRP8hSJIbt9mCD5mOzBPAgmAeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPdt27Zt27Zt27Z3AAAAAAAAAAAAAAAAAIBesW2+PM/l8XWL5GkquEaPP3N5+ozwZSqPt/D6ZTbXE/vibdviL06mJPzyUzvJlimUpKSt0Mfw+LWl5OfDSj3W4yxKQuW691WrLMYvSb6163EuJQlNNpOSlLKYREl6Vj2N7JcpZOBrjYxrxLMSukTDXkvkMExj31Xwe2NeC2Uqd804bEMbSoXuH5DZSWXcklr12nEgQfx20BKdeh2sRC9DlVTIkFDq/oFKamREB0NqmAZ80hqmwf5Mrl6H0/lqwzTKR1UymZvEocFRHO5YVLxlLmwgFVId7eZT8r2bP5uWA/mtAK8juWi/HQ9tSiz5UiFDvTW/p2fJY6nXCpY8iknXy4B8Skvhxyqcnqgp/GCRD09UkcrBArt6N2gZT+Txj8nJSDa9xBuam/wQN2z5vq7ruq7ruq7rh5zzlQRnlJ9cPkOHQC4l8Q+V4r6k9J+e81U4uSLS0ckSruAtGj6Ud1a653wirpbninpCWhA2Ot+Q3Ws+YXELCGmBnPvk+3oucFJB+vSK/9T3z/OKCtHfJK9JFUy2xDDpb5h1DCQuXs3+nzw2k+xYkftZI+rinGkTucZDcL6UbVS57VXMRSwZ3qOjFGUiZS0JSqajO4WcT/mV0GooqVgl5xPeKFLLUn+9MtaroyvRDp1esTxVxXpl9ihQLGKldwT36piY7Np/iN2T7zs/kIYSa6aFHzMRByV202JCiTVxLdUid8M56pjE7lGaHytxNWR3LQzmeJsl/SpWZ5ekIBzhObcFfoZMN4q3qbthUzpjZLcziyH3gHTNMRGmaqiplM4YmddyqF91JMW8luOtnZdH5zZr52hJ21dJBiqMw7Sv9bjZNHW7eLIO0ru4kSYjohyL/ZWrmQVvxhqE2rTJdF7X9VNkjFrOVY+bxafBV+NaRc5iM72aQRDdtVWp9fi0sKvHNrp2IzdW93U/l4e7U1oQaO4CwWnDHFoNVJHRoIIy0hnDC+VW6GoBynKaVtvpTSJeVVqUEmW5TQ2KEmg89PzB+v1elCRYjc67sgOXsetJOAqqc8mmdO3y5z/VHtAp5VefWPmx/O79tWKbyk3hm8l1HAawZLIvlJOLsVCwExRjLgXxjf7/wl/Pjj/MrNPHDofdaUls8/694HCoOmPpuO33TtFwlTpYH3cPenQIJ1JcB7sZ0CfsfK2D1WV7/K+GUdyddZNCHWl/iqEZceuPeNr57kf/2vifB28DKEV9d39VAU9fZNt/S43Sp1N7B6TgBWJSNueITwpxjHhusjzl+vrTtnqvq61BDt5+QW4un1lYxMjW8VjcKZ18MbmBL1ycLMFfpgY/+GprcG7n7KHSBLD9d7Q+y55TCeelaRXeWO6LXohjxFOeSLKvS3ZDk1EgAewYPFRMBsn2lOxwJ0y1GNl/WfQY8j7O1CSmY6NuZYhUTLDC+zjCFTe7nWGJUH8WGRXz2GlPLu6iBKgwQpVVadcQ/sjEMS6zuMOElKLUgHA6Znvqbbnl0NYx5M6mPeGRlaJ0j9CLMLYgnKRHGwOYwTUxGf/x7GxLBIekyg5jBangua469rLSsMrZzQF1sw7cI1KF5wDcRewnDXgzt/1HYcuyeFmTy6MaT17VzQ5dNBXsqYHaY53OZIwyGmxna6rezphEUoR/VKUura1JFknY0fb4kKzqx3+bTJli4Xm8kzm3H0+ZPJUzJ5tSCYtPyVSX9y4Odr4nlUf6mAQA","rain.us":"data:image/webp;base64,UklGRgIFAABXRUJQVlA4WAoAAAAQAAAANwEAhwAAVlA4TOQEAAAvN8EhECcQEQKBFG52EYbESJIsO2l9DOAkDEAHBoBWBghY/31Ct7fT2z1z/CMi+g/BkeS4zWJhQibCmKvl7MkPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4Evvvffee++9995777333h8BAAAAAAAAAAAAAAAAAAAAJOZvNN9dA3+n+fbXh9/xfHMJ/IGml5trIJo/XcMiC3wBX/e+wO/L0+d+MA+v9Z+vjHsfmYfX4s9Xxq99wjz2X4OpXMD+yqsq+BJmrgf7v/YJr2H/RazK+9/lZ1axv/aqAngtOaPkyjMSeK3nzoq57IwIXssZSjVXm5FzUUOpw/5Sqzq44rMUXkuvqnBxy6zq4rqRncbFrTJj41ozBngtsaqTK8w4+b7SjAX7a4YBwuCgDqqaDFOVGRv2lyO1/13iayf2F6hTWeE19VcXyNcFr88ZOHmk4ofX1IslWNzozZhZlRI0oqTmD1I+PO37vu/7vu/7vu/0Ua/wf5wuguqf5kNWlTRl6Riri+Z05HW5IqcT5HQQdL6388OpmkJnyDkYw8YKnprzREutpg3yndG21qS7TKXzOFcIqpxJCnWCwYP5ThSUZz8siQWnQuodcMdaTuNh6InSz4TnWBxXG1i+Vmhz1TG/gdVeYwR/6nxE+kxl6KqocyWWNKp21SiskOdxPDGfdNXAFdDnmEwxn3JbASrr81+ugFT3HHhQhtycK3Ovew6MmYEOQT7d6M2SbtV5JcITtT4J0kxGjzkwsw56HpMl6lFnjOYFHEu0f7Ln4lEYPwlia38jkzPQmOfBzCkw5Sg0RvOo35yvVo5CY5SoRiI040rMpsteGbLXC2kPoQbwpaUMNYnBJrbWWmuttdZaa6219l3pX0zHdDRUbs2nejbmowSbmY5JKUF+eXjrCWkopXnrtgv1uDT1OevzbExLVuybzWek0TNwNjHkplEPnGnS3DQiotMtmFFG3veHbftq9PUyU4aqY3Kye1OJKUX3wqV9/NdKjhBn27Zt27Zt275x/sv5Z725tXlImSSZJn0432qaTcxHH4/WpzU/fypP2u+bhNx+IpsEZXmz9dSun8IdjcnDlbxtlP/kiiXzNKydIkVYzmg9hG0TK2WiMW63U6ApNyfiu6Ql5cRAZnYKZT0+0A3cRBcRlRAPemXsNN/z5GCzRT0qc8zU5oIrMXaavo5lwOS6TZZLwXaKj/6Y4OHqPlz9mnmpUROqOy6eoFKgoNz9GVGlgujjoXTyfDgFGnsGzKhVTleSImoaRHcW80IOJVPR6WXE5RGqvk1Wn+KXSrxRxqTRluq01bnEx60QKsBUy9jWq7g3k4A3RicHa8CIiqKhusQ0yjEVKFEzB1XXI3Ry2BcjKorG7UrELOrhlMDbKHPmGFFE9z0z7RR0L0d0TqlWRfa9M8BCSZVX4LiqvVDwnMuNg7d4AydRxcfo2GtMP645sZ2ZcVF7qS1stSYan9KTEsaiOig+6jeS+u9bi8daz9q30VHnq7WhTp7PZiiqg1TF87eek8hpW20gOm7VLIgs2P1GAcfxq4dfeAResha+2W0egQBfbtd6n6buHftzFm7krAj6fNEowY2dszLfRCoxudnn2ct4JzDF3eZRtoxK0AdEtAS/hqfHc+NU4k0bjHt5zHOTcp9sIPIsl9YA","rain.ru":"data:image/webp;base64,UklGRlQGAABXRUJQVlA4WAoAAAAQAAAANwEAigAAVlA4TDYGAAAvN4EiECcQEQKBFG52EYbs2rbjKLoMASDoAMAQAF2uAKD98s/Jlt6g+yT1b0T/HUiSFCkdeKII7DA9B/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4OURAAAAAAAAAAAAAAAAAAAAAAAAADDDOw/Ajzws6vZXHnDIfVHln8iLiNyXdKt1IiLytR7UNlZWDjHK24peG2U9jb/r25K+8mviz3paNfG0HNg1yyHMbxMXJ62oxtKsy9GqXllNq25ZEVGanLSUViNlHUR51oRK26X9bR0k7rB5XQCVAtahVT3df2s5YPaaaDk0QS3ntUNQj1O/ZpSZiTJQAhwwL7XHWg0Q1IJqbEN3WqIMlRBBzVpDK+upcezwOe0yYpkxNtRbHId5Oa89D2Y9rdru/MREydH9s7VKL9PWsIhp0hqe7l9QjR2nmZHEqbp/nreTynx+J1n3z8PjSWU2sIlpsmq+7p+lOqt8zlRSdP88n0n6vcSLUEoppZRSSimllFL6WGmOBsp2O/pGQSljmt/7QZnhnsq3Y+iXpKs/WvPErAlJMnt/cWDVSlo1g9mQz0RwJpjyu4N6ooxLT1Gww7a1bdu2bdu2bTU023RA5KvpxX3bjnMIJAee/LB/vpYU+76Z/UsUL4v6+v5lSFwrhlQSGn9NxNULA7SS4PCRUZMSEfCC9RnGBtdkqFRh4162Cl7JcPiScLc1NLEk2LdUP7zBy81Xg0w7MuGBiSp7t8haGdnIHSF+QY2AjOyzhMG1wNkfGeGOHJ8hY4TYCjt4RPZYBtA99Ng4ueQvIH7gnusk50tBQqqZyuX5keOMPPiAH+7QzCkhGqLpnb+wc+JHNKU/QDIgJ0RO86ZoIY6eKU4K0Ryk14zPfmz7ftoWHciKH43gTX3c5PN1OxjZw4zGKa12Tem+FRUa6kXSHeeTPSGrNjrEQoZuJanVkGR/3HZuRjgnX5RFR60m4CJHsaagcUP4SEmz5dD49SwDKXxE0/kjhF7PxR7nk/gjKVa07092knoasMjITeGk4WXfdz3JVxdUGOqa79xHP0mdFU5v+qyTdHVqlSHfUc9r0a5JQyOGeihX9zWd+ErxQQ2PGFyza9JgX+p60srwgDwGOsVDSSzPZbftCUlDnU6L376tQdlG1NkTHW49iF6KGYlPhcm95omm8MqZC5fo2rCW+IDIiAiXoq2ZGuHSfagxy49s5AY0RUREREREREREREREREREREQ88JMvpsZfGC6ZXBBSs9MGJzoc55gJ47yQ/+3bmSJw2iqXiTL81zI3p3g0vqC2V3OnrLppQYpxDI5sjnzwHfXtVIILeYj4KKM2lb9tpk11nkbGor7c/C3A71Jg69SqaX+WAjMK1yzL91VReINyhq4WAsshXpHpY1k+VPr3Y7Kuuv7xAp6tRcpkorOPCsYjd7eIn6Fw59kFf87PcagormEwck0TH651EAVT1/sgByB9uN3KgNfR905UYuqxNruzTnDBtUgb/amhHTt/j885hh6LLgBvDflQJxWYS1xDL3HX9rjG0JFoiGTrvMvpQy3yjDv9Te24nEmWuuetawwlFmB0Lqc7wdrljqmpI7jEDagrHdFK4YMDwcCsvQqqZWwrk7AGapk5KKsa2ndScmJHW4Nne8ORWXMVuNfGMuVDYhkc3Hm9vfWktZLt6sXSF/FEgOVftH12dLD6YGgY5+BC6ieM/ohzT7rOWHGuUJuMGvGTrsGFGOXsTBBO5pK8H1zrXH2xQ8okUnMNLiRgPtSYvfB+JGfflee0xmGnEZxxxIYRkgkfynjwYguRLSJdyecmavJp7dhpoyjOOALkUScqIGABmExjLZrIma3Rztd5E6WTIgG0BN2fKk8/euLbA81EBWTi6ounjBxR0Qwy3vFKf9U0gwtE+gNoVn8g1+We1xrgvzjcVROU/lbsbOjV71XwzlbytgO5BNJKhSsTETRkE7Br/jnnoYY4iOWMQ6fHPDuhRVUuWgQtKfbS8vlHtfwNCOZfgph7jnrthMrRwY2FxpHPYf7+xbCjnOvYuUHG3zhjTmZzbHGkQ8Tt4P2pauc9vHPnTPZ2CCfpbDZ7R3dELjhnSmNNZJ8KjKxs56iGbn6P3wA=","owl.cn":"data:image/webp;base64,UklGRp4EAABXRUJQVlA4WAoAAAAQAAAANwEAZAAAVlA4TH8EAAAvNwEZECcQEQKBFG52EYb02nrjNnpZCoicKWBMp4CJmQI29N8TRHARAWpm/kX0H4IkyW2bVQKMYBzCRfADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwnrN8pAcA4GwgIiLycVJ4+S6fzEm9v0Tkmf9RPJ0Wvg3OqtlP6eu08oWt/jor6G/JLLEvPi7zh/rHiKM1RItuCofarvmH2eS9PUyfRnHL/zbS/7JNEscm5aDGfJq8j9pUzofqJ7bpwwwG9OBS2731NddNszbtjehH8mOdesRnR5jW/ufr3li82/ZQnR8zjKsZ0PxUNfKB1s5L11o75dZmEJ3U/NrxGP5ml66Veq0pcKhtJzSonmy6a63g7aK7bHZtk29O9iXafxKRzuQYzT4nnZ0ptW3ezHCylPiXlXxhoo0pKFO9XZWqscm5pSPT81Xn72Wk/kh1H2nbD/cAIWZytpTuOj0DGy3nlIz4yI1jYeftZU+5olrtuiPlrvUJsud7eKBlDe+5dV6bpFv1YmhALmVXJa3iWE3J+dXqtZcs/aWcc855+DyYSR2bremc6l3LqnVqSnRDU2M77+vSnIDB41mv7bbptq9rD2EuB22W9cd0FRERERERERERkYPvlly0W3EME8uq1dj3dWufmJV5MPvAAx0rU0b48vU+ZVt3y/TM7/tWT1OLMBVyvhisfTE6y+EyZU/9dfpqEmZZagh8d0lJKd01c8TLdemXjfOYHAAv/WkuJB9Cv+zQOZaD78OC9GN7KLVnVlH1ryrrq9LVcYvWVEXBXBiGPqR2ttWcqLNzGEW8qj/10AYTERERCTtBDVV+siGxUMrB1OnwqPibarpC+7NC/ZopzTRcK2a/UH0HjWy0h3hsVr0BDkacmruL7KG3zUG3Xuno/ajzZqqyWOyG8Ny0a1c/zDt3yzCEzhgmVLGGzRJ/KTG9tqQzvq+TYPK6OF31xTpjzuCjjuhBNaGEhJaTPwN6+qA7cwhjelj01DhHUp/N2r0f80Gv3rv1QTt/VqsxWUVcLDVdRYycCvAJu79DXOqIqldoyO+fMOUTLvo5r5Q6oIOmVEsNcUEqrP7s8tcB90/UVIxWp5Aa96XFPHmz7s8dVxFj8gQbaknp9Uw0ikbspaFGDXQ72WcWVWgXigbDxMv788p1psYVEG8BGdUUsdlfDwHiwjH72hHlip+GgSN2YGD+7UMAxh/w/S7ypqHIEHc6GrGPsLzM26qrDs9217DrCaHyNFSWfQkzNoP7JWhtIvxp27YV0Qr1Wkl3TeZdLl+6ijB7v8kfxQ19SyU22+AWIRDpok59eeg8YPziVmEZ93j7wk3TaFzraeyeiLi5aZBtwkKiFpV/IRwOtmlHNevxg+vTJ236t8owyEk3ZpP4Qb10KRyzSU181xHe5tOcK/ee8FVmbcjvlLAEX1nzwZC/MOJceM5pv507w25d+QmR/xaEjhy5OzoCx2eKWZH2+6+LPwE32lYfmgnxKFcAO797rTVtwdp6R1GbbWc/hLzGo2k78w/aFgA=","owl.us":"data:image/webp;base64,UklGRvYEAABXRUJQVlA4WAoAAAAQAAAANwEAewAAVlA4TNcEAAAvN8EeECcQEQKBFG52EYb0anvrtnlzGSCyM0BDd4DWygAXYf+dSJEEBYDq9UdE/yFKtlq3uePUL1mWZAQXJPUDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4eWxL8OMKZ/PbntsifMnjWaDXEN/bImzyfhboNYSs67qmC99EXs8GnyIiIiJPHyJPQaRzWR6i4KPF6ybyEOFK3cbXZVmWCJVofqUAWeK9q/C2iYiIiLTt/H5zv9Hgh8izb/l/iojIwMFjCGSBL+fe3310c05YF33P1bsvD27O/TqrrBp7rt76eXznKwR1yfdco8L3T1P6kusJoVE4e67B0KlOhH0xlGERol9n8nNC6BWesIhy7qxXDyBAMxfuExcBLFzNfXxV4Hhel14l7+vFsiaZWGj21pljrIPHvaNMj6wFtmVTYaj20r+1pi5zTE1Htz3v5WrCC60kof38XRnaGrF6sO04lrne1+39lpIJz69lqPMJ85WG3u782/a8d8eQFu4+1y0tpXHGK1OJZu2x3FveXTsGtqm7GsZEiN/u697P+q1zu5S3qIqircfbvSnd7dHHhnRZirEDl9bskgy0Tm6c6r36gw9+9L2rVn18zFQaR9OiuRz9UuSHfd3OHsNw1VjLW0rr2mueQW3gkbqnV8O461Vl2p6X+0BbnN1Pzg23Ry5uD+bWrRvmiGoyFbE1ZwU5PBTkSPPaPV0+pfxB4hwDlvwAJ7JSqt7cTLGIlRLTbh1wrB5MCXIJdHgf/WxCG8cuKfroWGxCS13cO+fwUGN5SjTGLtX1kFLVrn4N+ik2BjRlEtFK7+jTBxzmw6l7AcmS0LrDFSWv9+LSdw5vulUY1X+q1H2UGy7+nKaajaDa1mxOR1weFS/WWj/Xfkw4bNE3W2poVTcR9qG1LQ4a/paJ5YHmrmTDdV/HXO2h87uFL3nPUqp21aIvCgXyD45mNunTFGnTJF+3XaVTFovk6KA7f6aFJWm3dPKzJzSNKY9vTgk30ZyMAWJmSoEOi4xVixnykV0+zBJW5jDkdmRXEubLRkdBrprb1G+vdkM+8202nlJFDU8JDbWZFBaqdGaEV6XeNvRqv59Mt+pmXOdLMQ+ieA6hN3ePsKjTEzi4TJGzJ+8dHezxlhsf7+VhyPQN7ie7d23dggHrN2POShDz4LcY288ixZchS6MJsf/ey/u8LDYkdUIzWXw3u1DifPtDLsjAy2Y0kxZOeHtxutTFG7cM+szmMZVAgVVcMQ88lQlpJ/Wb1EjajX+PqdzwRPpI3H1W/m8zD8ZEZUSPYfiG3APmYT3GM5dnEmmIJ4c+wxtIv3zSPUc+J93bRTXmfMYqqjHdM7NHQ9UBbLfzE9gfDR2cwitm9YHzBLfToDwDU2vKuoX56Jj5CPzp5LX1J0qchlodnP1yQo9VuzNCf2K1L/FZq9l0UbPLK8+iTBuKiyCTXU8J3ZnAIRFnkWLIgbN6NVuYh7bIcNexEfWqd157pKideR4Rzqayno9RphDHtUe+UaEpbKWfl/JnCssxkuVzPhjWzkntei/RbYfa1pQun806ibKYY/d9nKDNrPZee1Z/8oagLdq31GF+ZQniQg1/y3bYK+2LJOwQaglVqfD40vJdvjpligp3CvJfNsq/HvmnBAAA","owl.ru":"data:image/webp;base64,UklGRvIFAABXRUJQVlA4WAoAAAAQAAAANwEAjQAAVlA4TNQFAAAvN0EjECcQEQKBFG52EYb02nrjNvqyFGA5U0BMp4DEnAIWsf+eKGEjCWC2PxH9dyjZNuTcks3IRHiet/oAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACwlVrLBgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA8sdna6219pLVg5a3jPCz8bJtTxkMw2XbSim17q211lprrbXWWhNG53uttZSyHaPk/v+fI/CotdZKh8E+ErUO9qnW9QN0u5VjMvggGKeCTMY5HWQ+pC49S4N4dulWSun9IxPLBvS+eHKMY03G4HrQxUhXQ9zkR2NTwcZ8CrN8V0ZPaZjCgvyS31xjlSlvNcLLCd9+sUV6zWhDegUnqntGOKiK87enRMA+nOtx55XpgDCLB68sW7k+JQLai4fMxhIB68ZX3+qF30gEwiZwe+xEjryVRKBIKnX/AC7Pc+B882ew6Sl/ffjIDikpeP8vwQWdw6BGwKSdXLC39vEkYrFZx5uQ2VUmJvRzvW7RgygQTN93VqjgyrHSwMIEAW/3J2Pxi/0nrHzxKaTQtgzLx/a4gecy1WouWRJfSO+9shfRRrnIhOcYVEsXbOAzrUo2uLWBsw1ppklfBJl0Bo9tZMPavdsQ5kjBziHpwNVmib5fu2F+zN2g4Fao6cZfjWqf1253P23CA1PMrF7SMpb3o/WGfGZxEe3z4vwpBNYnT2UqIiTC8vP9UrlxtG+VknmeiwyldP+Hxch/PwxaFkidWEpBspmF/8+rfNNnVai5lT6jhskjBNZESHzMg1FZt52JdGrjA2+Xrc+t7kOScUw3kztdUBBZzAePkjYX7elwbVE30L0QAhN2x/4rNo+b1IPFjmPe+YN5ij8mmfmsvi3u7ZP2b7NfcGFNk74/7N1SCUdxyDCWr3ZqqZ4j0kD3uFvY97TCZGrSVysW3Ffik8ZQgMP7aC/WP/48AsUby/2Wb/aag4YF2n6ySwuz3shS0j6Go1sK9Vu3G6m3V+E3HnV/0T6vKJY5pqoAd8tpK9Nw36NGZAaUf/cthvXknOhnvFPn9wgG/PQXM/RhpsqLyIi+Xy+dgsSa87u7jdFIHtH5bd7HQClNlEEU8VliBk+DtOIQRmb4JG04u+RqokvMJT7NYKtauyIsdqGGj9LuExLL16iGqbMmnB6SXXEJ+6wbkzbYZ62laJFS1IxOkMEgMOrRiA02rdGgkMiwftDpMRpsIsuANu4Y1r2SfFbljpG6cC/ks8bxR+wR4V4s4tRz5DqVqC0TYVf5Y0BlBv3fqlf81i2R2sT9b8iCGqLOqOzN4PhGwSsmcU2si7gok6gza8rJ1KktbfpkXOgc37hJptHS9p1UWqqGlYgb+LbPuELUpjDvJKPTJix7VfgJe120oTAK3i0tA8s91F8gSzVZXDEG+Ro4fsxXHn6ssiVDS/3h/7oUBGrR2HThR9/A4zArk+xg4Pjq+0DMasr6CvVbUtCsXQlX9YAYj2maroHjx5HINJ+47bOF48sMNUazM5Z3mi09mLGKRCYNmKMMHD+aReh0P9g/W4Qf2STvV0lXwy/shpUBjh9IsB+wMI5cicVNrSYCg89SUJpC3GM4KkiJe4ih0EmRPhMCVerdntTrXwozJCNPDue6+RbDtq07StbmnfnfvnPC5ETnuFblOWkxES3ei8KcwkkYa+Nn02hjVIcTaxNFRVkY55pAmxE/aJCqVRf8O4CmhoP7t/etixEL6DnzEFvXLaquvSgOcgQeeWyYQf1nq0PmI1Rn1IqmlKw/LagHiXoWHl2c8kIi7XzdzldamxQM3ONxpUNV1m+o4ynhQZWZidmAgeXeGZn0IbmukESZWOknN6RUhNz6xEo/8CKlsuZIgjBKg5Cxm1E503PIuWq5FHI0luNTVdbFf8pnXmSF5QfReNUEeSp9TmBHMuaEKVn+gUU0Imb246IygZgFEv0QPDMTTeLoSkMGrnDmYAqQUsXcnmu4NiXxSFYOM0cA"};var Ts=(()=>{try{return{...history.state?.ls}}catch{return{}}})(),zt=(n,e)=>{if(e===void 0)try{return localStorage.getItem(n)??Ts[n]??null}catch{return Ts[n]??null}try{localStorage.setItem(n,e),delete Ts[n]}catch{Ts[n]=String(e)}try{Ts[n]!==history.state?.ls?.[n]&&history.replaceState({...history.state,ls:Ts},"")}catch{}},E0=()=>{try{return localStorage.setItem("ls.try","1"),localStorage.removeItem("ls.try"),!0}catch{return!1}},E=(n,e={},...t)=>{let i=document.createElement(n);for(let[s,r]of Object.entries(e))r===void 0||r===!1||r===null||(s==="class"?i.className=r:s.startsWith("on")?i.addEventListener(s.slice(2),r):s==="style"?i.style.cssText=r:i.setAttribute(s,r===!0?"":r));return i.append(...t.flat(9).filter(s=>s!=null&&s!==!1&&s!=="")),i},Ct=(n,e,...t)=>E("button",{type:"button",class:n,onclick:e},...t),sn=(n,e)=>{(n.firstChild?.nodeType===3&&n.childNodes.length===1?n.firstChild.data!==e:n.textContent!==e)&&(n.textContent=e)},T0=(n,e)=>{let t=JSON.stringify(e);if(n.dataset.is===t)return;n.dataset.is=t;let i=[E("span")];for(let s of e)s.b?i.at(-1).append(E("b",{},s.b)):s.split(" · ").forEach((r,A)=>{A&&(i.at(-1).append(" ·"),i.push(" ",E("span"))),i.at(-1).append(r)});n.replaceChildren(...i)},jt=document.getElementById("page"),Ia=document.getElementById("globe"),uu=new URLSearchParams(location.search),Sl=["cn","us","ru"],P0=2400,An=[uu.get("lang"),zt("ls.lang"),navigator.language].find(Boolean).toLowerCase().startsWith("zh")?"zh":"en",q=Pr[An],_t="",Bt=null,Xi=null,ct=null,rn=0,Na=0,Qt={name:zt("ls.name")??"",arsenal:Sl.includes(zt("ls.arsenal"))?zt("ls.arsenal"):Sl[0]},kn={...Qt},ei=!1,du=n=>"index.html?"+new URLSearchParams({from:"portal",city:n,arsenal:Qt.arsenal,lang:An,name:Qt.name||q.unnamed}),Au=()=>zt("ls.trained")==="1",C0=n=>"forge.html?"+new URLSearchParams({city:n}),lt={held:!1,at:0,shift:0,now:()=>lt.held?lt.at:Date.now()+lt.shift},Pe={},$t=(n,e="")=>n?E("span",{class:"en "+e},n):null,R0=n=>[E("span",{class:"zh"},n[0]),$t(n[1])],fu=(n,e="")=>E("div",{class:`seal ${e} ${n==="held"?"ok":n==="fallen"?"off":""} ${n==="building"?"tall":""}`,role:"img","aria-label":q.seal[n][1]},q.seal[n][0]),pu=(n,e)=>n.match(new RegExp(`[^${e}]*[${e}]|[^${e}]+`,"g"))??[n],vr=n=>q.city[n][0],D0=n=>it.find(e=>e.id===n).no,Tl=(n,e="",t=null)=>E("div",{class:"lamps "+e,role:"group"},it.filter(i=>!t||i.fed===t).map((i,s,r)=>E(n?"button":"span",{class:(r[s-1]?.fed!==i.fed?"s ":"")+(r[s+1]?.fed!==i.fed?"e":""),...n?{type:"button","data-lamp":i.id,"aria-label":`${i.no} ${vr(i.id)}`,onclick:()=>bi(i.id)}:{"data-lamp":i.id}},E("i"),E("b",{},i.no)))),I0={cn:"M5 3h4l1.125 3h-6.25zM3.125 8h7.75L12 11H2z",us:"M2 4h6v6H2zM10 4h2v6h-2z",ru:"M6 2.1A5 5 0 0 0 6 11.9zM8 2.1A5 5 0 0 1 8 11.9z"},Pl=(n,e="")=>{let t=E("span",{class:"mark "+e,role:"img","aria-label":q.arsenal[n].name,"data-mark":n});return t.innerHTML=`<svg viewBox="0 0 14 14" aria-hidden="true"><path class="rim" fill-rule="evenodd" d="M0 0h14v14H0zM1 1v12h12V1z"/><path d="${I0[n]}"/></svg>`,t},mu=n=>[Pl(n),E("span",{},q.arsenal[n].name.split(/(?= Federation)/).map((e,t)=>t?E("i",{},e):e))],L0=(n="")=>E("span",{class:"plate "+n,"aria-hidden":"true"},"8"),gu=(n,...e)=>E("a",{class:n,"data-way":"train",href:du("block8"),onclick:()=>{zt("ls.trained","1"),zt("ls.intro","1")}},...e),N0=(...n)=>E("header",{class:"top"},E("div",{class:"brand"},E("span",{class:"zh"},q.title),$t(q.latin)),...n),_u=()=>E("div",{class:"langs"},["zh","en"].map((n,e)=>[e?E("i",{},"/"):null,Ct(n===An?"on":"",()=>Cl(n),n==="zh"?"中":"EN")]));function U0(){let n=i=>{let[s,r]=q.stats[i];return E("div",{class:"stat "+i},E("div",{class:"lab"},E("i"),E("span",{class:"zh"},s),$t(r),i==="fallen"?null:E("small",{class:"trial"},q.sample)),E("div",{class:"val"},Pe["n_"+i]=E("span",{class:"num"}),Pe["u_"+i]=E("span",{class:"unit"})),Pe["s_"+i]=E("div",{class:"sub"}),i==="alive"?E("div",{class:"relit"},Pe.relit=E("span",{class:"num"}),E("span",{class:"zh"},q.relit[0]),$t(q.relit[1]),Pe.today=E("span",{class:"up"})):null)},e=q.day(812),t=E("section",{id:"home",class:"screen"},N0(E("i",{class:"rule"}),E("div",{class:"day"},E("span",{class:"d0"},e[0]),Pe.day=E("span",{class:"num"}),E("span",{class:"d1"},e[2]),Pe.stamp=E("span",{class:"en stamp"})),Tl(!0,"nav"),E("i",{class:"rule"}),E("nav",{class:"tools"},Ct("",()=>qt("archive"),q.nav.archive),Ct("",()=>qt("arsenal"),q.nav.arsenal),Ct("",()=>qt("foes"),q.nav.foes),_u())),E("div",{class:"stage"}),E("div",{class:"panel"},gu("drill"+(Au()?"":" first"),L0(),E("span",{class:"what"},E("span",{class:"n"},E("span",{class:"zh"},`${q.train.head} · ${q.train.block}`),$t(q.train.en)),E("span",{class:"tell"},pu(q.train.line,"，").map(i=>E("span",{},i))),E("b",{},Au()?q.train.again:q.train.first))),E("div",{class:"stats"},["fallen","alive","fighting","forging"].map(n)),E("div",{class:"feed"},Pe.fold=E("button",{type:"button",class:"head","aria-expanded":String(ei),onclick:()=>{ei=!ei,t.classList.toggle("unfolded",ei),Pe.fold.setAttribute("aria-expanded",String(ei)),sn(Pe.more,ei?q.feed.less:q.feed.more),ei&&Rl.matches&&Pe.fold.scrollIntoView({block:"start"})}},E("span",{class:"zh"},q.feed.head),$t(q.feed.en),Pe.issue=E("span",{class:"no"}),Pe.more=E("span",{class:"more"},ei?q.feed.less:q.feed.more)),Pe.feed=E("div",{class:"list"})),E("div",{class:"oath"},E("p",{},q.oath[0]),E("p",{},q.oath[1]),E("p",{class:"lamp"},q.oath[2]),E("span",{class:"en"},q.oath[3])),Ct("me",()=>{kn={...Qt},qt("login")},Pl(Qt.arsenal),E("span",{class:"who"},E("span",{class:"n"},Qt.name||q.unnamed),E("span",{class:"r"},q.me(Qt.name,q.arsenal[Qt.arsenal].name)))),Pe.card=E("article",{class:"card",hidden:!0}),Pe.entry=E("div",{class:"entry",hidden:!0})),Pe.nogl=E("div",{class:"nogl",role:"status",hidden:!vn.lost},E("span",{class:"zh"},q.nogl[0]),E("p",{},q.nogl[1])),Pe.hint=E("div",{class:"hint"},q.hint),Pe.coord=E("div",{class:"coord en"}),E("div",{class:"demo"},q.demo),E("footer",{class:"alert"},E("div",{class:"now"},E("div",{class:"stripe"}),E("span",{class:"zh"},q.offensive.head),$t(q.offensive.en),Pe.target=E("span",{class:"city"}),Pe.count=E("span",{class:"num"}),E("span",{class:"left"},q.offensive.left),Pe.go=Ct("go",()=>bi(ct.offensive.city),q.offensive.go),Pe.closed=E("span",{class:"closed"},q.offensive.closed)),E("div",{class:"calm"},E("span",{class:"zh"},q.offensive.quiet),Pe.past=E("span",{class:"left"}))));return t.classList.toggle("unfolded",ei),t.classList.toggle("close",La),t}function au(n){let e=n.unit&&q.unit[n.unit],t=q.report[n.kind]({...n,unit:e,front:n.front===void 0?"":q.fronts[n.city][n.front]});return E("div",{class:"it"+(n.bad?" bad":n.kind==="relit"?" lit":"")},E("span",{class:"t num"},Ds(n.at%864e5).slice(0,5)),Ct("c",()=>bi(n.city),vr(n.city)),E("p",{},t))}function xu(n){Su=bu();let e=document.activeElement?.dataset?.way,t=ct.cities.find(u=>u.id===n),i=it.findIndex(u=>u.id===n),s=q.city[n],r=ct.offensive.city===n,A=(u,h,...f)=>E("div",{class:"part "+u},E("div",{class:"k"},...h),...f),a=u=>E("div",{class:"bar"+(u<45?" low":"")},E("i",{style:`width:${u}%`}));Pe.card.replaceChildren(...[E("div",{class:"part who"},E("div",{class:"side"},q.card.side(i+1,t.no)),fu(t.state),E("h2",{class:"zh"+(s[0].length>10?" long":"")},s[0]),E("div",{class:"sub"},[s[1],s[2],q.arsenal[it[i].fed].name].filter(Boolean).map((u,h)=>E("span",{},h?"· ":"",u," ")),r?E("span",{},"· ",Pe.left=E("span",{class:"num"})):Pe.left=null),Ct("shut",()=>bi(null),q.nav.close)),q.level[n]?A("level",[E("span",{class:"zh"},q.level[n][0]),$t(q.level[n][1]),E("small",{class:"end"},q.card.level)],E("p",{},q.level[n][2])):null,A("silence",[E("span",{class:"zh"},q.card.silence[0]),$t(q.card.silence[1]),E("span",{class:"num"+(t.silence<45?" alarm":"")},String(t.silence)),E("small",{},"/ 100")],a(t.silence)),A("stock",[E("span",{class:"zh"},q.card.stock[0]),$t(q.card.stock[1]),E("small",{class:"end"},q.card.people(t.people))],Za.map(u=>ii.includes(u)?E("div",{class:"st"},E("b",{},q.unit[u][0],E("small",{},q.unit[u][1])),E("div",{class:"bar"+(t.stock[u]<30?" low":"")},E("i",{style:`width:${t.stock[u]}%`})),E("span",{class:"num"+(t.stock[u]<30?" alarm":"")},String(t.stock[u]))):E("div",{class:"st idle"},E("b",{},q.unit[u][0],E("small",{},q.unit[u][1])),E("i"),E("span",{},q.entry.idle)))),A("fronts",R0(q.card.fronts),E("div",{class:"fr"},t.fronts.map((u,h)=>E("div",{class:u.state},E("b",{},q.fronts[n][h]),E("span",{class:"num"},String(u.hold))," ",q.card.state[u.state]))))].filter(Boolean));let o=t.open?du(n):null,l=!ct.offensive.city,c=(u,h,f)=>{let g=[E("span",{class:"zh"},q.entry[u][0]),E("span",{class:"say"},$t(q.entry[u][1]),E("b",{},h))];return u==="forge"?E("a",{class:"btn work","data-way":u,href:f,onclick:()=>zt("ls.lang",An)},...g):u==="front"?E("button",{type:"button",class:"btn later","data-way":u,onclick:()=>Sr(u)},...g):f?E("a",{class:"btn on"+(r||l?" solid":""),"data-way":u,href:f},...g):E("button",{type:"button",class:"btn closed","data-way":u,disabled:!0},...g)};Pe.entry.replaceChildren(E("div",{class:"for"},q.entry.chosen,E("b",{},`${t.no} ${s[0]}`),q.entry.note(t.silence,r)),E("div",{class:"btns"},c("defend",o?q.level[n][0]:q.entry.closed,o),c("front",q.seal.building[1]),c("forge",q.entry.works,C0(n)))),e&&Pe.entry.querySelector(`[data-way=${e}]`)?.focus({preventScroll:!0}),vu()}function vu(){let n=Pe.card,e=()=>n.classList.toggle("end",n.scrollTop+n.clientHeight>n.scrollHeight-3);if(n.style.maxHeight="",!G0.matches||n.hidden)return;let t=20,i=n.clientHeight-t,s=n.getBoundingClientRect().top-n.scrollTop;if(n.scrollHeight>n.clientHeight+1){let r=[...n.querySelectorAll(".part > *")].map(A=>A.getBoundingClientRect().bottom-s+4).filter(A=>A<=i);r.length&&(n.style.maxHeight=Math.ceil(Math.max(...r))+t+"px")}n.onscroll=e,e()}function Sr(n){if(Xi?.remove(),Xi=null,!n)return;let e=document.activeElement,[t,i,s]=q.brief[n],r=()=>{Sr(null),e?.isConnected&&e.focus?.()},A=a=>E("p",{},An==="zh"?pu(a,"，。：").map(o=>E("span",{},o)):a);Xi=E("div",{class:"veil",onclick:a=>{a.target===Xi&&r()}},E("div",{class:"brief",role:"dialog","aria-modal":"true","aria-label":t},fu("building"),E("h2",{class:"zh"},t),$t(i),...s.map(A),Ct("pick",r,q.nav.close))),jt.append(Xi),Xi.querySelector(".pick").focus({preventScroll:!0})}function F0(){let n=rn>=q.intro.lines.length,e=()=>Mi(rn+1),t=zt("ls.intro")?Ct("pick big",()=>qt("globe"),q.intro.enter):[gu("pick big",q.train.go),E("p",{class:"after"},q.train.line),Ct("look",()=>{zt("ls.intro","1"),qt("globe")},q.intro.look)];return E("section",{id:"intro",class:"screen"+(n?" last":""),onclick:n?void 0:e},n?E("div",{class:"name"},E("h1",{class:"zh"},q.title),E("p",{class:"zh"},q.sub),t):[E("div",{class:"code en"},q.intro.code),E("div",{class:"say"},E("div",{class:"line"},q.intro.lines[rn]),An==="zh"?E("div",{class:"gloss en"},Zl[rn].replace(/\n/g," ")):null),E("button",{type:"button",class:"skip en",onclick:i=>{i.stopPropagation(),Mi(99)}},q.intro.skip),E("div",{class:"prog","aria-hidden":"true"},q.intro.lines.map((i,s)=>E("i",{class:s<=rn?"on":""})))])}function Mi(n){rn=Math.min(n,q.intro.lines.length),clearTimeout(Na),rn<q.intro.lines.length&&!lt.held&&(Na=setTimeout(()=>_t==="intro"&&Mi(rn+1),P0)),Si()}var O0=(n,e)=>E("div",{class:"arsenal"},Sl.map(t=>{let i=q.arsenal[t],s=n===t;return E("div",{class:"ar"+(s?" sel":""),"data-arsenal":t},E("div",{class:"head"},Pl(t,"big"),E("div",{class:"about"},E("h3",{},i.name),$t(i.en),Tl(!1,"own",t))),E("div",{class:"shapes","aria-hidden":"true"},["anvil","owl","rain"].map(r=>E("span",{},E("i",{style:`-webkit-mask-image:url(${Da[`${r}.${t}`]});mask-image:url(${Da[`${r}.${t}`]})`}),E("small",{},q.unit[r][0])))),E("div",{class:"edge"},E("b",{class:"zh"},i.line),E("small",{class:"trial"},q.arsenal.trial),E("p",{},i.rule)),E("button",{type:"button",class:"pick","aria-pressed":String(s),onclick:()=>e(t)},E("span",{class:"tab"},mu(t)),E("span",{class:"word"},s?q.arsenal.picked:q.arsenal.pick)))})),Fa=(n,e,t,i)=>E("section",{id:n,class:"screen sheet"},E("header",{class:"top"},Ct("back",()=>qt("globe"),q.nav.back),E("div",{class:"brand"},E("span",{class:"zh"},e),$t(t)),E("span",{class:"grow"}),_u()),E("div",{class:"scroll",tabindex:"-1"},i),n==="archive"?E("div",{class:"demo"},q.demo):null);function B0(){let n=E("input",{id:"nick",maxlength:"12",autocomplete:"off",spellcheck:"false",enterkeyhint:"done",placeholder:q.unnamed,"aria-label":q.login.name,oninput:t=>{kn.name=t.target.value},onkeydown:t=>{t.key==="Enter"&&!t.isComposing&&e()}});n.value=kn.name;let e=()=>{Qt={name:kn.name.trim(),arsenal:kn.arsenal},zt("ls.name",Qt.name),zt("ls.arsenal",Qt.arsenal),qt("globe")};return Fa("login",q.login.head,"",[E("div",{class:"sign"},E("label",{},E("span",{class:"zh"},q.login.name),n),E("span",{class:"zh ask"},q.login.pick),E("span",{class:"ask2"},q.arsenal.note)),O0(kn.arsenal,t=>{kn.arsenal=t,Si(!0)}),E("div",{class:"foot"},E("p",{class:"note"},E0()?q.login.note:q.login.shut),Ct("pick big",e,q.login.save))])}var Ps=0,ou={page:()=>jt,show:()=>Si(!0),h:E,button:Ct,en:$t,sheet:Fa,go:qt,fed:mu,shapes:Da,words:()=>[An,q],arsenal:n=>(n&&(Qt.arsenal=kn.arsenal=n,zt("ls.arsenal",n)),Qt.arsenal),seen:()=>zt("ls.seen"),ask:n=>uu.get(n),held:()=>lt.held},lu=n=>()=>{if(globalThis.LSDOSSIER)return LSDOSSIER.room(n,ou);if(!Ps){Ps=1;let e=()=>ou.show();document.body.append(E("script",{src:"portal-dossier.js",onload:e,onerror:()=>{Ps=-1,e()}}))}return Fa(n,q.nav[n],"",E("div",{class:"late",role:"status"},E("p",{},q.late[Ps<0?1:0]),Ps<0?Ct("pick",()=>{Ps=0,Si(!0)},q.late[2]):null))};function z0(){let n=q.archive,e=o=>()=>jt.querySelector("#"+o).scrollIntoView({block:"start"}),t=o=>E("div",{class:"lit"},o.map(l=>E("p",{},l))),i=n.chapters.map((o,l)=>E("article",{class:"chap",id:"ch"+(l+1)},E("div",{class:"no","aria-hidden":"true"},n.numeral(l+1)),E("div",{class:"yr en"},o.y),E("h2",{class:"zh"},o.t),o.p.map(c=>E("p",{},c)),o.lamps?Tl(!1,"wide"):null,o.tally?E("div",{class:"lit cold"},E("p",{},o.tally(ct.alive))):null,o.lit?t(o.lit):null)),s=(o,l,c)=>E("div",{class:"table "+c,role:"table"},o?E("div",{class:"tr th",role:"row"},E("span",{role:"columnheader"}),o.map(u=>E("span",{role:"columnheader"},u))):null,l.map(u=>E("div",{class:"tr",role:"row"},E("b",{role:"rowheader"},u[0]),u.slice(1).map((h,f)=>E("span",{role:"cell","data-col":o?.[f]},h))))),r=E("div",{class:"book"},i,E("div",{class:"elsewhere"},E("p",{},n.foes.line),Ct("pick",()=>qt("foes"),n.foes.go)),E("article",{class:"chap list",id:"six"},E("div",{class:"yr en"},n.cities.en),E("h2",{class:"zh"},n.cities.head),s(n.cities.cols,it.map(o=>[E("span",{},E("i",{},o.no),vr(o.id),E("small",{},q.city[o.id][2])),...n.cities.rows[o.id],q.arsenal[o.fed].name]),"c4")),E("article",{class:"chap list says",id:"words"},E("div",{class:"yr en"},n.sayings.en),E("h2",{class:"zh"},n.sayings.head),n.sayings.rows.map(o=>E("p",{class:"zh"},o)),Ct("pick",()=>{rn=0,qt("intro")},n.replay))),A=(o,l,c)=>Ct("",e(o),E("i",{},l),c),a=E("nav",{class:"index"},n.chapters.map((o,l)=>A("ch"+(l+1),n.numeral(l+1),o.t)),E("hr"),A("six","",n.cities.head),A("words","",n.sayings.head),E("hr"),Ct("",()=>{rn=0,qt("intro")},E("i"),n.replay));return Fa("archive",n.head,n.en,[a,r])}var yu={intro:F0,login:B0,globe:U0,arsenal:lu("arsenal"),foes:lu("foes"),archive:z0};function Si(n=!1){let e=n?jt.querySelector(".scroll")?.scrollTop??0:0;Sr(null);for(let i in Pe)delete Pe[i];let t=yu[_t]();!n&&_t!=="intro"&&t.classList.add("fresh"),_t!=="arsenal"&&_t!=="foes"&&globalThis.LSDOSSIER?.leave(),yr.hidden=_t!=="globe",document.body.dataset.screen=_t,jt.replaceChildren(t),_t==="globe"?(jt.append(yr),wl="",qi(),Mu()):e&&(t.querySelector(".scroll").scrollTop=e),wu(),_t==="globe"&&(Cs(),lt.held&&yi(!0)),Oa()}function qt(n){yu[n]&&(_t=n,clearTimeout(Na),n!=="globe"&&(Bt=null,vn.choose(null)),n==="intro"?Mi(rn):Si())}function bi(n){_t==="globe"&&(Bt=n&&it.some(e=>e.id===n)?n:null,Sr(null),vn.choose(Bt),vn.war(ct),Mu(),Cs(),lt.held&&yi(!0))}function Mu(){Pe.card.hidden=Pe.entry.hidden=!Bt,jt.querySelector("#home").classList.toggle("chosen",!!Bt),yr.classList.toggle("chosen",!!Bt),Bt&&xu(Bt),jt.querySelector(".panel").scrollTop=0,Eu()}function Cl(n){An=n,zt("ls.lang",n),q=Pr[n],document.documentElement.lang=q.html,document.title=q.page;let e=kn.name;Tu(),Si(!0),kn.name=e}var bl=null,wl="",Su="",bu=()=>JSON.stringify([Bt,ct.offensive.city===Bt,Qt.arsenal,An,ct.cities.find(n=>n.id===Bt)]),wu=()=>{for(let n of jt.querySelectorAll("[data-lamp]")){let e=ct.cities.find(t=>t.id===n.dataset.lamp);n.classList.toggle("hot",ct.offensive.city===e.id&&e.state!=="fallen"),n.classList.toggle("out",e.state==="fallen")}};function qi(){if(ct=Qa(lt.now()),bl&&(ct={...ct,offensive:{...ct.offensive,city:bl}}),vn.war(ct),_t!=="globe")return;let n=ct;sn(Pe.day,String(n.day)),sn(Pe.stamp,`${An==="zh"?q.dayShort(n.day)+" · ":""}${new Date(n.date).toISOString().slice(0,10)} · ${Ds(n.now%864e5)} ${q.utc}`),sn(Pe.issue,q.feed.no(n.day));for(let r of["fallen","alive","fighting","forging"])sn(Pe["n_"+r],bt(n[r])),sn(Pe["u_"+r],q.stats[r][2](n)),T0(Pe["s_"+r],q.stats[r][3](n));sn(Pe.relit,bt(n.relit.n)),sn(Pe.today,q.relit[2](n.relit.today));let e=[n.reports[0].id,n.tally.n,n.relit.n].join("|");if(e!==Pe.feed.dataset.is){Pe.feed.dataset.is=e;let r=[au({kind:"relit",...n.relit}),E("div",{class:"it it0"},E("span",{class:"t num"},"00:00"),E("span",{class:"c"},q.report.providence),E("p",{},q.report.tally(n.tally.n)))];n.relit.at<n.tally.at&&r.reverse(),Pe.feed.replaceChildren(...n.reports.map(au),...r)}let t=!!n.offensive.city,i=jt.querySelector("#home");t?sn(Pe.target,`${D0(n.offensive.city)} ${vr(n.offensive.city)}`):sn(Pe.past,q.offensive.last(vr(n.offensive.last),`${Ds(n.offensive.end%864e5).slice(0,5)} ${q.utc}`)),i.classList.contains("war")!==t&&(i.classList.toggle("war",t),Cs());let s=JSON.stringify([n.offensive.city,n.cities]);s!==wl&&(wl=s,wu(),Pu()),Bt&&bu()!==Su&&xu(Bt),Eu()}function Eu(){let n=Ds(ct.offensive.end-ct.now),e=ct.offensive.city;if(Pe.count&&sn(Pe.count,n),Pe.go){let t=!!e&&it.find(i=>i.id===e).open;Pe.go.hidden=!t||Bt===e,Pe.closed.hidden=t}Pe.left&&sn(Pe.left,q.card.left(n))}var yr=E("div",{id:"labels"}),k0={shanghai:[36,34,1],tokyo:[38,-18,1],newyork:[-38,-22,-1],paris:[-22,62,-1],london:[-52,-14,-1],petersburg:[-60,-70,1]},Mr=[];function Tu(){Mr=it.map(n=>{let[e,t,i]=k0[n.id],s=Math.hypot(e,t),r=`<svg viewBox="-80 -80 160 160"><polyline points="${e/s*12},${t/s*12} ${e},${t} ${e+i*14},${t}"/></svg>`,A=E("div",{class:"tag "+(i>0?"right":"left"),"data-tag":n.id,style:`--x:${e+i*14};--y:${t}`}),a=q.city[n.id],o=E("small",{class:"en"});return A.innerHTML=r,A.append(Ct("",()=>bi(n.id),E("span",{class:"row"},E("span",{class:"zh"},a[0]),E("i",{},n.no)),o)),yr.append(A),{e:A,silence:o,latin:a[1],shown:!0,reach:0,up:0,y:t,out:Math.max(0,e*i)+14}}),yr.replaceChildren(...Mr.map(n=>n.e)),ct&&Pu()}var Pu=()=>Mr.forEach((n,e)=>{let t=ct.cities[e];sn(n.silence,[n.latin,An==="zh"?t.silence:`${q.card.silence[0]} ${t.silence}`].filter(Boolean).join(" · ")),n.e.classList.toggle("hot",ct.offensive.city===t.id)}),cu="",La=!1;function H0(n,e){if(_t!=="globe")return;n.forEach((A,a)=>{let o=Mr[a],l=o.e.classList.contains("left"),c=A.z>.05&&A.x>Ot.left+(l?o.reach:0)&&A.x<Ot.right-(l?0:o.reach)&&A.y-o.up>Ot.top&&A.y<Ot.bottom;c!==o.shown&&(o.shown=c,o.e.classList.toggle("off",!c)),c&&(o.e.style.transform=`translate(${A.x.toFixed(2)}px,${(A.y+Ot.y).toFixed(2)}px)`)});let t=e.zoom>1.12;t!==La&&(La=t,jt.querySelector("#home")?.classList.toggle("close",La));let i=Math.round(Math.abs(e.lat)),s=Math.round(Math.abs(e.lon)),r=`${e.lat<0?"S":"N"} ${String(i).padStart(2,"0")}°  ${e.lon<0?"W":"E"} ${String(s).padStart(3,"0")}°`;(r!==cu||Pe.coord.textContent==="")&&(cu=r,sn(Pe.coord,r))}var vn=su(Ia,{pick:bi,moved:H0,lost:n=>{Pe.nogl&&(Pe.nogl.hidden=!n)}}),Ot={w:0,h:0,y:0,left:0,right:0,top:0,bottom:0},Rl=matchMedia("(max-width: 700px), (max-width: 899px) and (orientation: portrait)"),G0=matchMedia("(min-width: 701px) and (max-height: 560px)"),El="";function Cs(){document.documentElement.style.setProperty("--cell",14/(devicePixelRatio||1)+"px");let n=innerWidth,e=innerHeight,t=Rl.matches,i=parseFloat(getComputedStyle(document.documentElement).fontSize)/16,s=jt.querySelector(".stage"),r=[n,e,i,t,!!Bt,An,devicePixelRatio,_t==="globe",!!ct?.offensive.city].join();if(r===El)return;El=r;let A;if(t){let a=s?s.getBoundingClientRect():{top:96,height:Math.min(n,e*.44)},o=Math.min(n*.355,a.height*.41);Ia.style.top=a.top+"px",A={w:n,h:Math.round(a.height),cx:n/2-9,cy:a.height*.5,r:o},A.near={cx:n/2,cy:a.height*.62},Ot.left=0,Ot.right=n,Ot.y=a.top,Ot.top=6,Ot.bottom=a.height-6}else{let a=(g,y)=>jt.querySelector(g)?.getBoundingClientRect().height||y,o=a(".top",Math.max(44,64*i)),l=a(".alert",Math.max(44,56*i)),c=e-o-l,u=Math.min(326*i,c/2-52*i);Ia.style.top="0px",A={w:n,h:e,cx:n/2,cy:o+c/2-8*i,r:u},A.near={cx:n/2-55*i,cy:o+c*.44};let h=jt.querySelector(".stats")?.getBoundingClientRect(),f=jt.querySelector(Bt?".card":".feed")?.getBoundingClientRect();Ot.left=h?.right??0,Ot.right=f?.left??n,Ot.y=0,Ot.top=o+10,Ot.bottom=e-l-20}for(let a of Mr)a.reach=a.out*i*(t?.5:1)+(a.e.lastChild.offsetWidth||0),a.up=t?Math.max(0,14-a.y*i*.5):0;Ia.style.height=A.h+"px",Ot.w=n,Ot.h=e;for(let[a,o]of[["x",A.cx],["y",Ot.y+A.cy],["r",A.r]])document.documentElement.style.setProperty("--globe-"+a,o.toFixed(0)+"px");vn.layout(A,Math.min(2,devicePixelRatio||1)),lt.held&&yi(!0)}var Ua=0,xr=0,Dl=0,Il=()=>_t==="globe"&&!document.hidden&&!lt.held;function yi(n){n&&vn.settle(),vn.frame(lt.now(),0),Dl++}function Cu(n){if(Ua=0,!Il()){xr=0;return}Ua=requestAnimationFrame(Cu),vn.frame(lt.now(),xr?Math.min(.1,(n-xr)/1e3):.016),xr=n,Dl++}function Oa(){Il()&&!Ua&&(xr=0,Ua=requestAnimationFrame(Cu))}addEventListener("pageshow",n=>{if(!n.persisted)return;let e=zt("ls.lang");Pr[e]&&e!==An&&Cl(e),_t==="globe"?Si(!0):_t==="intro"&&zt("ls.intro")&&qt("globe")});document.addEventListener("visibilitychange",()=>{document.hidden||(qi(),Oa())});var hu=0,Ll=()=>{clearTimeout(hu),!lt.held&&(hu=setTimeout(()=>{document.hidden||qi(),Ll()},1e3-lt.now()%1e3+4))};addEventListener("resize",()=>{Cs(),Bt&&Pe.card&&vu(),Il()||yi(!0)});Rl.addEventListener("change",()=>{El="",Cs()});addEventListener("keydown",n=>{if(_t==="intro"){[" ","Enter","ArrowRight"].includes(n.key)&&rn<q.intro.lines.length&&!n.target.closest?.(".skip")?(n.preventDefault(),n.repeat||Mi(rn+1)):n.key==="Escape"&&Mi(99);return}n.key==="Escape"&&(Xi?Sr(null):_t==="globe"?bi(null):qt("globe"))});for(let n of["gesturestart","gesturechange","dblclick"])document.addEventListener(n,e=>{(n!=="dblclick"||!e.target.closest?.("input, .book"))&&e.preventDefault()},{passive:!1});document.documentElement.lang=q.html;document.title=q.page;ct=Qa(lt.now());Tu();_t=zt("ls.intro")?"globe":"intro";_t==="intro"?Mi(0):Si();Cs();vn.war(ct);qi();Ll();requestAnimationFrame(()=>{yi(!0),Oa(),window.__ready=!0});globalThis.LS3={WebGLRenderer:ys};window.__portal={hold(n=!0){lt.at=lt.now(),lt.held=!!n,document.body.classList.toggle("held",lt.held),clearTimeout(Na),lt.held?(qi(),yi(!0)):(lt.shift=lt.at-Date.now(),Ll(),Oa(),_t==="intro"&&Mi(rn))},setTime(n){lt.held?lt.at=n:lt.shift=n-Date.now(),qi(),yi(!0)},select(n){_t!=="globe"&&qt("globe"),bi(n??null)},go:qt,lang:Cl,besiege(n){bl=n,qi(),yi(!0)},info:()=>({screen:_t,lang:An,city:Bt,held:lt.held,now:lt.now(),frames:Dl,arsenal:Qt.arsenal,...vn.info(),day:ct.day,offensive:ct.offensive.city,serif:ru.serif,lost:vn.lost})};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
