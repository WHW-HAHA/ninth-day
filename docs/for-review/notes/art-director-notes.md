# Round 4 working notes (scratch, art reviewer) - 55-item table
catalog ids (review copy src/art/catalog.js, 55): units anvil rain wick drone owl; foes walker brute spitter boss packsh packtk buffalo boar elephant bear;
props barricade roadblock relay lamp car containers fence tree stall palm shrub gatebags pennant pyre kerb- roof- tk-street sh-street;
landmarks respawn lighthouse hospital tk-viaduct tk-tower tk-shrine sh-tower sh-truss; buildings low mid tower far tk-pencil tk-machiya tk-konbini tk-station sh-lilong sh-deco sh-bund sh-godown; cities tokyo shanghai
NO sheet folder: foe.walker, foe.packsh, foe.packtk. extra folders: unit.*.cn/us/ru, unit.mule.*, unit.herd.* (not in my 55 list)
sheet pictures: day/night = object at game size in OLD block8 (palm/sand, pre C-105); near = closeup; black = silhouette; map for buildings
## seen
- foe.boar v5: wedge body, 3 black slabs in a row on back w/ red saddle, white lit top edges, bone tusks, red eye. game size day: small dark blob ~20px, slabs readable as comb.
- foe.buffalo v5: 3 slabs on back + big bone horns + a 4th slab-ish plate at head front(?) check. 
- foe.boss = 噬灯者 (FROZEN). foe.brute 巨汉 v1, foe.spitter 喷吐者 v1 (FROZEN) - seen near/black/day/night. boss v2: bulb body, street lamps as spines, orange furnace mouth+fire pool; strong.
- foe.bear v5: ONE tall slab on back, red collar; lit top edge + FULL vertical edge (violates top-fifth rule). game size clear.
- foe.elephant v4: one huge slab, lit top + full vertical edge; flat triangular ear; white glowing dot beyond tusks (check near full-res).
- boar/buffalo: 3 small slabs each, only top edges lit. buffalo has extra black plate at face. => lit-edge inconsistent (ART-100 candidate); slab count 3 vs 1.
- prop.barricade v1 关口路障: sandbags+concrete+hedgehogs, 2 floodlights COLD white -> should be warm (ref ART-024). pass w/ change P2.
- prop.roadblock v1 临时路障: 2 concrete blocks yellow-black checks + sandbags + small lamp. ok. P3 note on black-yellow on static.
- prop.relay v1 配电箱: grey box + amber lamp post. PASS.
- prop.lamp v1: pole+arm. PASS.
- prop.car v1: white sedan blocky; brightest object in street day/night -> cap value (P2/P3).
- prop.containers v1: stacked toy primaries yellow/red/blue/teal; saturated; red conflicts w/ enemy vermilion. CHANGE P2 (desaturate S<=0.35, 2 hues, bone stencil no.)
- prop.fence v1 铁皮围栏: PASS.
- prop.tree v1 (night look only; NO day sheet): lollipop toy green 2 blobs. CHANGE P2 (olive-grey, flattened tiers, dead variant)
- prop.stall v1 (no night): white striped awning + pink/orange fruit; cheerful market, contradicts siege. CHANGE P2 -> ration/ammo point, canvas awning.
- prop.palm v1 (no night): good silhouette; tied to old block8 tropical identity. P3 / depends on block8.
- prop.shrub v1 (no night): yellow-green double sphere toy. P3 w/ tree.
- prop.gatebags v1 (no night): sandbags near-white like eggs. CHANGE P2 khaki-grey value<=0.6.
- prop.pennant v1 (no night): amber 3 stripe flag. PASS (P3 align with flag rule ART-083 later).
- prop.pyre v1 (no night): dark burnt blocks; PASS, P3 ambiguous lump.
(kerb-* and roof-* have day/near/black only; no night sheet)
- kerb-bags v1: cream-white egg bags -> with gatebags P2. kerb-crates v1: plain tan cubes PASS(P3 stencil). kerb-drums v1: white/red/blue toy primaries -> with containers P2. kerb-rubble v1: tiny bricks PASS.
- roof-ac v1 white boxes w fans PASS (P3 white cap). roof-dish v1 PASS. roof-hut v1 white hut teal door PASS(P3 white cap). roof-junk v1 PASS. roof-mast v1 PASS.
- general rule candidate: non-emissive props lit face V<=0.80; pure white reserved.
- roof-mat v1 saturated green mat P3. roof-shade v1 green/white stripes + red mat: toy/cheerful -> with stall P2. roof-solar v1 PASS. roof-tank v1 white tank PASS(P3 white cap). roof-wash v1 laundry blue/white/green PASS (human trace, good) P3 desat.
- tk-street v2 / sh-street v4: rows of small items, need closer look (street_near.jpg)
- IMPORTANT: all sheet day/night pictures are staged in OLD block8 (palm/sand/red ground, pre C-105); cannot validate items in their own city. compare sheets are heavy, skip.
- prop.sh-street v4 (near enlarged): plane tree w/ 4-blob canopy (better than lollipop tree), arm lamp, lantern lamp, bollard/hydrant?, grey 过街楼 gateway w/ lit window + red paper, white lilong gate w/ red sign. PASS-ish; white gate very bright.
- prop.tk-street v2: utility pole+transformer, vending machines (sat. blue/teal/white), guard rail, teal shotengai arch w/ globe lamps, pole w/ hexagon ring frame, BLACK matte cube billboard w/ cold-white lit squares -> reads as 天算 slab language (P2: dark grey-green w/ frame+bracket, warm lights or unlit). 
- building.low/mid/tower v1 (block8 generic): sheets are STALE pre-C-105 (sand/palm/striped awnings); near: grey-blue + red brick patches + red/white awnings + roof tanks. shapes plain = OK for drill-ground. PASS on shape; colour judged in R3 c105 pictures. sheets need re-shoot.
- building.far v1 plain box PASS.
- tk-pencil v1: 4 white pencil bldgs w/ rust streaks, dark window bands. PASS (P3 ART-095). tk-machiya v1: low tiled houses PASS.
- tk-konbini v2 (3 invented stores, purple/yellow bands; night yellow-white sign strip), tk-station v1 (3 halls, green copper arched roofs, red brick), sh-lilong v4, sh-deco v4, sh-bund v4 (domes, columns; night cornice light lines), sh-godown v5 (sawtooth red-brick + estuary hospital) -> need enlarged near (rows_a/b.jpg)
- landmark.respawn v1: amber triangle-mark ring on ground. PASS.
- landmark.lighthouse v1: red-white candy striped seaside lighthouse (block8 centre). conflicts: vermilion on our tower; seaside cheer. check current look in c105 final picture. candidate P1/P2 ART.
- landmark.hospital v1: big white slab w/ green shutters; no top-view sign. PASS, P3 roof mark.
- tk-konbini v2: purple-band store, yellow-band store+yellow sign, brick midrise. P3: brand bands S<=0.5 weathered; night strips amber. PASS w/ P3.
- tk-station v1: copper-green vault + red brick arch; reads from above. PASS (good).
- sh-lilong v4: gables, shikumen arches, red brick. PASS (good). sh-deco v4: setbacks, corner tower. PASS (good). sh-bund v4: domes, clock tower, colonnade, cornice light lines. PASS (best).
- sh-godown v5: sawtooth warehouses + chimney PASS; U-shaped estuary hospital has saturated RED courtyard rectangle -> reads as alarm zone from above. P2 change (ask what it is; bone tarp w/ small cross or rust).
- tk-viaduct v1: brick arch viaduct + blue/white train; near tiny. PASS (seen in tokyo game pics before).
- tk-tower v2 东京静默塔: red/white lattice tower on splayed legs w/ platform; legs glow white at night(?) check near full; red = near vermilion on OUR tower. candidate P2.
- tk-shrine v1: shrine+trees on saturated RED platform + red path + torii. sh-truss v4: arched truss bridge with RED deck. + sh-godown hospital RED courtyard => pattern: large saturated red ground planes on OUR landmarks = vermilion rule violation (candidate P1 ART-101). verify near full + game pic.
- sh-tower v4 上海静默塔: white concrete tower, tripod legs, platforms, top lamp, amber dot ring at night. PASS (P3 top lamp amber).
- city.tokyo v2 corner cluster PASS. 
- tooling: 'map' picture is always block8 night map, shows nothing of the item; day/night staged in old block8 -> sheets for city items must be staged in own city w/ current palette (ART tooling P2).
- RED PLANES RESOLVED: city.shanghai near shows same red base slab -> it's the workbench ground piece (old block8 terracotta ground under near lighting), NOT in game: c105 after_* Tokyo/Shanghai pictures have red share <=0.5%, no big red blobs. => tooling P3 only (neutral ground in workbench).
- elephant near enlarged: slab lit top edge + FULL right vertical edge confirmed.
- tk-tower near: red-orange/white lattice, white floodlight at a leg base.
- BLOCK 8 NOW (c105 final_block8_*): white box buildings with roof numbers, grey-white central tower, no palms/stalls/awnings/striped lighthouse visible. => sheets for building.low/mid/tower/far, landmark.lighthouse/respawn/hospital, prop.palm/stall/shrub etc (v1, 12-28) are STALE vs game. Mark "图已过期". Unknown whether palm/stall/shrub/pennant/lighthouse models still used.
- city.shanghai v5 near: cluster deco tower+lilong+bund on red base. PASS.
- UNITS (all FROZEN, one line): unit.anvil v1 / unit.rain v1 / unit.owl v2 = OLD single-family versions (amber roof) superseded by .cn/.us/.ru v4; unit.wick v8 squad of 4 + drone; unit.drone v1 quad. Seen: near/black/day/night of base 5; near of all 18 variants (wick/anvil/rain/owl cn/us/ru v4, mule/herd cn/us/ru v1).
## c108 factory page (v5)
- pc_working_zh / pc_idle_zh viewed full: strong; same language as portal (huge serif name, bone, amber action, condensed numerals, 8-slot timeline w/ amber hatch + "现在" marker). honest "演示数据" labels. cities list w/ federation names (no marks yet -> P3 add ART-083 mark). no picture of the item (P3: reuse C-125 pictogram at 96px). station "建备料工段" button state unclear P3. micro EN labels ~10px.
- c108 other states (contact sheet pc full/crates/mixed/later/stuffed zh + working en; phone working/full/mixed zh + working en): full state amber 「满」 seal stamp (consistent w/ amber seal for ours). phone full: seal sits between "8" and "/8" crowding -> P3. EN ok (FORGE, Anvil/Falcon/Flail/Shepherd/Mule, "While the lamp burns, the city stands."). Verdict C-108 PASS w/ P3s. not viewed: pad idle/working/full/crates/stuffed, phone crates/stuffed/idle/later, most EN, long pages except pad later zh; process folder.
- c108 pad (mixed zh, later zh long) viewed: fine; pad first screen cuts destination list after 上海 (P3).
## STATE at interruption (coordinator asked for effects-batch plan review first): 
DONE: all 55 catalog items' sheets (latest version) viewed [see above]; c108 viewed. 
TODO for round 4: c100 (sheets_r4/c100_a.jpg, c100_b.jpg built, NOT yet viewed), squad-boss (20 files), crowd (65), gore (21); then write 55-row table + issues from ART-100 (after ids used in effects short reply) + list of unseen.
Owner: infantry head ratio stays as is; never mention 1:4.5 / 1:6 again. C-125 doing tile pictograms.
## effects plan first reply delivered (ART-100..104 used). Round 4 new ids from ART-105.
## c100 (viewed: watch_start, watch_night full; watch_offer_down, watch_pad, hint_mouse on sheet; godview_60s full; pair before/after + 4 street sequences on sheet; street_shanghai_anvil full)
- start page has 观战 button beside amber 进入雨夜: ok. spectator panel bottom-left "正在看 / 外闸-03 / hint line" amber left bar: PASS. phone down card "倒下了 8秒后在静默塔重来" vermilion top line + amber-outline button 看别处的战况: PASS (red only for bad thing now). hint label "重武器会打塌楼房…Ctrl": PASS.
- pictures predate C-104/C-105 (old blood-splat kill pops, old block8 sand/palms, old Shanghai day blue shadows) -> judge only god-view UI + collapse.
- godview 60s auto camera: 0-12s static on empty tower plaza; 15-51s same gate framing (36 s); 54-60 another gate. pacing too slow, opens on nothing. ART-106 P2 (director rules: max 12s/shot, never open on empty, alternate scales, cut on events) cross to game design.
- rocket (连枷) aim disc = big amber FILLED circle ~35-40% opacity tints whole block orange, hides collapse reading. ART-105 P2 fill<=12%.
- collapse: cracks -> fireball -> corner section drops -> grey rubble pile; partial stage good; rubble loses brick colour (ART-056 / plan 4.2). PASS.
- godview 12s frame: wide white translucent diagonal band across plaza: tower beam (ART-055, plan 2.4) or deleted 注视 sweep? ask to confirm in recapture.
## squad-boss (viewed: boss_poses full; 8 boss in-scene on sheet; squad_x3 full; 8 squad in-scene on sheet; NOT viewed: pad_boss_day, pad_squad_night)
- all staged in OLD block8 (pre C-105). boss 噬灯者 FROZEN: 6 poses, lamp bundle on back + barred furnace maw + fire pool; ~3x tank; strong, keep lamp bundle+maw as identity. wide whitish diagonal beams cross the screen day & night (tower beams) = ART-055 evidence.
- squad FROZEN: 3 visible soldiers in crop, amber big ring w/ heading arc, orange foot rings (ART-047). nothing new.
## crowd (viewed full: pair_gate_day_v3, pair_gate_night_v3, pair_near_night_v3) - VERY OLD pictures (HUD says 灯塔, old amber tank, old block8, twin-fan owl). crowd after = dense mass x3; near night: field of pale thin upright shapes; gate night after: column darker than before, barely visible outside lamps. historical; superseded by C-101/C-105.
## crowd rest (contact sheets crowd_die.jpg, crowd_pairs.jpg): die_* 8 pics = 4-frame sequences in OLD block8 (palms, sand). bullet/blast/crush/shell_line: bodies fall and stay as dark lying shapes; day = dark brown mass on grey paving, bodies read; night = pale bodies in lamp pool read well, outside pool invisible. pair_map_night/day: horde = red streaks at 10 gates on map (red = enemy OK); wide white diagonal band across map (tower beam, ART-055 evidence again). pair_breach_day: after = dense dark column fills street; pair_heaps_night: heap at gate barely visible. All historical (HUD 灯塔, cyan teammate rings).
## NEW from coordinator: also review E:\last-street-review\gallery\sea-c101\ (27 final pics; skip process/-v2). GDD C.37. Grade: tokyo night map hard cut east gate; block8 night map sawtooth edge; shanghai night map + far_to_near 2nd frame red fades on zoom-in; red area vs vermilion/alarm/blood. P0/P1 at top of report.
## NEW 2 from coordinator: C-111 ruin speed-up, E:\last-street-review\gallery\ruin-c111\ ; view v1-pair-near_day_9.png, v1-pair-near_day_1.4.png, v1-pair-near_night_9.png (top old, bottom new). Answer only: on pad near view any missing faces / thin / fake? Do not mention ART-056/057 (C-133 doing).
## C-101 sea (gallery/sea-c101) viewed: before_after_tokyo_night_map, block8_night_map, shanghai_night_map, far_to_near, sheets c101_day/c101_night (6+6), emerge v4/herd/charger/base brute. NOT viewed: before_after shanghai day/night, tokyo day, tokyo_night_map alone(measured only), emerge v2/v3, process.
- measurements: night sea mean rgb ~(58,18,20) H353-356 S.67 V.20-.24, speckle p95 V .34-.42. Area share: block8 night map 22.1%, tokyo 6.4%, shanghai 4.2%; day maps 1-2% (patchy, low). Gate blood brighter: V .31-.41. uiRed #ff4a26 = H10 V1.0.
- flatness low-pass p90/p10: block8 1.78, shanghai 1.47, tokyo 1.73 -> nearly flat, no convergence gradient readable.
- zoom jump: far_to_near f1 sea meanR .118-.139; f2 outside .009-.022 (6-10x darker); f3 .058; f4 .102. f2 also shows straight field boundary (horizontal bottom + vertical right).
- tokyo east: at gate dark smoke-shadow hole w/ horizontal lower edge; outer boundary straight vertical chunks.
- block8: stair-step outer edge + dark-blue ground plate rectangle beyond.
- day maps: left edge of world shows blue band/horizontal streaks (shanghai_day_map, tokyo_day_map) = world-edge artefact.
- kill labels: red blood-splat blobs '+31','击倒巨汉' at map/far; flat dark '+18' labels nearer. ask.
- emerge: charger (bone horns) reads in the sea w/ dust puff: good. brute pale reads. acid ring solid green outer + orange ring (pre ART-101).
- day near sea = dull brown-red figures on grey-brown: ok mass.
## C-111 ruin (gallery/ruin-c111): viewed 3 pairs + full-res crops (c111_14_crop, c111_9_crop). Verdict PASS: slabs keep thickness (side faces visible), no holes/missing faces, no see-through; hollow diamond outline exists in both old and new (window frame fragment). No difference attributable to the cut. Not viewed: high_*, v1_day/night 0.7/1.4/2.5/9 full set, webkit, pair-day_9, pair-night_2.5.
## gore (21 files; viewed 20 on sheets gore_a/b/c; not viewed pad_1133x744_gate_night.jpg): ALL old Block 8 (palms/sand). after = blood stays on ground (day dark red-brown, night crimson on pale lamp pool), bodies lie; acid ring = thin solid lime circle readable over blood; tank line shot leaves red streak through column; climb = horde over the barricade. Historical, superseded by C-104/C-101 look. No new issues.
## ROUND 4 DELIVERED (ART-105..121). Coordinator: 4 P1 dispatched (sea C-134, re-shoot C-135; 乙 C-138). Not followed: god-view 12 s cap (owner: no frequent cuts), props/tree redo -> owner's unified design. ART-113 was old picture.
## NEW TASK: review C-114 lighting & city surfaces (round 1). pics E:\last-street-review\gallery\city-c114\ (or E:\last-street\docs\play\draft\c114\compare-*_v1.jpg), left before right after, 8 pics; singles v0 before, v6-v8 after. Maps to ART-048,050,052,066,068,072,077,092,095. Answer per item pass/change; P0/P1 separate. Focus: 1 near view building height cut to 12 m (compare-near) + cut line; 2 roof numbers faded too far (compare-roofs rows 2,3) being reworked "fade text not plate" - agree? give contrast number; 3 lost lattice (compare-lost-day) desaturated grey vs visible area; 4 block8 day grey 3 levels (compare-gray-block8) + far merged model: any building unrecognisable/landmark lost; 5 gate orange-red bars/dots on map are C-121; if conflict w/ 4-level red, note separately. New ids from ART-122.
## C-114 review (round 1) findings before delivery
viewed: 8 compare pics full; singles v8_near_tokyo_day_near, v7_near_block8_day_near, v6_near_shanghai_day_street, v8_near_tokyo_day_mid, v7_lost_tokyo_day_battle/map/street, v8_rail_rail; crops of pad maps v0 vs v8 (tokyo, shanghai), block8 street v0 vs v6, outside ruins.
- cut to 12 m: principle right (street open, full-height shadows stay). FORM wrong: smooth blobby union outline (wavy black line) biting rectilinear buildings at near AND mid/street; black cap on Shanghai cut building (reads as slab); stray "外" decal on a cut face (v8_near_tokyo_day_mid ~690,390); white thin lines over units in compare-near row2 right. -> ART-122 P1; ART-072 PARTIAL.
- roofs: plates washed L .13 -> .59; text diff inconsistent .09-.48 (before .59-.74); ground gate names unchanged diff .73. accept number: text-plate luminance diff 0.18-0.25 at near/tactical (units ~.66), 0.30 battle, full at map; plate unchanged. -> ART-123 P1 (in rework), ART-052 PARTIAL.
- lost day: lost core L .26 sat .06 vs visible L .36 sat .21 -> separates. lattice too dense, on roofs, broken at edges; veil edge puffy. ART-048 PARTIAL (vision boundary at day not shown).
- block8: pavement p75 L .63->.51, skid marks: ART-092 RESOLVED. Tokyo lit sat .021->.049 (pad .064): ART-095 RESOLVED. edges: left strip rowstd .027->.005 (sh), .017->.003 (tk): ART-077 RESOLVED (high). ART-066 RESOLVED. ART-050 RESOLVED. ART-068 no fog seen either side.
- far merged model on pad map: nothing lost.
- gate bars (C-121): pure red thick bars at all gates all the time -> conflicts with 4-level red -> ART-125.
new ids: ART-122.. used up to ~127.
## C-114 DELIVERED (ART-122 P1 cut form, ART-123 P1 roof plates, ART-124 lattice P2, ART-125 gate bars P2). 
## NEW TASK: C-115 portal fixes. pics E:\last-street-review\gallery\portal-c115\ (snapshot 1761c6f). Read E:\last-street\docs\design\REVIEW.md first. Answer FIRST: 1 federation marks (PENDING 17): sign / change / use 乙 — pics v8_pair_login_pc, v8_pair_login_ph, v8_pair_tabs_*, v8_pair_badge_hd, v9_pair_badge_ph, v1_marks_browser_dpr1/dpr3. Then: 2 phone login one screen (v8_ph_login, _en); 3 unseen enemy silhouettes (v9_hd_lit*, v9_ph_lit*, v9_pair_outline_phone): fog like round spotlight? buffalo forehead line? dog yaw90 being fixed; 4 Shanghai city card (v8_hd_shanghai, v8_ph_shanghai, v9_pd_shanghai, v9_sd_shanghai); 5 attack red ring on globe (v10_*, v11_attack_*, v11_ring_close_*) vs STYLE 0.3 red levels, 0.1, 0.7; 6 forge entry (v9_ph_forge, v10_ph_forge), six-city table (v2_hd_six), chapter 7 (v2_hd_ch7, v2_ph_ch7). Known, don't mention: federation bonus text old numbers; 牧犬/驮马 '未列装'; unit design frozen. New ids from ART-126. List unopened pics at end.

## C-115 findings so far (after compaction 2)
- Marks: implemented per ART-083; verdict = sign off. P3 only: America block looks smallest (6/14 tall).
- Phone login: fits one screen; pass; P3 ~30% empty black.
- Silhouettes: round radial glow = studio spotlight -> ART-126 P2 flat planes; buffalo forehead line P3; bear strong.
- Shanghai card: pass; P3 short-landscape cut (v9_sd), 守城/工厂 same weight.
- Ring close (v11_ring_close_side/ph): red ring sits on the right dot for Paris vs London, red leader + red label; amber glow shared. v11_attack_paris_side_globe viewed: fine.
- TODO: v11 london/ph globe, v10 compare, forge sheet, six table, ch7 (missing?), pd_shanghai, remaining lit.

## C-115 final (reported via handback)
- Marks: SIGN OFF (v11_pair_tabs_ph confirmed). No change; not switching to 乙.
- ART-126 P2 silhouette round glow -> two flat planes (wall L0.20-0.24, floor 0.14-0.16); current glow centre 0.30-0.36, edge 0.06-0.10, silhouette 0.01.
- ART-127 P2 London/Paris attacked ring = small soft red blob in shared amber glow (Tokyo = crisp ring). Make same crisp ring, suppress amber glow under it.
- ART-128 P2 short landscape: v9_sd_shanghai cut + note overlap; v9_sd_lit name at bottom clipped.
- P3: ART-129 buffalo forehead line; ART-130 守城/工厂 same weight; ART-131 six-table marks; ART-132 phone login empty 30%.
- Chapter 7 pictures absent from portal-c115 (only old portal-c103/v3_*_ch7) -> ART-087 not verified.
- review copy HEAD e31efb6 (coordinator said 1761c6f).

## OWNER DECISION (via coordinator, after C-115 handback)
- "徽章不用你设计和审核了 我来自己设计 徽章和旗帜的设计工作都停掉". Never review or suggest federation marks, badges, flags again. ART-083 closed; ART-119, ART-131 cancelled.

## TASK C-129 (HUD wave cues mockups, before implementation). Next id ART-133.
Pictures: E:\last-street-review\gallery\hud-wave-cues-c129\ ; plan docs\design\plans\wave-cues.md. `now` = current; phone_night_boss_v2 void, use v3.
Answer 过 / 要改成什么: 1 red frame (about to be hit / being hit) vs red number (lost) on minimap + phone; 2 own gate amber number with red frame; 3 phone minimap only attacked + own numbers; 4 hold-fire solid red square vs bone/grey (STYLE 0.3 alarm red only when something happens); 5 hold cursor pc_night_hold_v2 vs pc_night_hold_b_v2; 6 top bar with 4-5 numbers on pc/pad/phone/667x375 (small_day_lull_five_v3); 7 boss: 攻城兽/38%/73% three times on one screen - reduce?
Report: level, picture, change, acceptance, list unopened pictures.

## C-129 final (reported via handback)
- ART-133 P1 gate chip states: lost=red digits overrides own amber (pc_night_boss_v2, pad_day_boss_v2: own 02 red; phone_night_boss_v3 keeps amber), lost contrast 4.0:1 lowest; next vs now identical in top bar, minimap only 1.5 vs ~2.5px. Proposed 3 channels: whose = digit colour + amber underline; threat = hollow frame (next) / solid red plate ink digits (now); lost = existing red x on wall + digits 55%, no red digits. STYLE 0.3 wording: forecast only hollow 1.5px red line; solid red only when happening.
- ART-134 P2 hold-fire: not red. Solid bone plate ink text; stick ring bone dashed; panel word bone; red only when held>=8s and enemies in range. Cursor: pick pc_night_hold_v2 (A); square bone w/ ink outline.
- ART-135 P2 boss duplicates: tag = name + bar (no %), message without numbers (cause + remedy), top bar keeps numbers.
- P3: ART-136 panel own gate label amber; ART-137 PC minimap digits 9px cap -> 13px font; ART-138 减伤 label weight; ART-139 mock EN mixed 耐久.
- Q3 pass, Q6 pass (small gaps 26/28 css px).

## TASK C-135 asset sheets (after C-129 handback). Next id ART-140.
Folder E:\last-street-review\gallery\asset-sheets-c135\ : <id>-near.jpg studio, <id>-black.jpg silhouette; 1-buildings.jpg, 2-props.jpg overview sheets (day, night, location).
Deliver 29-row table: id, which pictures viewed, 签字/要改/建议停用, one-line reason. Changes numbered ART-140+, level, what, acceptance.
Focus: 1 STYLE 1.1 末日堡垒/2050/地区元素; small-town/toy/yellow-brown? 2 silhouettes distinguishable; props recognisable at game size, blocking units? 3 sh-truss, tk-viaduct, sh-street, tk-street studio shots are kit models; judge from day/night in overview; if unclear write 没法判断, don't guess.
Not to review: units/foes (3-foes-units.jpg); tk-machiya, tk-konbini, palm, stall, bush, flag, kerb clutter, sandbags, roof-* (unused, will be marked disabled); badges/marks/flags; overview pictures labelled in red (blocked, re-shoot later).
Lighting/surface still changing (C-114): record day/night brightness issues, no verdict. Files only, no browser.

## C-135 final (reported via handback) - 29 assets
Sign 22: far, low, mid, tower, sh-bund, sh-deco, sh-godown, sh-lilong, tk-pencil, tk-station, hospital, lighthouse, respawn, sh-tower, tk-tower, barricade, car, containers, lamp, pyre, relay, tree.
Change 2: ART-140 P2 tk-shrine vermilion fence perimeter (red outline = enemy zone) -> stone grey, vermilion only on torii; ART-141 P2 roadblock cream squares read as windows/headlights -> diagonal black-yellow stripes (ART-091).
Cannot judge 5: sh-truss (arches not visible), tk-viaduct, fence, sh-street, tk-street (green cabinet looks building-sized: check scale).
P3: ART-142 hospital roof mark; ART-143 tk-pencil orange roof cube; ART-144 building.far near view top notch.
Colour measure (map cells): warm share Shanghai 1-9%, Tokyo 8-11%, Block8 0%; no yellow-brown cast. Tokyo warmest.
Record only (C-114 pending): sh-tower same value as plaza by day; Block 8 night facades near black.

## TASK C-125 call-in pictograms (after C-135 handback). Next id ART-145.
Coordinator: C-135 filed; ART-140/141 dispatched; 5 undecidable wait for re-shoot. Badges/marks/flags never reviewed again.
Step 1 BLIND: view ONLY E:\last-street\docs\play\draft\c125\panel_pad_zh_v3.jpg, write what each of the 8 cells is and how many are guesses. Step 2: then view icons_native_and_zoom_v3.jpg, before_after_v3.jpg, panel_phone_zh_v3.jpg, panel_se_zh_v3.jpg, panel_mini_zh_v3.jpg, slip_mini_zh_v3.jpg, chosen_phone_zh_v3.jpg (same folder; permitted exception, pictures only).
Pass line: >=7 of 8 right; jeep(驮马) vs IFV(牧犬) not confused; locked ones recognisable yet clearly "not usable yet". Agent measured max pairwise correlation 0.47 (limit 0.5).
Give a clear verdict; say for each of ART-097, 098, 099 whether it can close. Pictures only, no browser.

## C-125 final (NOT yet handed back; will go in one handback together with C-139)
Blind (panel_pad_zh_v3 only): 1 heli, 2 tank, 3 rocket truck, 4 jets, 5 shells on target (guess: artillery) , 6 three panels (guess: barrier), 7 jeep w/ crate, 8 wheeled IFV. Truth: 游隼 铁砧 连枷 战机 舰炮 重封/路障 驮马 牧犬 -> 8/8, 2 guesses (5, 6; both outside ART-097's five).
Measured (pad native 36px inner): max pair corr 0.37 (7/8 0.31, was 0.77); locked max L 0.42-0.43 (>=0.30). PASS. ART-097/098/099 all RESOLVED (slip_pad_zh_v3 opaque, bone frame on selected, 剩 4/4 台).
New: ART-145 P2 group gaps misalign 2x4 grid on pad/phone/mini (3rd col offset ~8px; SE even). ART-146 P3 cell 5 舰炮 only line-art icon, faintest locked (mean 0.08 vs 0.15).

## TASK C-139 forge page small fixes (queued during C-125). Next id after C-125: ART-147.
Folder E:\last-street\docs\play\draft\c139\ (permitted, pictures only). Desktop/iPad/phone landscape: v4_pc_*, v4_pad_*, v4_side_*; phone portrait: v5_phone_*. States: idle, working, full, crates, stuffed, later, mixed. Before: docs\play\draft\c108\v5_phone_full_zh.png.
Focus: density of the 7-day time bar (ammo 840 crates: smear?), full state whole amber bar too loud?, build-section button enabled vs disabled, readable at 320 px. Do NOT review marks/badges/flags. Clear verdict + graded issues.

## C-139 findings so far (not handed back)
Opened: v5_phone_{idle,working,full,crates,stuffed,later,mixed}_zh, v5_phone_{idle,later,mixed}_zh_long, v4_pad_{full,stuffed,working,crates,idle,mixed}_zh, v4_pc_{full,stuffed,working,mixed}_zh, v4_side_{full,stuffed,working,mixed}_zh, c108 v5_phone_full_zh. EN not yet.
- Density: phone 840 = 42 cells (20/cell) 8.5 CSS px pitch; pad 84 cells (10/cell); PC 168 cells (5/cell) 10.7 px. Not smeared. PASS. (P3: cap cells <=84.)
- Full state too loud on wide layouts: pad stuffed bar meanL 0.496 vs button 0.51, bar area 239k px vs button ~45k (5.3x); pad full (hatched cells) 0.363; phone full bar 0.42, same size as button (1074x162 each), amber share 10.6% vs 6.2% working; side stuffed amber 14% of screen. -> ART-147 P2: finished cells = flat dimmer stock amber (L 0.23-0.28), button stays only full amber; one look for finished cells (pad tank cells hatched, heli/ammo solid = inconsistent), hatch only for in-progress.
- Build button: enabled = 2px solid amber frame + amber title + bone text '可以建 · 用 36 工时，现有 73'; disabled = 1px dashed grey frame + grey title + '还差 12 工时'. PASS on phone and PC.
- 320: shrunk image (1170->320) still readable (chips, now-marker, dates). No real 320 viewport screenshot -> reflow unverified.
- Empty cell rgb(21,26,31) on bg (4,6,8): 1.16:1, grid vanishes -> P3.
- Phone hides first chip (8 / 120) in working states; pad shows it -> P3.
- Mixed: filled part of bar can't be reconciled with big number 3 (other goods share the amber) -> cross-domain to game design.
- Pad mixed: '仓里还有…' wraps to 2 lines in the narrow column.

## TASK C-122 (queued after C-125 and C-139; one handback with three sections)
"设备收走画面"说明页. Pictures in E:\last-street\docs\play\draft\c122\ (permitted, pictures only): night_2_wait_v4.jpg (waiting), night_5_twice_v4.jpg (lost twice, one tier down), pad_7_gone_v4.jpg (cannot recover), net_1_wait_v4.jpg (online), menu_4_nocard_v2.jpg (browser gives no GPU). Type/layout per STYLE section 9; right side = last minimap of that match.
Questions: understood at a glance what happened + where to press; same family as start page and results page; size OK on tablet. Numbering continues. No badges/marks/flags.

## C-139 extra (EN): stamp 满 stays Chinese in EN; 'Crew: 老周' Chinese in EN -> P3. Otherwise EN fits.
## C-122 findings (not handed back). Opened: night_2_wait_v4, night_5_twice_v4, pad_7_gone_v4, net_1_wait_v4, menu_4_nocard_v2 + (beyond list) menu_2_after_v2 (start page for family check), pad_5_twice_v4, net_3_gone_v4 (identical to net wait).
- Family: same template as start page (left col 52..640, tick rule, kicker, serif title, divider x=692) and results words (report '战报', lights '最后的灯光', again '再来一局' in text.js). Results headlines in text.js: won 天亮了 / lost 灯灭了 (free: 今夜的灯还亮着 / 熄灯). PASS family.
- Where to press: PASS (one amber button or progress line).
- What happened at a glance: NOT quite: kicker says 战报 (battle report) + poetic headline (灯还亮着 / 战区静默); plain explanation is the 17px body. gone state reads as defeat. -> P2: kicker = state words (画面中断 / 画面丢失 / 打不开画面), nocard has no battle so no 战报·第八街区.
- Button words mismatch body: twice '再战' vs body '接着打'; gone '再来一局' vs '需要重新载入'; nocard '再进' vs '再试一次' -> P2 copy.
- Red top rule only on gone/nocard, grey on wait/twice: correct, KEEP. Grey minimap '最后的灯光' on gone: KEEP.
- Tablet: title ~90px, body ~17px, button 105x52 (>=44), kicker ~12, caption ~10-11. OK; P3 button min width 160, caption 12.
- nocard: right half empty, no divider -> P3.
- wait page shows 0.3-1 s: giant headline flash? not seen in motion -> P3 question.

## TASK C-138 (queued after C-122; one handback with FOUR sections: C-125, C-139, C-122, C-138)
特效乙批里已合主会话眼的部分. Rings (foot ring, health arc) in rework: do NOT review.
Pictures in E:\last-street\docs\play\draft\c138\ (permitted, pictures only), old on top / new below:
- siege beast marker in the dark: v1_siege_shanghai_night.jpg, v1_siege_tokyo_night.jpg, v1_siege_day_after_only.jpg, v1_siege_pad_after_only.jpg. Focus on far-camera and full-map cells: are the vertical bar and dashed line visible enough; does the white line look pasted-on UI.
- four beasts plate bright-edge unified: v1_four_beasts_near.jpg (white dot at tusk tips already decided to remove, in rework).
- brute and spitter eyes changed to red: v1_eyes_near.jpg, v1_brute_dark_night.jpg.
- roadblock lamps, Tokyo billboards, tower base changed to warm: v1_lamps_near.jpg, v1_lamps_night.jpg.
v1 old pictures have different background/camera (studio changed): compare only colour and bright edges.

## C-138 partial findings (siege marker): opened v1_siege_shanghai_night, v1_siege_tokyo_night, v1_siege_day_after_only, v1_siege_pad_after_only.
- near: black slab + cold-white lit edges + new bracket square; tactical: edges visible; MID: no bar, beast nearly invisible at night (gap between tactical and battle); battle: white bar + dotted line to gate visible (night), day dotted line weak on pale ground; map: tiny bar (PC) – marginal; pad map OK.
- white line pasted-on? reads like a UI leader line unless it lies on the ground and is occluded; cold white = 天算 so colour is right. Need measurement (c138_marker_zoom.png not yet made).
- still to open: v1_four_beasts_near, v1_eyes_near, v1_brute_dark_night, v1_lamps_near, v1_lamps_night.

## TASK C-104 (PRIORITY: after C-125, before everything else; merge waits on it). Handback order: C-125, C-104, C-139, C-122, C-138.
开始页、胜负页、落弹圈、击杀跳字. Pictures in E:\last-street\docs\play\draft\c104\ (permitted):
- Shanghai before/after camera change: compare-v5-v7_shanghai.jpg; singles after-v7_shanghai_{day,night}_{start,won,lost}_{1920x1080,1133x744}.jpg
- Tokyo: night start and lost after-v7_tokyo_night_*, won after-v8_tokyo_night_*. Tokyo DAY brown horizon already sent back: do not review.
- landing ring: compare-v1-v7_ring_day.jpg, after-v7_shanghai_night_high_guns_gate_{1-early,2-late,3-swap,4-swap,5-landing}.jpg, compare-v7_ring-gray.jpg. Small ring underfoot after-v8_shanghai_{day,night}_high_guns_near_*
- kill pop: compare-v1_kill-pop.jpg (top old, middle night new, bottom day new)
- home link: after-v9_home_{start,won}_{phone,pad}_zh.jpg
Maps to my ART-001, 003, 004, 088, 090, 091. "请只列 P0、P1 会不会挡住合并，P2、P3 照旧编号。"

## TASK C-136 blood (queued after C-104). Handback order: C-125, C-104, C-136, C-139, C-122, C-138.
ART-045, ART-107 old-blood part. Pictures in E:\last-street\docs\play\draft\c136\ (permitted), old on top / new below:
v6_compare_with-daylook_shanghai_day.jpg (day 0,5,12 s); v6_compare_with-daylook_shanghai_night.jpg (night near, should be unchanged); v6_compare_with-daylook_shanghai_night_map.jpg, _tokyo_night_map.jpg, _block8_night_map.jpg, v6b_..._shanghai_day_map.jpg (full map).
Coordinator judges OK. Two numbers miss the plan's line; I decide from pictures whether it matters: full-map old blood at 60 s brightness 0.16-0.19 (line 0.09) but red mostly gone; night fresh blood under gate lamps top 5% ~0.55 (line 0.40), same as before because night-near must not change. Pale clods beside craters = C-131, not this.
## C-104 first look: compare-v5-v7_shanghai.jpg: new camera shows customs-clock tower, curved embankment with gun towers, far bank silhouette: Shanghai now recognisable. CHECK stele feet (look like fading above horizon in day start and won).

## C-104 DONE (not handed back). Verdict: no P0/P1 -> merge NOT blocked.
Opened: compare-v5-v7_shanghai, after-v7_shanghai_{day,night}_{start,won,lost}_1920x1080 (6), after-v7_shanghai_{night_start,night_won,day_start}_1133x744, after-v7_tokyo_night_{start,lost}_1920, after-v8_tokyo_night_won_{1920,1133}, compare-v1-v7_ring_day, after-v7_shanghai_night_high_guns_gate_1..5, after-v8_shanghai_night_high_guns_near_{2-late,4-swap}, after-v8_shanghai_day_high_guns_near_{1-early,3-swap}, compare-v7_ring-320, compare-v1_kill-pop, after-v9_home_start_phone_zh, after-v9_home_won_pad_zh, compare-v7_shanghai-320-gray. NOT opened: compare-v7_ring-gray, tokyo pad start/lost, shanghai pad lost/day_won, day gate sequence, v8 edge, EN home, tokyo day (excluded).
- ART-001 Shanghai RESOLVED: steles occlude sky rail (0 white crosses), rail tilt ~11 deg, spacing unequal (gaps 340:530 px ~2:3), short lit edge at top, feet dissolve into haze at far-bank skyline, far-bank silhouettes in front of stele.
- ART-004 Shanghai RESOLVED: customs clock tower, curved embankment with gun platforms, far-bank silhouette; 320 gray distinct from Tokyo (lattice tower).
- ART-088 Tokyo RESOLVED (beacon lit warm + >12 amber lamps at dawn). Shanghai dawn won: won/lost clearly different, but beacon not in frame and only ~6 lamp dots -> ART-147 P2 (string of amber lamps along embankment arc, >=12).
- ART-090 RESOLVED (Shanghai dawn/day + Tokyo dawn: feet blend to fog).
- ART-091 RESOLVED: ring thinner, longer yellow, closes to continuous line late, 320 ok, red mist -> yellow marking smoke.
- ART-003 kill pop: ink plate + bone digits + vermilion underline + 击 seal for big: PASS.
- Home link: outlined grey 返回主页 beside buttons: PASS.
- ART-148 P2: small hexagon ring underfoot at NIGHT near: yellow blocks sit on pale yellow glow (black disc present by day is washed out at night) -> keep ink disc so yellow:under >= 3:1. ART-149 P3: red chip '舰炮 2 离开黄黑线' covers squad leader -> offset above.

## C-136 findings (not handed back): opened shanghai_day, shanghai_night, shanghai_night_map, v6b shanghai_day_map (+ tokyo/block8 map sheet next).
- Day near: fresh same at 0 s, darker at 5 s, dark maroon at 12 s: PASS. Night map: inner street no longer a red carpet reading as breach: PASS. Day map 60 s: dark brown stain, not red; gate alarm bar is the brightest red: PASS -> 0.16-0.19 vs 0.09 does NOT matter (daylight multiplies; 0.09 would be a black carpet).
- Night near lamp-lit fresh blood top 5% 0.55 vs 0.40: acceptable (fresh blood = people dying now, level 3 red, at the gate where the fight is; owner approved gore). No change.
- P3: vermilion chip '补给点 97 米' sits on the red pool, plate edge merges -> 1 px ink outline for red chips.
- ART-045 RESOLVED; ART-107 old-blood part RESOLVED.

## C-136 DONE: also opened tokyo_night_map + block8_night_map (subtle, pass). Verdict pass, both number misses do not matter.
## C-138 marker measured (in 900px cells; PC cell = 1920/2.13): bar 2x4 px in cell at battle AND map on PC (=> ~4x9 px on screen), pad 3x7 in cell. Tiny at map scale.

## NEW TASKS (coordinator): after finishing C-138 part 1 (in hand) do C-129 round 2 FIRST (blocks coding), then C-138 rings rework. Final handback order of sections: C-125, C-104, C-136, C-139, C-122, C-138 (part 1), C-129 r2, C-138 rings. (Put a blockers summary at the very top.)
### C-129 round 2: E:\last-street\docs\play\draft\c129\ (permitted now), ONLY _v4.jpg: pc_night_sheet, pc_day_sheet, phone_night_sheet, phone_day_sheet (state tables); hold: phone_night_hold, pad_day_hold, pc_day_hold; hold turned red: phone_night_alert, pc_day_alert; boss: phone_night_boss.
Verify ART-133, 134, 135. Three questions: 1) my gate number uses interface amber, my dot on the minimap is a reddish orange: unify? 2) PC minimap digits raised to 16 (plan cap 14); bigger and Shanghai 02/03 touch. OK? 3) are the hold-turned-red places conspicuous enough? Conclusion must say whether work order 1 (naming, boss, hold-fire) can start.
### C-138 rings rework: v2_five_gate_night.jpg, v2_blood29_night.jpg, v2_life_day_night.jpg (each: old, new, v2 left-to-right or top-to-bottom). Changed: missing-health segment 25% -> 50%, red arc gets an edge in own colour, brightness order me > teammate > others, full-health brightness unchanged, white dot at tusk tip removed. Coordinator then moved missing segment 50% -> 65% (no picture yet; re-shoot after merge). Not shot yet: me+teammate+others in one picture, tablet size, tusk without white dot. OWNER said twice rings too bright: rings must not be the brightest thing on the street — keep to this when suggesting.
Marks/badges/flags still not reviewed.

## C-138 part 1 DONE (not handed back). Opened: v1_siege_{shanghai,tokyo}_night, v1_siege_day_after_only, v1_siege_pad_after_only, v1_four_beasts_near, v1_eyes_near, v1_brute_dark_night, v1_lamps_night. NOT opened: v1_lamps_near.
- Siege marker: night battle/map: bar + dotted line visible (only cold white in red-black field) but bar only ~4x9 px on a 1920 screen at battle and map; DAY: dotted line invisible on pale ground, bar weak. Bar reads as the slab's lit edge (OK, not UI). Dotted line DOES read as a UI leader (even dots, constant size, drawn over crowd/smoke). -> P2: redraw as ground blocks like the landing ring (straight blocks 2:1, world-size, foreshortened, cold white with 1px ink under-stroke for day), bar floor 5x14 px.
- Four beasts plate edge: unified to short top edge on all slabs: PASS.
- Eyes red: spitter clear; brute red eyes glow well in dark near, weak pink on pale face in light (model paused: note only). Brute body invisible at tactical at night (note only).
- Lamps warm: barricade spot cold-white -> warm: PASS; Tokyo street/tower base warm amber, no cold white: PASS.

## NEW: C-133 rubble colour + minimap mark (END of queue; NOT started): E:\last-street\docs\play\draft\c133\: v7_sheet_shanghai.jpg, v7_sheet_block8.jpg (top day, bottom night; left before, right after), then Tokyo pictures; singles v7_*_near_{0,1.4,9}_{base,now}.png. Changed: debris keeps the building's colour at 50-70% brightness; minimap rubble = bone outline + hatching. Two questions: 1) Shanghai concrete tower debris is uniform pebbles, not fallen slabs (pre-existing): open a separate item? say how many slabs/how big; pad tier cannot add draw calls. 2) Block 8 night: rubble vs horde both dark: separable?
## DECISION: do C-129 r2 now, then HAND BACK everything done; defer C-138 rings + C-133 explicitly (context budget; blockers first).

## C-129 r2 DONE. Opened v4: pc_night_sheet, phone_night_sheet, phone_night_hold, phone_night_alert, pc_day_alert, phone_night_boss, phone_day_sheet, pad_day_hold (right half), pc_day_hold (crop). NOT opened: pc_day_sheet.
ART-133 RESOLVED (3 channels all there, combos ok). ART-134 RESOLVED in normal state; alert too weak (only small red square + thin red ring) -> ART-160 P2 whole plate vermilion; bone plate/dashed ring on bright daytime roof lose edge -> ART-161 P2 1px ink keyline. ART-135 RESOLVED. Q1 unify my dot to amber + ink rim (ART-162 P3). Q2 16 px OK. Q3 not enough (ART-160). Work order 1 CAN START.
## FINAL NUMBERING for the handback: C-125: 145 P2, 146 P3 | C-104: 147 P2, 148 P2, 149 P3 | C-136: 150 P3 | C-139: 151 P2, 152 P3, 153 P3, 154 P3 | C-122: 155 P2, 156 P2, 157 P3, 158 P3 | C-138 part1: 159 P2 | C-129 r2: 160 P2, 161 P2, 162 P3. Next free: ART-163.
## DEFERRED (not started): C-138 rings rework (v2_five_gate_night, v2_blood29_night, v2_life_day_night), C-133 rubble.

## (after compaction 2) NEW QUEUE from coordinator, pictures only. C-134 and C-121 BLOCK MERGE: do them right after the items in hand; may hand back in batches.
1) C-134 horde sea rework, E:\last-street\docs\play\draft\c134\: v3-three-cities-night-day.jpg, v3-old-new-block8-night.jpg, v3-old-new-shanghai-night.jpg, v3-old-new-tokyo-night.jpg, v3-zoom-six-shanghai-night.jpg, v3-zoom-six-tokyo-day.jpg, v3-wave1-wave6-shanghai.jpg, v3-small-map.jpg. Verify ART-105,106,107,117. Coordinator: passes by eye. Decide three: (1) ART-107 two numbers missed (whole-map dense/thin ratio 1.75-1.98, line 2.5; brightest-10% red within 80 m of attacked gates 84%,72%,48%). Wave 1 only two gates attacked, Tokyo ring holds only 4.9% of all red so cannot pass by that definition. Dev proposes new measure "median brightness 30-60 m from attacked gate / darkest 10%", now ~3.0-3.4. Agree? (2) Day Block 8 approach roads: dense bodies become khaki patches covering the red, edges follow the road. Change? (3) zoom cell 2: red cut into pieces by approach roads outside gates, dark between: looks broken?
2) C-121 phone + PC interface, E:\last-street\docs\play\draft\c121\: map_overview_v1.jpg; states_phone, states_small, states_pad, states_wide in zh and en (8 sheets; each cell left before, right after). Verify ART-011,042,043,044,046,054,061,071,073,082,094,096,121,125. Coordinator: passes by eye.
3) C-114 city ground, E:\last-street\docs\play\draft\c114\: compare-ART117-map_v2.jpg, compare-ART123-roofs_v2.jpg, compare-line_v2.jpg, compare-night_v2.jpg. Verify ART-116,117,122,123,124. Lowered roofs = blank grey plates: ALREADY sent back (to become section-drawing style: thin bone edge, sparse hatching, keep building's own colour) - wait for new picture; if I have a better drawing method say so early.
Numbering continues from ART-163 across rings/rubble first.
## PLAN: batch 1 = C-138 rings + C-133 rubble + C-134; batch 2 = C-121 + C-114.
## Rings first look (v2): night squad rings now very faint (fainter than road paint, lamp pools, foot discs); day amber ring of mine still thick saturated orange (full-health brightness unchanged). Big yellow double ring in gate picture (unknown function, same in old/new/v2) is the brightest ring. Red low-health arc with own-colour outer edge visible day and night. 66% missing segment at night hard to see.

## C-138 RINGS DONE (not handed back). Opened all three v2 pictures. NOT opened: v2_brute_sea115_night.jpg (not asked).
Numbers (life sheet, PC): NIGHT v2 ring stroke L 0.40-0.48 on ground 0.36-0.43 (+0.01..+0.08); road arrow paint 0.95, lamp pool 0.93 -> ring far from brightest: PASS on owner's rule. DAY mine full ring L 0.44-0.46 sat 0.61 on shadow ground 0.26; road paint 0.87; others' bone ring L 0.50-0.62 on 0.36 (brighter than mine in luminance; order kept only by chroma).
Missing segment at 50%: day 66%: L 0.39/sat 0.40 vs present 0.44/0.61 (barely visible); night: 0.46/sat 0.13 vs 0.45/0.26 (nearly invisible). 65% unseen -> predicted unreadable. Red low arc + own-colour edge: reads day, night and on blood field. Gate picture: big yellow double ring = supply drop landing ring (C-104, transient) L 0.72 ~ road lettering 0.75: allowed (warning, transient).
Night: others' foot discs are warm brown with glowing rim same as mine (day: mine orange rim, others plain).
VERDICT rings: PASS, no P0/P1. ART-163 P2 missing segment -> code by WIDTH not brightness (present 3 units, missing hairline 1 unit, same alpha); do not go to 65% by brightness. ART-164 P2 order me>teammate>others by width (mine 2.5-3 px, teammate 2, others 1.5 at PC tactical) + others' day bone ring not lighter than mine. ART-165 P2 others' foot discs neutral ink at night.
## C-133 RUBBLE DONE. Opened v7_sheet_shanghai, v7_sheet_block8, crops of v7_block8 night near 9 now and v7_shanghai day near 9 now, v6_tokyo_225+226 sheet, v5_smallmap before-after, v5_block8-own-map sheet. Measured Block 8 night now: rubble L 0.125 sat 0.29, horde 0.063 sat 0.63, road 0.134 (before rubble 0.092). Separable: yes (2x lighter, greyer, texture scale). Colour part PASS. Tokyo slabs good (reference look).
ART-166 P2 Shanghai concrete = Voronoi cobble texture with dark grout + uniform flat plates: open separate item (slab sizes: 3-5 large 8-12 m, 8-12 medium 3-5 m, rest small; same instances, no extra draws; base texture without grout network; ember glow in gaps not along grout). ART-167 P3 minimap: small rubble degenerates to hollow "0"/"9" blobs at Shanghai scale -> under 10 px drop outline keep 2 hatch strokes.
Next: C-134 (blocker), then hand back batch 1. Then C-121, C-114.

## C-134 DONE (batch 1). Opened: v3-three-cities-night-day, v3-old-new-block8-night, v3-old-new-shanghai-night, v3-old-new-tokyo-night (new half crop), v3-zoom-six-shanghai-night, v3-zoom-six-tokyo-day, v3-wave1-wave6-shanghai, v3-small-map, plus v2-v3-dark-floor-bodies (same folder, not listed; disclosed). NOT opened: v3-pad-shanghai-night.jpg, v3a-heads-too-bright.png.
Numbers: Shanghai night six cells outside-wall mean R: after 0.163/0.091/0.081/0.104/0.125/0.045, before 0.175/0.036/0.031/0.054/0.121/0.039. Wave 1 Shanghai west gate front R 0.33 vs far SW 0.10 (3.4x). Day/night red area (rough mask): block8 18.8/14.4, shanghai 7.2/5.1, tokyo 15.4/10.9 (131-141%).
Verdict: MERGE OK (strictly better). ART-105 RESOLVED (map scale), ART-117 RESOLVED, ART-107 RESOLVED for Block 8 + Shanghai, Tokyo to confirm with new metric; ART-106 PARTIAL: open sea fixed; residual = gate approach corridors (rectangular body-instancing region with field cut): night cells 2-3 dark dotted rectangles with ruler-straight edges at gates; day Block 8 khaki bands following lanes. Same root cause as Q2/Q3.
Q1 metric: drop both old numbers; do NOT divide by darkest 10% (that is the fade edge). Use A = median 30-60 m band outside attacked gate (excluding lit apron) / B = same band along wall >150 m from any attacked gate; line 1.5 <= A/B <= 2.5 per gate; wave 6 all-gates case B = 150-250 m band.
New IDs: ART-168 P1 gate corridor shape + base under bodies; ART-169 P2 far-zoom bodies tinted to tide red (day khaki); ART-170 P3 small-map stray red rectangles (question).
## BATCH 1 HANDBACK = rings (163-165) + rubble (166-167) + C-134 (168-170). Next free: ART-171. REMAINING: C-121 (blocker), C-114.

## BATCH 1 HANDED BACK (rings 163-165, rubble 166-167, C-134 168-170). Next free ART-171.
## NEW (after batch 1): C-104 Tokyo start/won page far-view rework (brown flat plate, straight edges). Order: right after C-134, i.e. BEFORE C-121 and C-114.
Pictures in E:\last-street\docs\play\draft\c104\: after-v11-c104r_tokyo_day_{start,won}_{1920x1080,1133x744}.jpg, after-v11-c104r_tokyo_night_start_{same}.jpg, after-v12-c104r_tokyo_night_won_{same}.jpg; compare-v8-v11-c104r_tokyo-day.jpg; Shanghai spot check after-v10-c104r_shanghai_day_start_1920x1080.jpg.
Coordinator saw: brown plate and straight edges gone; outside the wall = low ruined city receding into grey-purple fog + one broken viaduct; monolith foot melts into fog; passes. Judge: 1) do ruins+fog carry enough weight as "lost zone"; is the night page too dark to read; 2) empty flat strip between wall and ruins: fill or not; 3) Tokyo tower white bands now sand-yellow by day, agent says not his change: restore bone white?; 4) ART-147,148,149 small fixes go to same agent; add anything. Numbering continues (ART-171+). Give three-line verdict plus P grades.
REMAINING after that: C-121 (blocker; map_overview_v1.jpg + states_{phone,small,pad,wide}_{zh,en}; verify ART-011,042,043,044,046,054,061,071,073,082,094,096,121,125), C-114 (compare-ART117-map_v2, compare-ART123-roofs_v2, compare-line_v2, compare-night_v2; verify ART-116,117,122,123,124; lowered roofs already sent back).

## C-104 Tokyo far-view rework DONE (not handed back). Opened: after-v11 tokyo_day_start 1920, after-v11 tokyo_night_start 1920, after-v12 tokyo_night_won 1920 + 1133, after-v11 tokyo_day_won 1920, compare-v8-v11, after-v10 shanghai_day_start 1920. NOT opened: the other 1133x744 ones, v10 tokyo files.
Verdict PASS (brown plate + straight edge RESOLVED). Tower pale band day RGB (171,145,98) vs ball (202,192,166); v8 was white -> ART-171 P2 restore bone. Won-dawn page: sand-beige empty plain with pale ticks between wall and ruins -> ART-172 P2 stain with tide residue (do not build). Day start: no enemy sign outside wall (night has red fringe) -> ART-173 P2 tide stain at wall foot + 2-3 thin smoke columns. Night start ruins L 0.051 vs sky 0.12 invisible -> ART-174 P3 silhouettes break horizon glow. Darkness itself OK (slogan).
Next: C-121 (ART-175+), then C-114.

## C-121 DONE (not handed back). Opened: map_overview_v1; states_phone_zh (overview + 31 after cells + 1 before), states_phone_en (8 cells), states_small_zh (overview + 3 cells), states_small_en (3 cells), states_pad_zh (overview + 2 cells), states_pad_en (2 cells), states_wide_zh (top third at reduced size). NOT opened: states_wide_en; rest of wide/pad/small cells only at overview size.
Verdict PASS, no P0/P1. Status: ART-011 RESOLVED (seen on C-104 Tokyo pages: day "今天守住了/今日减少", night "今夜的灯还亮着"), 042 RESOLVED, 043 RESOLVED (no case of label crossing panel seen), 044 RESOLVED for plates (wording "尸潮还太多" not seen), 046 RESOLVED (but see hint), 054 RESOLVED, 061 RESOLVED by estimate (viewport scale unknown), 071 RESOLVED, 073 RESOLVED earlier, 082 RESOLVED earlier, 094 RESOLVED (amber 击 stamp), 096 NOT SEEN (no EN start page), 121 RESOLVED, 125 RESOLVED (calm map has zero red).
New: ART-175 P2 long-press tooltip appears under the pressing thumb (below grid; covers row 2) -> move to right of grid. ART-176 P2 conditional: bottom hint "点街面走过去，连点两下跑" present in 26/31 states: must fade after first move. ART-177 P3 EN call instruction too long. ART-178 P3 pad bare number without label. ART-179 P3 "选一项强化" grey label no plate.
Next: C-114 (ART-180+).

## C-114 DONE (not handed back). Opened all four: compare-ART117-map_v2, compare-ART123-roofs_v2, compare-line_v2 (+ row-1 day crop), compare-night_v2.
Numbers (roofs after): Tokyo digit vs roof diff ~0.22-0.30 (before 0.57); B8 black plate p5 0.12 kept, text diff ~0.23; lowered cap 0.29-0.30 flat = road 0.20-0.35 (reads as asphalt lot; my old spec 0.25-0.35 neutral caused it: superseded).
Status: ART-116 RESOLVED by picture (motion unseen), ART-117 RESOLVED, ART-122 PARTIAL (whole-building lowering done, no curved edge; cap drawing being redone), ART-123 RESOLVED, ART-124 RESOLVED.
My cap drawing: fill = building wall colour x0.55 (tinted), rim = cut wall band 0.6-0.8 m in wall colour full brightness (not fixed bone), hatch = INK 45 deg world-space one direction, 3 m spacing, 15% day/10% night, never white; keep block number at contrast 0.18-0.25. STYLE: diagonal hatch = "not whole right now".
ART-180 P3: thin vermilion ring around vehicles in lost zone (compare-line row 1): what is it? if disabled supply point use grey slash not red ring.
## BATCH 2 HANDBACK = C-104 Tokyo rework (171-174) + C-121 (175-179) + C-114 (180). Next free ART-181.

## BATCH 2 HANDED BACK (C-104 Tokyo 171-174, C-121 175-179, C-114 180). Next free ART-181.
## NEW: C-148 factory page (my ART-151..154). Pictures E:\last-street-review\gallery\factory-c148\ ; before/after pairs v2_pair_*; previous version in factory-c139. Read-only, deliver within 30 minutes. No badges/flags/federation marks.
Decide: ART-151 acceptance was "after 8 px blur the brightest thing is the button". After: time bar 0.18-0.25, button 0.54, but on PC, pad and phone tank page the brightest is the big bone number (0.61-0.76), which was declared untouchable, so not changed. Does this pass? If not give a fix.
Also answer: 1) C-154 is changing the landing ring (ART-148). Tech reviewer found the underfoot ring is a 0.52 m wide black ring, night opacity only 54%, will be made same as day; the big landing ring also has an inner pale black layer ~8% at night: deepen too? 2) When all five sections are built, "五段都建好了" sits very close to the rule line of "记录" below: change?
Numbering from ART-181.

## C-148 factory page - findings so far (not yet reported)
- blur 8px (after half): pad full ammo / pc full tank / phone full tank / pad run ammo -> brightest overall L0.88 sat0.11 = bone big number; brightest amber L0.74 = deliver button everywhere. small full ammo -> button is brightest overall.
- pad bar mean: before L0.64 (220,154,79) -> after 0.49 (169,118,60); button 0.69 (239,167,85). Coordinator figures: bar 0.18-0.25, button 0.54, big number 0.61-0.76 (other formula).
- ruling ART-151: PASS, restate acceptance: brightest saturated (amber) block after blur = button; bone lettering excluded; big number untouched.
- Q2 spacing: pc full tank after: "五段都建好了。" sits ~3-6px above next rule line -> fix, gap = other section gaps. New ID from ART-181.
- Q1 landing ring inner 8% night ink: answer pending (no picture).
- still to open: run pair (ART-152), EN pair (ART-153), phone/small ammo (ART-154), v2_small_five_ammo_zh.png
- C-148 final: ART-151 RESOLVED (bar cell face rel-lum 0.26 vs button 0.54, bone 0.76; acceptance restated: brightest amber block = button, bone text excluded). ART-152 RESOLVED (empty cell 35,43,51 vs bg 4,6,8 = 1.41:1; PC ammo 63 cells, phone tank 42). ART-153 RESOLVED (FULL stamp, Crew: Zhou). ART-154 RESOLVED (first chip 180/12 shown; 360 hidden only on phone ammo where now-line overlaps).
- New: ART-181 P3 gap under "五段都建好了" (3 px on PC; make 16-20 CSS px). ART-182 P3 phone full state: 64 CSS px empty gap between button and bar (flag slot) -> 24 px when no flag.
- Q1 answer: do not deepen whole interior of landing ring; keep <=12%; put ink backing under the ring line same as day. No picture seen.
- Handback delivered for C-148. Next free ID: ART-183.

## NEW TASK (after C-148 handback): two items, read only E:\last-street-review (refreshed to 9413afc). Read Project\CLAUDE.md section 1 first. No badges/federation marks/flags. IDs from ART-183. 30 min. List unopened pictures.
1) C-114 round 3 lowered-roof caps (ART-122 rest, ART-180): gallery\city-c114\ compare-caps_v3b, strip-walk_v3, caps-320px_v3, v16_lost_block8_day_street, compare-blood-map_v3b. Method: building colour x0.55, 0.7 m rim at wall brightness, ink 45deg hatch, number kept; sight-blocking buildings drop to 3 m, near ones 12 m (main session decided). Judge: (1) night Tokyo 20-4 brick caps reddish - confusable with vermilion=alarm / blood? (2) Shanghai grey brick cap vs road differ only .06, Tokyo 36-8 and 34-9 close to shaded road - are rim + hatch enough? (3) number contrast three places slightly over (.26 .28 .32, target .18-.25) - tighten? (4) disabled supply point now grey slash - recognisable as disabled in battle camera? (5) during 0.25 s raise/lower whole building briefly windowless plain wall colour (strip-walk cells 3, 7) - acceptable?
2) C-145 portal home + armoury + archive pages: gallery\portal-c145\ v3_* (portrait, landscape iPad, phone, small, EN, London and Paris under attack) and v2_after_* (armoury, archive, silhouettes, city cards, register page). Compare with my earlier opinions on portrait home. Known, do not write: landscape EN ALIVE number misaligned with name; silhouette page ground shows small black triangles at both corners.
Filed: ART-151 acceptance rewritten, 151-154 closed. Landing ring: interior not deepened, ink under line -> C-154, two night pictures will come.
## C-114 r3 caps findings (not yet reported)
- Opened: compare-caps_v3b (all 4 rows full res), strip-walk_v3 (cells 3,7 zoomed), caps-320px_v3, v16_lost_block8_day_street, compare-blood-map_v3b. Not opened: compare-caps_v3, compare-blood-map_v3 (superseded).
- Q1 Tokyo night 20-4: cap fill (53,22,27) hue 351 sat .58 L .11, red rim brighter; Block 8 night blood plate (85,22,21) hue 1 sat .75 L .14. Two flat red rectangles = same as blood field. FAIL -> ART-183 P1: warm-hue caps: after night grade sat <= .30, hue out of 340-15; mix 50% to neutral; rim same.
- Q2 Shanghai day grey cap L .26-.29 vs asphalt .35, pavement .66; Tokyo day 36-8/34-9 cap .26-.27 vs shaded road .21. Reads OK thanks to rim+hatch+number+shadow; PASS. 320px sheet: caps still read as plates (rim survives, hatch faint).
- Q3 numbers: accept <= .28, clamp the .32 one. P3.
- Q4 disabled supply grey slash: could not find any slash in v16 (found red/amber pole lamps on slot crates 10/11/12/16, vans without marks, long thin pale diagonal lines over lost zone unattributed). FAIL as recognisable -> ART-184 P2 spec.
- Q5 transition plain wall 0.25 s: acceptable (cells 3,7 look like white blank boxes in still); P3 optional: keep window texture during move / or cross-fade; not required.
- Shanghai night caps L .11-.12 on road .36: fine. Block 8 day/night fine. Shanghai brick cap day (79,42,31) hue 14 sat .61 = brown, ok by day.
## C-114 r3 + C-145 FINAL (handback with handover section). Next free ID: ART-193.
- C-114: ART-183 P1 Tokyo night red caps (fill 53,22,27 hue351 sat.58 vs blood 85,22,21). ART-184 P2 disabled supply slash not findable in v16. ART-185 P3 number contrast clamp <=.28. ART-186 P3 transition white box. Q2 pass, Q5 acceptable.
- C-145: pass, no P0/P1. ART-187 P2 portrait pad bottom cut/overlap. ART-188 P2 dog pack silhouette tangle. ART-189 P3 London/Paris ring tiny. ART-190 P3 thumb row clipped. ART-191 P3 EN phone header crammed. ART-192 P3 collection counts differ.
- Resolved on sight: ART-031, 033, 034(thumbs), 036, 037, 039, 040, 087, 126, 127, 128(globe page only), 130, 132.

## NEW TASK (after r3/C-145 handback, 19:26): C-151 squad rings, rework of ART-163/164/165. Pictures (explicit exception, pictures only): E:\last-street\docs\play\draft\c151\ : v1_three-rings_day_pc_before-after, v1_three-rings_night_pc_before-after, v1_three-rings_night_pad_play-distance, v1_grey_order_pc, v1_feet_only_night. Judge specially: at night play distance is the missing-health hairline too faint (may raise .333 to ~.45, thicker not brighter). Owner: rings must not be the brightest thing on the street. Due 19:45. IDs from ART-193.
## C-151 rings DONE (handback 19:35). Opened: v1_three-rings_night_pc_before-after, v1_three-rings_night_pad_play-distance, v1_three-rings_day_pc_before-after, v1_feet_only_night, v1_grey_order_pc. Not opened: v1_life66_at-320px, v1_life66_crop_at-320px, day/night pad before-after, day pad play-distance, day/night pc play-distance, process/.
- ART-163 RESOLVED by day; night hairline too faint at play distance -> agree .333 -> .45 plus floor of 1 device pixel (ART-193 P3). ART-164 RESOLVED (width order me > teammate > others, grey check). ART-165 RESOLVED (others' foot discs neutral ink, orange rim only mine).
- Next free ID: ART-194.
