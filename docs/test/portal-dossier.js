(()=>{var au=Object.defineProperty;var ou=(i,e)=>{for(var t in e)au(i,t,{get:e[t],enumerable:!0})};var Sl=`.room{--acc: var(--lamp);--fill: var(--lamp)}#foes{--acc: var(--cold);--fill: var(--alarm)}.room .top .tools{margin:0}.room .top{border-bottom-color:var(--line)}#foes .top{box-shadow:inset 0 -3px 0 var(--alarm)}#arsenal .top{box-shadow:inset 0 -3px 0 var(--lamp)}.room .scroll{overflow:hidden;touch-action:none;display:grid;grid-template:minmax(0,1fr) auto auto auto / 24.5rem minmax(0,1fr) 16.75rem;gap:0 2rem;padding-top:0;padding-bottom:calc(1.5rem + var(--sb))}.view{position:absolute;inset:0}.view canvas{position:absolute;left:0;top:0;width:100%;height:100%;display:block;cursor:grab;touch-action:none}.view canvas:active{cursor:grabbing}.view canvas:focus-visible{outline-offset:-4px}#arsenal .marks{z-index:1}@media(min-width:900px)and (min-height:561px),(min-width:701px)and (min-height:561px)and (orientation:landscape){#arsenal .view:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,#040608e6 0,#040608cc 20%,#04060800 38% 68%,#040608cc 82%,#040608e6),linear-gradient(0deg,#040608eb 0,#040608cc 15%,#04060800 32%)}#arsenal .view.posed:after{background:linear-gradient(90deg,#040608db 0,#0406089e 16%,#04060800 34%),radial-gradient(ellipse 27% 25% at 94% 73%,#040608eb 0,#040608d6,#04060800),linear-gradient(0deg,#040608f0 0,#04060899 14%,#04060800 26%)}.view .fam{top:-4rem}.hasfam .strip{margin-left:17.75rem}}.free{grid-area:1 / 2;margin:2.125rem 0 1.625rem;position:relative;pointer-events:none}.none{position:absolute;inset:0;display:grid;align-content:center;justify-items:center;gap:1.625rem;text-align:center}.none .seal.tall{height:9.375rem;transform:rotate(-4deg)}html[lang=en] .none .seal.tall{writing-mode:horizontal-tb;width:auto;height:auto;padding:.875rem 1.375rem;font-size:1.375rem}.none p{max-width:23.75rem;font-size:max(14px,.9375rem);line-height:1.8;color:var(--soft);text-wrap:balance}.none.heard{transform:translateY(18%);gap:1.125rem}.rumour{font-size:2.875rem;line-height:1.25;color:var(--bone)}html[lang=en] .rumour{font-size:2.375rem}.gonepic{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);text-align:center;background:var(--ink);padding:.875rem 1.375rem}.gonepic .zh{font-size:1.375rem}.gonepic p{font-size:max(var(--min),.8125rem);color:var(--dim)}.gonepic .pick{margin:.875rem 0 0}.view .fam{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 60%}.view.posed canvas,.view.posed .marks,.view.posed .sizes,.view.posed .deck{visibility:hidden}.famcard{grid-area:2 / 1 / 5 / 2;position:relative;z-index:1;width:17.25rem;padding:0;overflow:hidden;border:1px solid var(--dim);background:#0a0e12;text-align:left}.famcard img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 62%}.famcard:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,#040608f0 0,#040608cc 22%,#04060800 58%)}.famcard .zh{position:absolute;z-index:1;left:.75rem;bottom:.5rem;font-size:max(14px,1.1875rem);line-height:1.35;letter-spacing:.04em;color:var(--bone);white-space:nowrap}.famcard:hover{border-color:var(--bone)}.famcard.on{border-color:var(--lamp)}.famcard.on:after{box-shadow:inset 0 3px 0 var(--lamp)}.famcard.on .zh{color:var(--lamp)}html[lang=en] .famcard .zh{font-size:max(13px,1rem);letter-spacing:0}.id h2.two{font-size:3.875rem;line-height:1.2}html[lang=en] .id h2.two{font-size:3.125rem;white-space:normal;max-width:24.5rem}.marks{position:absolute;inset:0;pointer-events:none;visibility:hidden}.marks.on{visibility:visible}.marks svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.marks polyline{fill:none;stroke:var(--acc);stroke-width:1;opacity:.62}.marks rect{fill:var(--acc)}.m{position:absolute;left:0;top:0;white-space:nowrap;font:900 max(13px,1rem)/1.3 var(--serif);letter-spacing:.04em;color:var(--bone);padding:0 .125rem}.m span{background:#040608b8}.marks .far{opacity:.28}html[lang=en] .m{letter-spacing:0}.lside,.rside{position:relative;pointer-events:none;min-width:0;display:flex;flex-direction:column}.lside{grid-area:1 / 1;justify-content:space-between;padding:2.125rem 0 1.625rem;gap:1rem}.rside{grid-area:1 / 3;padding:2.5rem 0 1.625rem;justify-content:space-between;gap:1rem}.id .small{display:flex;gap:.75rem;align-items:baseline;font-size:max(var(--min),.8125rem);letter-spacing:.1em;color:var(--dim)}.id .small span+span{padding-left:.75rem;border-left:1px solid var(--line)}#foes .id .small span:first-child{color:var(--alarm)}.id h2{font-size:5.5rem;line-height:1.06;margin:.375rem 0 .25rem -.1875rem;white-space:nowrap}.id h2.long{font-size:3.875rem;line-height:1.2}.code2{display:flex;align-items:baseline;gap:.75rem}.code2 .zh{font-size:1.5rem;color:var(--acc);letter-spacing:.04em;line-height:1.4}.code2 .en{font-size:max(var(--min),.75rem);color:var(--dim)}.id p{margin-top:.5rem;font-size:max(14px,1rem);line-height:1.7;color:var(--soft);max-width:23.125rem;text-wrap:pretty}html[lang=en] .id h2{font-size:4rem;line-height:1.15}html[lang=en] .id h2.long{font-size:3.125rem}html[lang=en] .code2 .zh{font-size:1.1875rem;letter-spacing:0;line-height:1.35}html[lang=en] .id p{line-height:1.55}.bars{width:20.625rem;max-width:100%;display:grid;gap:.8125rem}.b>div:first-child{display:flex;align-items:baseline;justify-content:space-between;gap:.625rem;margin-bottom:.3125rem}.b .zh{font-size:max(14px,1.0625rem);letter-spacing:.06em;line-height:1.4}.b small{font-size:max(var(--min),.8125rem);color:var(--dim);font-variant-numeric:tabular-nums;text-align:right}.room .bar i{background:repeating-linear-gradient(90deg,var(--fill) 0 2px,transparent 2px 4px)}html[lang=en] .b .zh{font-size:max(13px,.9375rem);letter-spacing:0}.trait{max-width:23.25rem}.room .k{margin:0 0 .375rem;padding-top:.625rem}.room .k .zh{color:var(--lamp);font-size:max(13px,.9375rem)}#foes .k .zh{color:var(--bone)}.trait h3{font-size:1.5rem;line-height:1.4}.trait>p{font-size:max(13px,.875rem);line-height:1.7;color:var(--soft);text-wrap:pretty}.trait>p+p{margin-top:.1875rem;color:var(--dim)}html[lang=en] .trait h3{font-size:1.25rem}html[lang=en] .trait>p{line-height:1.5}.tale{display:grid;grid-template-columns:auto 1fr;gap:0 .625rem;align-items:baseline;margin-top:.75rem;padding:.5rem .625rem;border:1px dashed var(--line);font-size:max(var(--min),.78125rem);line-height:1.6;color:var(--dim);background:#04060899}.tale b{font:900 max(var(--min),.8125rem)/1.6 var(--serif);color:var(--dim)}.tale small{font-size:max(var(--min),.75rem);color:var(--faint);white-space:nowrap}html[lang=en] .tale{grid-template-columns:1fr;line-height:1.45}.nums>div{border-top:1px solid var(--line);padding:.5rem 0 .8125rem}.nums dt{font-size:max(var(--min),.8125rem);letter-spacing:.08em;color:var(--dim);line-height:1.6}.nums dd{display:flex;align-items:baseline;gap:.5rem}.nums .num{font-size:3.625rem;line-height:1.02}.nums dd>small{font-size:max(var(--min),.8125rem);color:var(--dim)}.nums .num small{font:900 .42em var(--serif);color:var(--dim);margin-right:.375rem}.nums .num .zh{font-size:2.125rem;line-height:1.5;letter-spacing:.02em;white-space:nowrap}html[lang=en] .nums .num .zh{font-size:1.75rem}html[lang=en] .nums .num small{font-size:.38em}.nums .sub{font-size:max(var(--min),.78125rem);line-height:1.5;color:var(--faint)}.found span{display:inline-block}.set p{font-size:max(var(--min),.78125rem);line-height:1.6;color:var(--dim);text-wrap:pretty}.set .edge{display:flex;flex-wrap:wrap;gap:.3125rem .625rem}html[lang=zh] .set .edge{row-gap:.125rem}.set .edge p{flex:1 0 100%;min-width:0}.set .edge b{font-size:1.5rem}html[lang=en] .set .edge b{font-size:1.1875rem}.set .edge p{font-size:max(var(--min),.8125rem);min-height:0;line-height:1.55}.set .pick{pointer-events:auto;margin:0 0 .5625rem;height:max(46px,3rem)}.set .go2{background:var(--lamp);border-color:var(--lamp);color:var(--ink)}.set .go2:hover{background:var(--bone);border-color:var(--bone);color:var(--ink)}.set .mine{border-color:var(--lamp);color:var(--lamp);background:#040608b3}.sys{grid-area:2 / 1 / auto / -1;position:relative;display:flex;justify-content:center;gap:0;min-height:max(44px,2.875rem);margin-bottom:.875rem;pointer-events:none}#foes .sys:empty{visibility:hidden}.sys button{pointer-events:auto;display:flex;align-items:center;justify-content:center;gap:.625rem;min-width:9.375rem;height:max(44px,2.875rem);padding:0 1.125rem;border:1px solid var(--line);background:#0a0e12;color:var(--dim);font-size:max(13px,.9375rem);white-space:nowrap}.sys button+button{margin-left:-1px}.sys i{font-style:normal;white-space:pre}.sys button>span:not(.mark){display:block}.sys .mark{--w: var(--chip)}.sys .mark svg{fill:var(--faint)}.sys small{font-size:max(var(--min),.75rem);color:var(--dim)}.sys button:hover{color:var(--bone)}.sys .on{color:var(--bone);border-color:var(--lamp);position:relative;z-index:1;box-shadow:inset 0 -3px 0 var(--lamp)}.sys .on .mark svg{fill:var(--bone)}#foes .sys .on{border-color:var(--bone);box-shadow:inset 0 -3px 0 var(--bone)}.kinds{grid-area:3 / 1 / auto / -1;position:relative;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:.5rem;margin-bottom:.375rem}.kinds:empty{display:none}.kinds>*{min-width:0;height:max(44px,2.375rem);display:flex;align-items:center;gap:.5rem;padding:0 .75rem;border:1px solid var(--line);border-bottom:0;background:#0a0e12;white-space:nowrap}.kinds .zh{font-size:max(13px,1rem);letter-spacing:.04em;color:var(--dim)}.kinds button:hover .zh{color:var(--bone)}.kinds .on{border-color:var(--dim);box-shadow:inset 0 3px 0 var(--bone)}.kinds .on .zh{color:var(--bone)}.kinds .gone{border:1px dashed var(--faint);border-bottom:0;background:none}.kinds .gone .zh{color:var(--faint)}.kinds .gone{flex-direction:column;justify-content:center;align-items:flex-start;gap:0}.kinds .gone .zh{line-height:1.25}.kinds .gone small{line-height:1.2}.kinds .gone small{font-size:max(var(--min),.6875rem);color:var(--faint)}html[lang=en] .kinds .zh{font-size:max(12px,.875rem);letter-spacing:0}.strip{grid-area:4 / 1 / auto / -1;position:relative;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:.5rem}.strip button{display:grid;grid-template:3.125rem auto / 1fr auto;align-items:end;gap:.3125rem .5rem;padding:.625rem .75rem .5rem;border:1px solid var(--line);background:#0a0e12;position:relative;min-width:0}.strip i{grid-column:1 / -1;justify-self:center;width:6.5rem;max-width:100%;height:3.125rem;background:#7f7c73;-webkit-mask:center / contain no-repeat;mask:center / contain no-repeat}#foes .strip i{background:#7d8790}.strip i.nil,#foes .strip i.nil{background:none;border-bottom:1px dashed var(--line);-webkit-mask:none;mask:none}#foes .strip .gap{grid-column:auto;width:auto;height:auto;justify-self:stretch;background:none;border:1px dashed var(--faint);border-top:0;margin-top:-.375rem;-webkit-mask:none;mask:none}.strip .zh{font-size:max(14px,1.0625rem);letter-spacing:.02em;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--soft)}.strip small{font:500 max(var(--min),.75rem)/1.5 var(--cond),var(--sans);font-family:var(--cond),var(--sans);color:var(--dim);white-space:nowrap}.strip button:hover{border-color:var(--dim)}.strip .on{border-color:var(--lamp);box-shadow:inset 0 3px 0 var(--lamp);background:#10151a}#foes .strip .on{border-color:var(--bone);box-shadow:inset 0 3px 0 var(--bone)}.strip .on .zh{color:var(--bone)}#arsenal .strip .on i:not(.nil){background:var(--lamp)}#foes .strip .on i:not(.nil){background:var(--bone)}.strip .off .zh{color:var(--faint)}#foes .strip .off{background:#141a20}#foes .strip .half{background:#1b232b}#foes .strip .half i{background:#000}html[lang=en] .strip .zh{font-size:max(12px,.90625rem);letter-spacing:-.01em}@media(min-width:701px)and (max-width:1240px)and (orientation:landscape),(min-width:900px)and (max-width:1240px){.room .scroll{grid-template-columns:23.25rem minmax(0,1fr) 14.75rem;gap:0 1.25rem;padding-left:calc(1.75rem + var(--sl));padding-right:calc(1.75rem + var(--sr));padding-bottom:calc(1.125rem + var(--sb))}.id h2{font-size:5.25rem}.strip button{padding:.5rem .5rem .375rem}.strip small{font-size:12px}.room .top .tools button{font-size:13px}}@media(min-width:701px)and (min-height:561px)and (max-height:720px)and (orientation:landscape){.lside,.rside{padding-top:1.125rem;padding-bottom:.875rem}.free{margin-top:1.125rem}.strip button{grid-template-rows:2.375rem auto}.strip i{height:2.375rem}.nums .num{font-size:3rem}.nums>div{padding:.3125rem 0 .4375rem}.bars{gap:.4375rem}.id h2{font-size:4.375rem}.sys{margin-bottom:.5rem}}@media(max-width:1240px){.famcard{width:13.75rem}.hasfam .strip{margin-left:14.25rem}}@media(min-width:701px)and (max-height:560px){.room .scroll{overflow-y:auto;touch-action:pan-y;display:grid;grid-template:none / 46% minmax(0,1fr);grid-auto-rows:max-content;gap:0 20px;padding:0 max(16px,var(--sr)) calc(16px + var(--sb)) 0;align-content:start}.lside,.rside{display:contents}.free{display:none}.room .scroll>*,.lside>*,.rside>*{grid-column:2;grid-row:auto;pointer-events:auto}.room .scroll>.view{grid-column:1;grid-row:1 / span 9;position:sticky;top:0;height:calc(100vh - 44px);height:calc(100dvh - 44px);touch-action:none}.room .free:has(.none:not([hidden])){grid-area:1 / 1 / span 9;display:grid;place-items:center;position:sticky;top:0;margin:0;height:calc(100vh - 44px);height:calc(100dvh - 44px)}.id{padding-top:12px}.id h2{font-size:44px}.id h2.long,html[lang=en] .id h2{font-size:34px}html[lang=en] .id h2.long{font-size:28px}.code2 .zh{font-size:18px}.bars,.trait,.set{width:auto;max-width:none;margin-top:14px}.nums{display:grid;grid-template-columns:1fr 1fr;gap:0 16px;margin-top:14px}.nums .num{font-size:32px}.nums .num .zh{font-size:20px}.famcard{order:-1;width:auto;height:64px;margin-top:10px}.famcard img,.view .fam{object-position:64% 50%}.famcard .zh{left:10px}.hasfam .strip{margin-left:0}.id h2.two{font-size:44px;line-height:1.06}html[lang=en] .id h2.two{font-size:28px;line-height:1.2}.hasfam :is(.nums,.bars,.trait):empty{display:none}.lside>.id{order:-4}.sys{order:-3;margin:12px 0 0;justify-content:stretch}.sys:empty{display:none}.sys button{flex:1;min-width:0}.sys i{display:none}.kinds{order:-1;grid-template-columns:repeat(3,1fr);gap:6px;margin:10px 0 0}.kinds>*{grid-column:auto!important;border-bottom:1px solid var(--line);padding:0 8px}.kinds .gone{border-bottom:1px dashed var(--faint)}.strip .gap{display:none}.strip{display:flex;overflow-x:auto;margin:10px 0 0;order:-2;touch-action:pan-x pan-y;scrollbar-width:none}html[lang=en] .strip button{width:116px}.strip button{flex:none;width:104px;grid-template-rows:30px auto;padding:6px 8px 4px}.strip i{height:30px;width:70px}.strip small{display:none}.none{position:static}.none.heard{transform:translateY(17vh);gap:6px}.rumour{font-size:28px}html[lang=en] .rumour{font-size:21px}.none.heard p{max-width:230px;line-height:1.5}}@media(max-width:700px),(max-width:899px)and (orientation:portrait){.room .scroll{display:flex;flex-direction:column;overflow-y:auto;touch-action:pan-y;padding:0 0 calc(24px + var(--sb))}.lside,.rside{display:contents}.free{display:none}.room .scroll>*,.lside>*,.rside>*{pointer-events:auto;flex:none}.bars,.trait,.set,.nums,.id{width:auto;max-width:none;margin-left:var(--side);margin-right:var(--side)}.id{order:0;padding-top:14px}.id h2{font-size:46px;margin:2px 0 0 -2px}.id h2.long,html[lang=en] .id h2{font-size:38px}html[lang=en] .id h2.long{font-size:31px}.code2{margin-top:3px}.code2 .zh{font-size:19px}.id p{margin-top:2px}.view{order:1;position:relative;inset:auto;height:min(78vw,40vh,40dvh)}.room .free:has(.none:not([hidden])){order:1;display:grid;place-items:center;height:min(78vw,40vh,40dvh);margin:calc(-1*min(78vw,40vh,40dvh)) 0 0;pointer-events:none}.view canvas{touch-action:pan-y}.sys{order:2;margin:0 var(--side) 10px}.sys:empty{display:none}.sys button{flex:1;min-width:0;padding:0 6px;gap:6px}.sys i{display:none}#foes .sys:empty{display:none}.kinds{order:3;grid-template-columns:repeat(3,1fr);gap:6px;margin:0 var(--side) 10px}.kinds>*{grid-column:auto!important;border-bottom:1px solid var(--line);padding:0 8px}.kinds .gone{border-bottom:1px dashed var(--faint)}.strip .gap{display:none}.famcard{order:2;width:auto;height:84px;margin:0 var(--side) 10px}.famcard .zh{left:12px;bottom:6px}.view .fam{object-position:64% 50%}.hasfam .strip{margin-left:0}.id h2.two{font-size:46px;line-height:1.06}html[lang=en] .id h2.two{font-size:31px;line-height:1.2}.hasfam :is(.nums,.bars,.trait):empty{display:none}.strip{order:3;display:flex;overflow-x:auto;gap:8px;padding:0 var(--side);touch-action:pan-x pan-y;scrollbar-width:none}html[lang=en] .strip button{width:116px}.strip button{flex:none;width:108px;grid-template-rows:34px auto;padding:8px 8px 5px}.strip i{height:34px;width:80px}.strip small,.strip .off small{display:none}.nums{order:4;display:grid;grid-template-columns:1fr 1fr;gap:0 18px;margin-top:18px}.nums .num{font-size:38px}.nums .num .zh,html[lang=en] .nums .num .zh{font-size:22px;white-space:normal}.bars{order:5;margin-top:10px}.trait{order:6;margin-top:20px}.set{order:7;margin-top:20px}.none .seal.tall{height:110px;width:46px;font-size:24px}.none.heard{transform:translateY(22%);gap:6px}.rumour{font-size:34px}html[lang=en] .rumour{font-size:23px}.none.heard p{max-width:250px;line-height:1.5}.room .top .tools{margin-left:auto}.room .top .grow{display:none}}@media(min-width:701px)and (max-width:899px)and (orientation:portrait){.strip button{width:116px}html[lang=en] .strip button{width:138px}.nums{gap:0 32px}}
/* Made by src/portal/dossier/font.py. Do not edit. Noto Serif SC, SIL OFL 1.1: src/portal/FONTS.md */
@font-face{font-family:"LS Serif";font-weight:900;font-display:swap;unicode-range:U+3001,U+4E58,U+4E89,U+4ED8,U+4F53,U+4FA7,U+514B,U+5168,U+5175,U+517D,U+51B2,U+5203,U+5217,U+529B,U+529F,U+52A8,U+5347,U+5386,U+538B,U+539A,U+53CC,U+53D1,U+53EB,U+53EF,U+540A,U+540E,U+5410,U+5458,U+547C,U+54EA,U+55B7,U+5668,U+566C,U+56CA,U+574F,U+5757,U+5766,U+578B,U+5854,U+5916,U+5934,U+5954,U+5A01,U+5BA4,U+5BB6,U+5BDF,U+5BF9,U+5BFC,U+5C04,U+5C0F,U+5C16,U+5C38,U+5C3E,U+5DE2,U+5DE8,U+5DEE,U+5EA6,U+5F39,U+5F62,U+6027,U+6210,U+6253,U+6284,U+62A4,U+62D4,U+6302,U+6362,U+63A0,U+63A8,U+649E,U+6570,U+65AD,U+65CB,U+65E0,U+660E,U+673A,U+677F,U+67AA,U+67F1,U+6868,U+6881,U+68D5,U+6A21,U+6B65,U+6BB5,U+6BCF,U+6C34,U+6C49,U+6CB9,U+6CC4,U+6DB5,U+706B,U+7089,U+70AE,U+718A,U+7259,U+725B,U+7279,U+72D0,U+72D7,U+732A,U+7360,U+7532,U+76AE,U+76F4,U+77E5,U+77ED,U+7838,U+7891,U+798F,U+7A0B,U+7B14,U+7B52,U+7BA1,U+7BAD,U+7BB1,U+7F1D,U+7F6E,U+7FA4,U+7FFC,U+8010,U+80A2,U+80A9,U+80C1,U+80CC,U+80F8,U+819B,U+81C2,U+8231,U+8239,U+824F,U+836F,U+884C,U+8865,U+88AD,U+88C5,U+89C1,U+89C2,U+8C61,U+8C89,U+8D70,U+8D8A,U+8DEF,U+8EAB,U+8F66,U+8FD8,U+901F,U+9053,U+90FD,U+9178,U+91CF,U+94F2,U+952E,U+957F,U+95FB,U+961F,U+9632,U+9635,U+969C,U+9730,U+9876,U+989D,U+9996,U+9A76,U+9A7E,U+9ED1,U+9F50;src:url(data:font/woff2;base64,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) format("woff2")}
`;var _l={"herd.cn":"data:image/webp;base64,UklGRsgBAABXRUJQVlA4WAoAAAAQAAAAmwAAOQAAVlA4TKoBAAAvm0AOECcQEQKBFG52EYasSJIcycoTACSAs7YDIAEo58/p7XSP6rr3HdF/B24jKVL2cBh6arq/kCRJkiRJkiRJkiSBJEmSJEmSJEmSJEmSJEmSJMkf4e4XNwslfrGUve24v8r93VXur+7vTxvz054UAIBhYifwBQBw7HV/f381gQkFvpf9XQbwjNZaa6211tr7CRxYidXVWi8zjetq7N/E3/MbvOQcs4k/zesyoJdqFLD+y/ntRnmMzvzPew1cdOGoCp5+OD+PidfpPzrZ3HvYp7G3k0r8mMmu1KnsSJ3MdupsjujVHEPfOOIFKJTaCcRaag1GNajC0OX/h04KqzEoXxmOSt/5vkxv41V+Fcrt3Z/hwJRpa9S++cmrTjAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwIqdl7iPBspoV0chgSj2P4XoIrJBdYqIznjlXkLGIirdR1L/rrcqsto1U8YrWPMXp5t8F6asBxLX86+S9ZDqdvpl8rMjWJzvEAQ=","herd.us":"data:image/webp;base64,UklGRn4BAABXRUJQVlA4WAoAAAAQAAAAmwAAOQAAVlA4TGABAAAvm0AOECcQEQKBFG52EQbs2LadNluhAKcC5DcqAPupgLT77wlMuo9rviP678Bt20jSzOzZu06afAEAAAAAAAAAAFQPAAAAAAAAAAAAwD/iu5SPCccNB/9ba621qqqqqqraZEZPPc2N4qKqBji32BBVVXVneOm1lFJKKaWUZ5yvxkXGJSNcN+kn1OxaEYcl1rXkPtrHcIFHc8KyWMPIvNcs32tEQ8mGxHAYDfE2+JlEBtATb6O5NcU6ycKbNzVCyJpWi7vBvVpjsWebUovq35wlAaWi94Fp+Km1nkzD2PumYPYM2SHGFrxrvOe5J0f5TjE2mjyMSiZqaBSMJWL4nIrel6Z6Sm/N+/Q+dX+57nsy3pJxSUa3az83CAXah3updD6EY4uNbB1PRX9qHNemcvnTnDPP2dY4imqQ+M3Edx85XkalRxlLl+Pn0Zc+8P4LQfPUTNPHNHfP0d/jtJiiJGgF","herd.ru":"data:image/webp;base64,UklGRqwBAABXRUJQVlA4WAoAAAAQAAAAmwAAOwAAVlA4TI4BAAAvm8AOECcQEQKBFG52EQbsSJJkNcVhABOBAdIDAwSLAVf779PqzVvt2xldfxH9d+BIbtus0wtFUOSJ0hMAAAAAAAAAAB6SBAAAAAAAAAAAAMAwJB1j7X3M9nYL7pIkSQGjXEspZeHxbenAMF7S0czMzMzMzFwQJEmSpLG4iZAkSZIkSes5T5lYm1puUkoppZRSZpuvtYxP1Gmapmk0hzkW65JiHb3TtF9ZLrmohTIUe+o2bcPoc/JcB1tJ/3evo11P9v7aNX/yGMCYjD9tnI/PRr7G12cpmzG8DazJJVmEo9at+18N95pPhwuHT/UOba5Z4f4TQVdVO1cOTnFiVK2Li5SAy/x7L7ORNMTMx9vZiXz4KhMPzyws7fyKXFJRh0zy0PgsD7MeJOOZiVld0uA7xEzUTzOR6O70pWrWT0Z/vYStbske/p8E9AEDNms/WtX0r0RRbaNbihIpfjeBHW2nFEb2x5neuFbl8/ggC9tm6z/gIGHAQUNr/9XM+ODWfdFlBGfVHNLlnqfRn8VbAQ==","mule.cn":"data:image/webp;base64,UklGRhoCAABXRUJQVlA4WAoAAAAQAAAAmQAASgAAVlA4TPwBAAAvmYASECcQEQKBFG52EYbkSJIcyckjAmCAE4AKAGBOAOb667Rsurqnjzwj+u/AbSRFyuEslmYb5wlJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkuQmSTINtz8Tfnn5PQ2v4Hl/7td1/QCcHXq7B+u6rut6ua9BcfI77RuAAsV5u56Kv1ejrl+gqO5q6Gnbl7ypMda6Gz8/RwaElMfHDf/b5qWk8a2f97q7XJc0DrDpOn+WZVkeHx8fl2VZluWkwh60fLsx5QMGQz/Pc3HXsMNiCBrDeeg/MOBn6KA/Wv2HoRfoSjnHs6fhH3ag6r7HW07DA/biqn38GwMYFSqujg97X7btBnuwneC2vWwC9jDBrqrgskybhItq4Uvi4kazUN6/lx+f7Z2K42eawXx8fGG8f2G8TcTR7WY6re0re4f4k3nP9BcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYK4dH18Sr3Nx7sDThISD050K1/d65O901zr1yD84LdwdONXnNZlnTVNviHsvUjvkvpdTffXarCJ6mqn2ekatfWyyvTTRbsDGNzo9knrbnGbBVlqcqs5Vc/VmnNLKnhGNa2uJZbuQbo3HDLeV9qwOna0ADT650KO1HuKYk7eUVjT1f3qU9mg6LLKMfHd5w7J4XupLZlWlD56XTSEB","mule.us":"data:image/webp;base64,UklGRuoBAABXRUJQVlA4WAoAAAAQAAAAmgAASgAAVlA4TMwBAAAvmoASECcQEQKBFG52EQbs2HYcRRcTAAMEYANg0QaAUf45jeuW1MJ8RvSfgdtGirLHuDT4BAAAAAAAAAAAAAAAAAAAAAAAgDsAvwWquoyo3V8kqrp21+4WzL7z1u7k/95VRFVVNeZwZ63ORkRERCZXItmbe0JVVVVVgzHX6tCMgKnbFnMXVR91EPWt1FxoTn1vns+fgJVDXlcxR70kGua7h4CpbpMeYwWXITza4BhTn2R3Xdd13YLJe/dFBC8jxvaVV7saiyT0JzU5PJ1Op1sSPI3bOQadp6qq44JD85quTNR0KwzmWFVbUnl/HNLGlEzkqAhaUNNFRc2egrlWycDoJs2ndRbmx0lYfDamLk8a+GwkuzzTMGmYWrA8jOKXifGhX5AUBuSQafM/WTMd3pOhPx9Z3IJsvLJ8OxtMnQyzbPrURl8ng2YYTMcEcxvHRIeIiIiIiIiIFLIWvRZwuHjTLqjW6tGHHN40SZ2C9zmGQHULt4mNrSwZqbojEx5c1WPM2tMRUWQtBnBmNNYREa439m6MdwBColJ3bFfexwTz5UY7qxWetDBm1cq1itmV8h9GSSivMamG+eCaBWueU4pcvInZZyE3E5V3q4sX","mule.ru":"data:image/webp;base64,UklGRv4BAABXRUJQVlA4WAoAAAAQAAAAmgAASgAAVlA4TOABAAAvmoASECcQEQKBFG52EQbkSJIcNwVhACfiDKAygMCeASSu/fcJh5WzQ/WL6L8Dt20cSVemz2yLd5InAAAAAAAAAAAAAAAA8AEAAAAAAAAwgc9fjKebtAZCkiRJ59DMeAZTSps6mHDsKaWUkiSpB+9nRZIkSU1O+XF9RWNCdXG8nVybRjL3Ei2kyRO1J3uPxHqcTnuFJRjnwMwwx1b1Jq1muaiZHbgfgyNVcZAk9duT61rNpgELdbBtXxa3stsgh7Izx+HR3pxDtexvQIdyoAa7+jPa5k/nJuAiSVG47M92HJ4lzeQw/PC4m027R5y/mwJQz0egmoag9nB3/tz1oSYsIXgfXtBdCR1S5xdSLY1RXUuDJLU0RsdmOl8gIqXbPmmkhurGOhaZzkcQwlIbwkxUjI4zVX1EiClqJhNEcf4LbNGIIviFGW69fkLuI5mZmZmZmZmZme1+0/7W73iz3U05p3sr7r0TfxxLptOdv/GYwdqUwUxOH2yZTnR5MIOb8dHjbHsw7g7RYFhj8fBKW3d38H6ePYIqo5ewhXs8peMGtFrcGXQNzz7xoz4noHNX6+TPV0960G/1CrRU07Fr9u4WRt3Km9t9R3P31jFAUzwpA3b6ouUuTV5B3kzbbmqGYQA=","wick.cn":"data:image/webp;base64,UklGRtgCAABXRUJQVlA4WAoAAAAQAAAAiAAASgAAVlA4TLoCAAAviIASECcQEQKBFG52EQb02nrbNp/LAGkDuA2QNoCdYP+dABIfPiL1Z0T/HUiSGjeTO7IVQLDCeQIAAAAAAAAAAAAAAAAAAAAAAAAAAACAHQAAAL6U/S/C5Xtw/UV43nyP+5bwYxL0c//1Ux3vX8xkmx4bvzUzMzOT3D31YQTpxD5eCFqCtr88aQnaj1agh23/gPT6djmd7jfLs1840ogQX8m2sYiH0wp3pw7GAriXZCItXII5H3XuTG7fCFqBRmCqoIWPEh+9uKthnoIXSi/uatSCwkM3o6CqNTczswaKhDWz9yr7atQELUam7Dlte5lW+40HbapL2woCxvJT1jgetNJN/9Xq3as2UldQdpOsTfGeCLO05MyMQ1Y8Mi5Trd/IAmnx0rfnelxUhgm+eFnztG+vBeVyEcFjho6TvdrZY3LyplLmALc0/dbKB7LmafloZbEtKXxREGa892An0c8pUGVzTpEyLnpFc9gpzy1P1EHfIrRk/FhCK4Io0pEF5ZhKpS2lJtzRJDhvvgjf5LmNLMFr7Vjkw+xy96okZ61ii5g9xvJQDh2MYiqM2mzHGpOKLYuNdUX1k2JUpUDKN1JXVEDSftrzZw2T2HYw2oGJJOsKSiM6G0dbCc44pT7jVetPcxJka2P+IAxxV+fdoSh6vesiOsahJVFsuWvEKhGBdTdz8JT0KxpCaWOiopR3njTcCdeTvAcmhWlhrFKoPm8Icl7OOt3z9bDoShkhHTNdTm+pm2l5CosU5B7Cr4PWCLuq/kbd/9HI++YriKhRBPEnZ80t2MohC3BpnJGti2NVKlWbWLta8EOXiSh9E9yCBiJ9l/EKXMnxaY4hisksoUlgrFQbnU1+SUTNxHXUCvmqUZ50ZtIz/d+Z6P2W/we5t88JOcsb/xGYPzQitrWp4fs3MG+bM+N6u8NKAA==","wick.us":"data:image/webp;base64,UklGRsYCAABXRUJQVlA4WAoAAAAQAAAAhAAASgAAVlA4TKcCAAAvhIASECcQEQKBFG52EYbs2HbbSHptApg1AbQLwAbgmH9OBIGHB0rzH9F/h5IkQ1a9+2DH6Gn8AgAAAAAAAAAAAAAAAAAAAAAAAAAAAPYAAAD43fxfA8818FoD1zVw2KzhvvtdXb0vOtMS/ffYmhzT32nfttZaa61JAr7N4hO5SIKc9oE8aZqe/VHT9HS0zGynVWBAen1cTqc/m2p7zkYe1P9a/2P2D6fYUErWySmk3Le9j820QkyTcr/kSszQqiibGiW47xjbBGi2lOBc1t51qOqUOXXT/KmTxflUaG0iP0S1LJQcVSu0il3Gj6cSas09aAnm8ZH+uaRTrYyUMS9Jh9iFSN+NQZ6lX1zW2VgD+ne0iNOJ49PuOiEOl1OwH58tXoF+IA+iw+BSFftREq59+zIKT2zWiTWPHlJuKolzfHi2KXFmuN3K4kni9FJMv1aWvz7AsCixMmRNelVOgYWkie9HRa/cbvxjCUhTXmeEmtZcLr4KrO6ylN9pCe6+i9CD5T0TOef+UKS1T4s/MXPJXar4gUtjGO3yeF3kVSEhjOvLFU6bhHAku00YwY6JugZ6k4WwC3WhW50Fu86RrO4YcjTWvRCr1Qozy7yHO10fBIP1mfFeZvNls5p7fmGryvyV4SMRmkgbYx9bhiU54pvMw2YnuKULMPHPmbBNjcUy+2nM+lgQGGZfs7+2GAfB+iLP08OsIDWu3STiGDeppP1OsoYlx2c8HWO2BM8iDTATtI75H0FYWEgrt30qPc3AZbZwtLX/VohXdfMrnzLcf/tfi7hCKdPTM4Oh6OKTDW1phuVVCjeUa5VwfNH2f1+P1YcdlSqQ85y2h4yUBDl2bTW2H29dsqannSatsBeEeV04Tq2B+iG4Unm2mi2LXWQQPizH8Elj0l8AAA==","wick.ru":"data:image/webp;base64,UklGRuYCAABXRUJQVlA4WAoAAAAQAAAAiwAASgAAVlA4TMgCAAAvi4ASECcQEQKBFG52EQb02nrbNp/LAGkD2DoeoA7QuP9OJIAPH2gf529E/yFIkhu3mUrpFgMCC4DyEwAAAAAAAAAAAAAAAAAAAAAAAAAAAADgBgAAgH+E9Zv8bT8KP2/C7l1enDzVtnoDlu9nk8N3lGYlW9haa6211hSbvtavQDJqoyLN8xERhTp/t9Y2L2CjRTzV7QS0AS/PZfn5ZnZ0DWn67POu4gxiIr6LjnqaZcs58CdN7+Ggdva8EPYuCGSsq5Y0yaScdf0g/SfmvjLDwbljD6lpxlcjai9ALnv7JI4ToK4XMbecqmSSGellrwi0NgO6o1IkgpmBszXZuRguk/kyyWy4nC5myYOaSMaPapeS0jlO8hubnztiKr34eppFzKGEcM/iXDimwkxZ3fOyU7mWuMmSRrH111+9LgSST0otSaH5lV1l2VvZJDqIpTQyRet+Xiw9qMtsxMpGkhNNMrrLci5WWOHuCrGdiHIqkGU3M4kkWSKmrtEKTMfMzu9oCvO7FfmmktUILr9gCmM3avYckpC7UelsFrv7AuwdbiQZOc+8MiaqL9Yy3duSToucrEAPi7nDxF2edQnuFYrvIZXMS2oNqx29Bgkor9wdlZ4STLG47Sx4vi0K9MtzYMHzuxwpf/3qw3c+ysMkEPtO9sbuMlZw+uHTvOziOMbs1pgl/ZLQePz6WCJoj+nF4WWt7PQVv1DDx0RjQwpBmwmr1MOItK1xqiesSFHmnmyskyeYyUZQ6hRC7WKlLrKcN+5NpWGoAykIi7G4TC/gey5JaVa4pMxDgQMSrKPrbGvs09mJ7ItYba0Rn++BiqgteRLDwrBiklcq/tGydoaAS3jDZjC8MVZM1U23q47PixLuy3cKhagVRhO+R3z26B/ripPVlchod6XMG+Kr/4pyPHhHSXKf/KOG37wc15n6t9mHYSTNR9nM+BED",walker:"data:image/webp;base64,UklGRmoDAABXRUJQVlA4WAoAAAAQAAAAjAAASgAAVlA4TEsDAAAvjIASECcQEQKBFG52EQaEAGzbSLq7BzABTAATwI3w5xQPSck/gIj+O3DbxpF8ZcvN7Dk9M08AAAAAAAAAAAAAAAAAAAAAAAAAAAAAgK/fAwAA+NvPbYzxrMmMsf1zHmOMcdSfcbdG1hHuUqFFWjy8jPGr1VZwkuzysKQ5h2qDJdLKdaUqfjGxevisVMVsE+Lgm1Ew7RCqkQfTjAdOdBcUq3+DrurzHbv2mN63H5YxGMiXGLgJ5/GhYRivhuYqJl3xrBJS5g8+MovMP4gHODw9x09mJwOdU/Bl04jiRGxW5bykaC6g4E5+CkKuvQ6Ta1F/RtE0Qo9KCWZyykjE8ceMwaZnNrDKWk11Gypa2UHJ1Zzh7TDdOkyQij8MSfNDfbr72HLlD/nkZ41wHfJRRm/KVzyvE+LXFuQ191+Djn27i8scn3IhkdioaLCkKAm95E8OzyW8fv84PPMHiyfLEHSM0vuN23zq3RV38ikuEfbidMLYhMOZ27zR4zrOml30/js9QiL+pFMQgRIeUx6nxsy0ZSTMHvxVebPHMOKtT/fDRCOSUZVLIUQKWfndAuZTguYDc33ql0RWDy3KRbKQcrWSxEKTpwQV+wKmXCmrk1kyF/Pg9+FZkPrwOesSjX4K0bMQf3ITzlkSpW5cMqlTUs2M8xBY05pRmT2DR3AXRp7ne0VPy8rguJTbWJhFgzms4Qv2xAXHIeJugu84K6W2tQQ2rFLodeVk4HYc/hKZgO22aPm29D82zWmL6tLhz+E6Do1NKw6/E1s9U7diPSWY8BZR/xw9z5md54zoWCwaRD9uDlrWdTEzYazZNqHNPGtpy/gy1MLKhVZaecZmXBPThNsQ5ctFcnwxUJuFrSii/kRiEdk7A6fO23ZRNWbNjOleLvr9C2Rp2+b2qXhzKdsqyjak4p3djuLwdaIqVT7yvloRtz9JyIG9o9yOtnoSnULuyuwBod0GGpluOrcH7ThciVlMtiD1e5l0DJQSlQN3IVuk8yxq3rMq26wm2yAN3vy0Gie3ZXYgslksiI2ZrJGLjs4pPidH3Dvcy40UEcPT7NJ3fi/DUv6zuTmUaMTuZMpJh3KIupsFiSa1p6GFnT8p6gPb4TPxL/YoI5SXaAEA",brute:"data:image/webp;base64,UklGRtgBAABXRUJQVlA4WAoAAAAQAAAATwAASgAAVlA4TLoBAAAvT4ASECcQEQKBFG52EQakAIwUSVkQcCQABaAAKv+epidVSY7eEf134LZtJGlmdrc7d+o4eQMAAAAAAAAA4KKq6ggAAAAA/ravb4d0u60q/vF4f4h/DX+Y61NVVan15GyfVdZqbF9lcpZblabdMYlbdsr7wh7K/cFQ7UkQGolIj5xUI45MuPkpkgv9DB8RQqMulHiODExBKxn8Rwj5RQj5RQgnYOU+eQi58IybchDT270khp9k16GlK0Ole8CtPBpV2h84HrYXI2Fbw2HWmuFQolhDuSeYaSkqVpiXSS0nvw31Wp5kWKMKM4UpYt2/2BhMqGr0sEcGQk/UfYkNJEFE0/Z8D696jdPGiWd71mhBfCSHcvMlhz4ej1x3lN67prfbHPsgRWGVWFkbJlWNfmmV4rWnaSyn1+2mWXuwjWUO0DstZCoN8RxyqiEv5CR9e1jJYCKCXYdKLw7miXCagB4kheNJ+9xQogic2rQShRNKyMop7dvUtAo6y3QLE1vmWCG6IoSc9we6exEV8dwqStKMJX1P0i1uiWQSN3lZk6pau2jH9xGdaXcgCD++j3lPduLMN+1Y/Xv6c9oD",spitter:"data:image/webp;base64,UklGRn4BAABXRUJQVlA4WAoAAAAQAAAANAAASgAAVlA4TF8BAAAvNIASECcQEQKBFG52EQaESJIUW/1AAH0BKAAFPBj/nrCn976BiP47cNs2krRHkZ5A7aR/AAAAAADAzMwAAAC243WF2wrPBU5WEON/4l45rPAprqzfnaRB4yhN6d+/x7zZl5mZPKvQNlf+yIKxmzPGlBeRKtMUb8cUD+xHA/GFPF7hMaKPvPtEqs602llQh4fjitiK5JIAmT3ueHNdyWXO+AhrX7gTIqZt6kPsCvtjsh2G+4yYaPPiwwPuZNInqNrWhKUZLd/qpPBmajfR+5qDxqQpAioWr21PnqGtR/h5zV20rbNdv645NV2NP1kxGA3Oc2pOCy0DtIpaLLIBcxGJmxRg0uu4qSS6IhJd4TJdJTYTyRKWm8s12rWIq1Yv9C8RX4T6LukP0yOqjtgVeZFVXxUis1N9LY5fgWyHk0zaQSVzXeftF6iPj7xBop6wAbJp9V+iPtRrpKzqjT6rFwAA",boss:"data:image/webp;base64,UklGRqQCAABXRUJQVlA4WAoAAAAQAAAATgAASgAAVlA4TIYCAAAvToASECcQEQKBFG52EQaE2trbNp9kAcgQgCwAywDWz5+T9E+5BRDRfweSpMbN5pBsSxixC9IbAAAAAAAAAQAAAAAAAAAA97eT6UMZ+J1ospy4+a3p0tl0Yoo+47EbkbVIfe3bp3I73x/bVa89xe+tDxm3hAVo90ee/JTt5QPgHX7AT9TKE1vPtwHcszBdcQJyWeYgeImFx1FBAkreouCQZR5XCp4cI5oll50jH4sckgqw3PZZRH0K/b0lagHuwte2oqBcUhaYCzAvIlIpKL9cBFiFr/LmmDcTQYIvPG+mjFsqCbi9nImW5DaeXn8com8GVghRmsO1UhIwvd465ILHzDfE6xrvGqfHrwhr048lKCcLMrHSPj8Ug9fmOetqAUoBpspzk5Y7WV5896pQ6+M3MztVa1OGchar6s4y3lgWovvuql8unLOXiIjOJF8gXCmBSiACT0RECiubimilnLzfi9gZkQgtCiorlRf2V6h4Z95McuWcwLc9dhSoiAmg8jJbefAR+U5Y5tYOX3cOBb0hBAb3iRGEms7bQTg51zLtY+ASfci0xn+s1IfQs3fggauuwy7bRhH5izah28EpAUNhJHdTeAXRi6n/5O/hWj0Q/+52hFlVR7qh4XIQa2LrVFodhrG2UeQeq2PAMRWv2Qxl8W4q81AofZG603/VsaUidf8lVVe58suLgC2xC9o0RFJJ+KGY1uiVXcLOos6jZtr23s8Qk0Ynz/i2vfOureRYAhMxkuHnac6RRJ3ODDEpmvzEnNrRIDBaDhQl0C9HAY1s8QNmoFoMwjwKDV5bR9P49VHQe6Z3lgwV34NGqq06wFVwExHCHm+3o2YnOo1YM7KTN+9TeAQA","dog.shanghai":"data:image/webp;base64,UklGRn4CAABXRUJQVlA4WAoAAAAQAAAAmwAAMQAAVlA4TF8CAAAvm0AMECcQEQKBFG52EQbsyLbbNgc2C1AqwIEFKBUQ/PrvCcDDfQ/OnxH9d+C2bSQJe87ppomb+QIAAAAAAAAAAAAAHM2uAAAAAAAAAACfycbMvkLsdlsmePp87pYfu5ktn8/tH8rj6yjJLPtC0orWb0Urwp9Pr9zfjaQVfh3POUUvjU/xviVDbksXdGm1KPwwXVtyRHtP4PSX97fLh2e99POuJSz1nQpCK606F328l/ddqWIdeo7MzMzMzMzMmrDYKFrkpYYPW4XIARXW1MvNQYTadk1pHNeM7MulW8AYwuyIp9+uTjWjvc3MR1d6m3pphIJlR6jVpct104ftyF9AMppli2bXmvvRBA4SPoJrbx7+rzxE5J7MmXvwOghB9S5ycGIq4wvpOzhdYQjHC7TgiKGNsZSO3VqZqAz3Tm3NrPiOQyyHxGpyVbWqTJdrgc/osU7DTTef0i5P5Yxfd0FEW6SihUuUQeqeo98oupodBQq7JPvRuobrHHz6NIHK1QTeeLoTlKOtpa2hkZmuwl6ccFsK9eVWJmmGgkzKR9as0kxF1aWXntSIOIufc8iofiL9xLLmkLbU1ekGKNwc+0UOWVtdaJK3t912S8Ibp1mqnrg5U/H+SJiZoHq4QA/oVruNPDkzG1G2VotWLntNTwpv4an6GjUpqbpMUoh6cKaR3y0nSRVd0xVv1jPcDFmc/+qKJ7H6a5qsGDnDTqa//FhkiSZHU1f/BGK076OmU1fjXqJJjeOg23ftxkuqYeqh8C+xWeboFL39So17pjWrvdIUyee+ScoUX/CwOPm0+sMAAA==","dog.tokyo":"data:image/webp;base64,UklGRqACAABXRUJQVlA4WAoAAAAQAAAAmwAALwAAVlA4TIECAAAvm8ALECcQEQKBFG52EYb02nrjNnqSXEAyMwVkKyBn5AI29N8TSOADvMzyM6L/ENxIUiTFHi5mF2TVfAEAAAAAAAAAAAAAM9sAAAAAAAAAALgvh/trPZsdl+fC7I/g+nx8PYiln8n7cwr0Ff3n8X2z9LdDm1TZUXxmv70aS9YswitbHjUL6r+NEluSw6Az9DJben5AQYzSUmVCoh3P810axDyap7NjHb+kipGhLsMSGkh7lfLkj6GiIkQ0ZlLcMwUdt9DxPzs0Pe54CT/UmX5N2fu+m5mZmY1PmZZ4C5cpK5x4/3SRkbdUP1/hVGZm6ivUR42u36/6yKeN8PTm9zTLGinhag0OHEL6uoziKVH3+Z21xs+LscasN7/m3NSoIvGW6Wn1RkqurShfUqEVNA+df7SfXCGeObR2Y9i8O9dD6ymhO2bJNBO8DIuJzXJVRzt1nxLbYk3dsZdfwRDj3WOq+WfkLLmC/M/l4A7bIL7oMyqrq8+rLFaCCHUZvh9wOi7CMrLNhPyMgJa/XnIdhPOE0dur05pZiaFLkqghIPe5Syt99f333uqiIDpF3JsgWdc8+Bgc4oPcwFsLUHD+KjqvcLpYMXjGv9X7NyxODpRerOsxFsSkXp+fegO1DcRkZKRUtT8tlw4qeC1niQpFF4RWVYP3LHst94osk7mytfC1S82ze6FmTgdPXEU+20kOxllYChn6/CECj6ugWDxPnqLuGhoTmdNzXWrROdQF569FIkV5kTUtv2Sakpp7sxS76LWk3JzlWuK69WLUoCe1vhqSK5Pr1gLlbhJdq3nJccN69V0O/ILe2YPJ3LCmPR+3rJd+tXj/Bfk2pcsj1u3lsReoAAA=","charger.shanghai":"data:image/webp;base64,UklGRlACAABXRUJQVlA4WAoAAAAQAAAAawAASgAAVlA4TDECAAAva4ASECcQEQKBFG52EQbE2nbbNpDkAeoAdYCWAVz+/juJAD4BMANE9N+hZCt1c9KXlSRXg4C/ICIiIiIiIiIiInICJicB2DgF58teREQk1jdbZqtiS7gDt8T7bT6aRiejKXCDDeJnIoIXgGPk7cZ/G8N3U4yf9Gq8OKnFe0WW8Ld9qFMZzAHVVeo+nNtZab9qPsbt75s6iLMaV1m9vgii7E+vOCUIfjdlepKUQfS0s1aDSvSRAVjUDn/XMnRcxlI1bc/A3w/4e+0/HUJtxZgCxnxvnMBKmOJA5QAAAABOtmrUCTh/9S6XXewbAICY6dWdu7tcuLW5G4Dc5XSGrzO1tjcp6SIR1s523auFaGZdhwZWFuRrX/aM5+tXiXouvVepMaG4Sak92VxxQJNQfFHDgI7mI0MgltWe0hhi2BbMEMNmOaSjT1VUWOPAmL/vjRGu/B7Tjl0rHSYnFqlMGK6xt5GKz9K3MFbR4F6yFEgRwNZ4ybKbSbT3eSQZTtZA2AvdXx6UE8tEs4KmM4bVYZNTePJJrCZJwsX/XJ4xz6tHZ8jf4NxbgSZye2yqSaRCVhsYQ5JnNWnTDJrIQkYE02eyWiKv9cbRqZ555mUJeT8Fsr8kXt3BkDzJCddXoVotT3SrYR5yilas/TPmFK0wiRWGFcR2NJ8CYgX53S+AaL3eiA1Cy/cssS3DljVi092IOavbCsX3SfEZWPd+Y1h7xrC200T3oEkS/pAj67GpgDDldAkA","charger.tokyo":"data:image/webp;base64,UklGRu4BAABXRUJQVlA4WAoAAAAQAAAAbQAASgAAVlA4TM8BAAAvbYASECcQEQKBFG52EQas2rZVN/uBgCStABSAAgLHv6ebw/sWfiP6z8BtI0XR0dzy3dB+AQAAAAAAADiLiJ/BNwAAAAAAAAAAwH/Ck8g2hess5A/i/Xdx+6TjpzaTpUK/tR6jv5yVgH14SyHI5kFnyOQgItGLmK78E7D/0kMrCcZ0tEvSB1UVA0dOu+wQuA+RSpHCKCk0aii1d3Gd47Fd0inslDSPB05JSXWmyNb+6/f+y9a9233v3tOA3MFOOi7COyoyq05cm8keWUFXM1MXFbVRmVgQvYtlhpJqK0NJbhm91vW1qRUVoyyTMLWpDZXFOlhuQ2UFbnS0j91aD72r227K+RVlP0/iTQKYpl4oJfm/KVj7nsSwb6LdJBA9UKCLxk/yvn/0GU1Jbh3L0PC6Q3CYklKMqHufYBJ344n9tU84siUcUw+uK4rje5So3NyXel2S4BR9qDArSDIc64jT6ORQoR4yDXmUt8EgzFtHoK2Rh9Dvdx9DrH+vxGYTQ/PkbDcJtGu4H8ohvTQd/YzutzTSjloS4y1vfLkGtXRk5Cnt1DTfNfrVNdE8rbYXIjAmVsx0+1uD6noqZJlHmVGzu6VINn3ULfX9M8w5Wr8KAA==","siege.shanghai":"data:image/webp;base64,UklGRrIBAABXRUJQVlA4WAoAAAAQAAAAZAAASgAAVlA4TJMBAAAvZIASECcQEQKBFG52EQbkSJIUSTkgwB4IgAKgAAOlv05NlVV5fK+I/jtwG0mRskfD0HhfAAAAAAAAAAAAAABsZnYLAAAAAACAf0LWnwXdfLcewlO9q7mY1ZcYM2s/ph7NqMOGl4o7M7ORWcQ50vU5JTybmZk5XRuK+SM/bvJaFq1IticqdGUiheuotmUrngQtIbnpqVYSaFG8Fq4/kiKbVUDzjbwsaZD2Hi3xM0OMlyEa+PGoGnx1kEHUQVaM+LRTwd3UtwyyqzeT5m7Cs011f719dPefhiluUmSjv2c32htfetjrGVFCjQm9nLa0axiVSaZ1jYhqOBLPc3AfOB74CnhiRL1Pkb1zR/XkVVGdE/kOlfpXgruZ6oK8nQVwfNStuxlyo51F+o7SmWFxA0EE3+05TO5mNFC3Xi/tI/DllsLdnc/OiYaoGk5EsI6sQGJLRyB4Fh2K4Kh7NPdww8kZJZJurIGJqOrSVIAoYSS2duEmlBExIum9GEVO2EUwtpUYXDATTawq+dyZn7j9U0l+JaQCAA==","siege.tokyo":"data:image/webp;base64,UklGRqYBAABXRUJQVlA4WAoAAAAQAAAAVwAASgAAVlA4TIgBAAAvV4ASECcQEQKBFG52EQbs2HbbRs+hgLQFxAJ2hy4gof+eGPAegI2fEf1n4LaRohzfgmimM28AAAAAAADAwcyeAAAAAAAAAAD4BuzLeP4V+PgVuP7b2H1btqVsfgXwo2mtNTOz1tquRJLMzMwqKjwIU/O8nFy20T75+b6MJTw3M5MvL80tROqpRjtFOFAeP7UVv3U9UshFk8qVOadp6h5yxZyCh/rOFjOjSp/M+e9Wc7rdL2KNNiVMZWPPoo5vZVzWPa0qqGVuat3vaSt1zdxHkcGMvupKhgUUlozWhd/02RchawGjnA4362PDDajh5AVEGK+egh//4W31Gfek0rQqtJ36BLQerJeQBiGBMyQTAX9QhdKq6aBy3/VJTU5oK00pleZxqFtHkryHh+pwlOMT8VGlgjPO6iDFtFhFApKbcImOkAlwCiYsKtg7hfTmIW8zkQmEVS/xMhxFk6lPv+XklydkBeuA6HIUQGNiAZEPZAg4QywTWEekB929MUZk9OdELt/XMJWZAg=="};var hu={sys:"联邦",pattern:{cn:"亚洲型",us:"美洲型",ru:"欧洲型"},bars:{fire:"火力",guard:"防护",move:"机动",harm:"威胁",tough:"耐打",speed:"速度"},per:"以最强的一种为满格",said:{fire:i=>i.line?`每秒伤害 ${i.a} · 穿过 ${i.line} 米`:`每秒伤害 ${i.a} · 半径 ${i.b} 米`,guard:i=>`顶得住 ${i.a.toLocaleString("en-US")} 伤害`,move:i=>`每小时 ${i.a} 公里`,harm:(i,e)=>i.wall?i.a===100?"一下砸开路障":`一下砸掉路障的 ${i.a}%`:e==="walker"?`围住小队，每秒掉 ${i.a}%`:e==="dog"?`一群各咬一口，小队掉 ${i.a}%`:`一下打掉小队的 ${i.a}%`,tough:i=>i.a===1?"铁砧主炮一发就倒":`铁砧主炮 ${i.a} 发`,speed:i=>`每小时 ${i.a} 公里`},num:{range:["射程","米"],ammo:["弹药","发"],crew:["乘员","人"],men:["人数","人"],price:["呼叫战功",""],n:["成群数量",""],speed:["速度","公里/时"],wave:["首见","波"],where:["哪座城",""]},sub:{least:i=>`${i} 米以内打不到`,clear:i=>`一炮穿过 ${i} 米`,shot:i=>i>=1?`每 ${i} 秒一发`:`每秒 ${Math.round(1/i*10)/10} 发`,rifle:"全队合计",board:"叫它来的小队自己上车",most:(i,e)=>`全场最多 ${i} ${e}`,free:"开局就是，不用叫"},nth:i=>`第 ${i}`,after:"波之后",every:"每条街",towns:{shanghai:"上海",tokyo:"东京",block8:"第八街区"},trait:"关键特性",counter:"对付它",tale:"设定",taleNote:"写在档案里，不进规则。",name:"代号",empty:"未列装",emptyLine:"外形还在设计，这里先空着。",emptyNote:"造好以后，数字补在这里。",class:{anvil:"主战坦克",owl:"武装直升机",rain:"火箭炮",wick:"步兵小队",herd:"步兵战车",mule:"越野车"},line:{anvil:"堵住路口。一炮打穿一条街。",owl:"哪里危急，飞去哪里。",rain:"停在后方，把远处的尸潮削薄。",wick:"四个人。修路障，点灯，叫来重装备。",herd:"把步兵送上街。",mule:"跑得最快的那一辆。"},does:{anvil:i=>["霰弹",`正前方 ${i.ability.range} 米扫出一扇弹丸，最前面 ${i.ability.rows} 排倒下。带 ${i.charges} 次。`],rain:i=>["齐射",`箱里剩下的火箭一口气打光，落点散开到 ${i.ability.wide} 倍宽。`],wick:i=>["全队火力",`转管机枪架起来连射 ${i.ability.time} 秒，发射筒和无人机一起上。带 ${i.charges} 次。`],owl:i=>["火箭巢",`${i.ability.count} 发火箭依次砸向同一处，最远 ${i.ability.range} 米。带 ${i.charges} 次。`],herd:i=>["导弹",`追着你指的大家伙飞，最远 ${i.ability.range} 米。带 ${i.charges} 次。`],mule:i=>["弹药箱",`卸下一只箱子，留 ${i.crate.last} 秒，够 ${i.crate.portions} 支打空的小队补满。带 ${i.charges} 只。`]},weak:{anvil:i=>`一发要装 ${i.period} 秒，转身也慢。`,rain:i=>`${i.least} 米以内是空档，要有人替它看着脚下。`,wick:()=>"重装备打光弹药就开走，人还在，又是一支小队。",owl:()=>"皮薄。不能修路障，也不能点灯。",herd:i=>`一匣 ${i.mag} 发，换一次 ${i.change} 秒。离它 ${i.guard.r} 米以内的小队，少挨 ${Math.round((1-i.guard.k)*100)}% 的伤害。`,mule:()=>"皮薄，机枪打不动大家伙。"},marks:{"anvil.cn":["无人炮塔","可换刃甲","船艏铲"],"anvil.us":["泄压弹舱","外挂装甲","直推铲"],"anvil.ru":["外挂装甲","长身管主炮","车首厚梁"],"rain.cn":["四联发射箱","装甲驾驶室","弹药舱段"],"rain.us":["八管方箱","吊装梁","观察缝"],"rain.ru":["发射箱","装甲驾驶室","油箱"],"owl.cn":["后掠短翼","涵道尾桨","机头炮"],"owl.us":["双尾翼","方形弹巢","下置机炮"],"owl.ru":["上下双旋翼","翼尖长筒","侧置机炮"],"wick.cn":["转管机枪","无人机","发射筒"],"wick.us":["转管机枪","无人机","发射筒"],"wick.ru":["转管机枪","无人机","发射筒"],...Object.fromEntries(["cn","us","ru"].flatMap(i=>[[`herd.${i}`,["导弹箱","机炮","侧甲"]],[`mule.${i}`,["车顶机枪","弹药箱","侧甲"]]])),walker:["奔袭者","行尸"],brute:["砸路障的前臂","厚皮"],spitter:["酸囊","喷口"],boss:["胸口炉膛","拔走的路灯"],"dog.shanghai":["黑板","断尾"],"dog.tokyo":["黑板","断尾"],"charger.shanghai":["三块黑板","额前撞板"],"charger.tokyo":["三块黑板","獠牙"],"siege.shanghai":["背上方碑","补上的牙"],"siege.tokyo":["肩上方碑","方柱前肢"]},tales:{"anvil.cn":"上海总装。140 毫米炮，炮塔里没有人，乘员都坐在车体里。","anvil.us":"纽约总装。弹药全在车尾，被打中时朝外泄压。","anvil.ru":"莫斯科总装。152 毫米炮，炮塔外面再挂一层装甲，中间隔一道缝。","rain.cn":"四轴八轮，两只四联箱，驾驶室也包了装甲。","rain.us":"一口八管方箱，打空了自己吊装，不等吊车。","rain.ru":"四轴八轮，八根粗管装在一只厚钢箱里，外面两道铁箍。","owl.cn":"尾桨收进一只大环里，贴着楼飞也不怕刮。","owl.us":"没有尾桨，两片斜尾板里嵌着四只风扇。不联网，看到的只送给自己这一架。","owl.ru":"两层旋翼，没有尾桨，窄街里也转得开。","wick.cn":"机枪手背一挺转管机枪。无人机拖着光纤飞，离小队不出 30 米。","wick.us":"机枪手背一挺转管机枪。每顶头盔上都有一盏灯。","wick.ru":"机枪手背一挺转管机枪。命令靠哨子和信号灯。"},no:(i,e)=>`${i} / ${e}`,kinds:{infected:"转录体",weapon:"抄坏的",fused:"试笔",mutant:"初稿",machine:"战争机器",chief:"来历不明"},unseen:"未证实",pickKind:"敌人的六个类别",blank:"未收录",blankLine:"还没有人带回它的样子。",unknown:"未知",rumour:i=>i?`传闻在${i}`:"传闻每条街都有",rumoured:"传闻",toLit:"在街上照到它一次，剪影就收进来。",half:"剪影",next:"还差一步",toFull:"亲手参与打倒它一次，全部档案就打开。",found:(i,e,t,n)=>[`已证实 ${i} 类，共 ${e} 类`,n===void 0?`${t} 种`:`收录 ${t} 种，全档 ${n} 种`],open:"对局还没开始记录，先全部开放。",broken:"收录记录读不出来，先全部开放。",foe:{walker:{name:"行尸",also:"奔袭者",line:"尸潮的主体。公报叫转录体。成群赶进城，跑得快的在前面。",unit:"同屏最多",do:i=>`别让它们贴身。远处先削，路障挡住，漏进来的交给步枪。第 ${i.runners} 波起有奔袭者。`},brute:{name:"巨汉",line:"抄坏了的转录体。很硬，专砸路障。",unit:"一波最多",do:i=>`子弹打在它身上只算 ${Math.round(i.hide*100)}%。用铁砧的主炮，${i.bars.tough.a} 发放倒。`},spitter:{name:"喷吐者",line:"抄坏了的转录体。躲在尸群后面吐酸。",unit:"一波最多",do:i=>`它够得着 ${i.reach} 米，自己很脆。先打它，再打尸群。`},boss:{name:"噬灯者",line:"它走到哪，灯灭到哪。",unit:"只有一个",do:i=>`灯灭得越多，它越难打伤。守住灯，别让它走到中枢：进了广场，伤害只剩 ${Math.round(i.shell*100)}%。`},dog:{name:"犬群",also:{shanghai:"野狗、貉",tokyo:"野犬、狐"},line:"快，绕小巷，专咬落单的人和伤员。",unit:i=>`一群，一波最多 ${i.packs} 群`,do:()=>"单只很脆，一群就要命。别落单，巷口留人。"},charger:{name:"冲阵兽",also:{shanghai:"水牛",tokyo:"野猪"},line:"在关口外排成一线，蓄力，直线冲锋。",unit:"一排",do:i=>`它刨地的时候，让开正前方。冲完要停 ${i.halt} 秒喘气，这时打它，伤害多 ${Math.round((i.weak-1)*100)}%。`},siege:{name:"攻城兽",also:{shanghai:"象",tokyo:"棕熊"},line:"只来一头，很硬，直奔中枢。",unit:"只来一头",do:i=>`受创会发狂，朝前猛冲，避开它的路。进了广场，伤害只剩 ${Math.round(i.shell*100)}%，要在街上打倒它。`}},lost:"画不出模型",lostLine:"这台设备画不出图形。数字和说明照常可用。",drag:"拖动，转着看",model:i=>`${i} 的三维模型，左右方向键转动`,pickClass:"选一类装备",family:"全家福",familyLine:"六样装备，同一道墙下。",familyOf:i=>`${i}的全家福：坦克、直升机、火箭车、步兵小队、步兵车和越野车`,pickFoe:"选一种敌人",pickTown:"哪座城的"},uu={sys:"Federation",pattern:{cn:"Asia pattern",us:"Americas pattern",ru:"Europe pattern"},bars:{fire:"Fire",guard:"Protection",move:"Mobility",harm:"Threat",tough:"Toughness",speed:"Speed"},per:"Full bar: the strongest of its kind",said:{fire:i=>i.line?`${i.a} damage/s · through ${i.line} m`:`${i.a} damage/s · ${i.b} m radius`,guard:i=>`withstands ${i.a.toLocaleString("en-US")} damage`,move:i=>`${i.a} km/h`,harm:(i,e)=>i.wall?i.a===100?"one blow opens a barricade":`one blow: ${i.a}% of a barricade`:e==="walker"?`surrounded: ${i.a}% of a squad a second`:e==="dog"?`one bite each: ${i.a}% of a squad`:`one hit: ${i.a}% of a squad`,tough:i=>i.a===1?"falls to one Anvil shell":`${i.a} Anvil shells`,speed:i=>`${i.a} km/h`},num:{range:["Range","m"],ammo:["Ammunition","rounds"],crew:["Crew",""],men:["Soldiers",""],price:["Merit to call",""],n:["Numbers",""],speed:["Speed","km/h"],wave:["First seen",""],where:["Where",""]},sub:{least:i=>`cannot hit within ${i} m`,clear:i=>`one shell goes through ${i} m`,shot:i=>i>=1?`one every ${i} seconds`:`${Math.round(1/i*10)/10} a second`,rifle:"for the whole squad",board:"the squad that calls it gets in",most:i=>`${i} at most on the field`,free:"you start as one"},nth:i=>`Wave ${i}`,after:"and after",every:"Every street",towns:{shanghai:"Shanghai",tokyo:"Tokyo",block8:"Block 8"},trait:"Key feature",counter:"Against it",tale:"Background",taleNote:"On file only. Not in the rules.",name:"Code name",empty:"NOT YET IN SERVICE",emptyLine:"Its shape is still being designed, so the floor is empty.",emptyNote:"Its numbers go here once it is built.",class:{anvil:"Main battle tank",owl:"Attack helicopter",rain:"Rocket artillery",wick:"Infantry squad",herd:"Infantry fighting vehicle",mule:"Scout car"},line:{anvil:"Plugs the street. One shell goes the length of a block.",owl:"Goes where it burns.",rain:"Stands well back and thins them far out.",wick:"Four soldiers. They repair, relight and call in the heavy units.",herd:"Brings the infantry in.",mule:"The fastest thing on wheels."},does:{anvil:i=>["Canister",`A fan of shot ${i.ability.range} m to the front. The first ${i.ability.rows} rows go down. ${i.charges} charges.`],rain:i=>["Salvo",`Every rocket left in the pod at once, spread ${i.ability.wide} times as wide.`],wick:i=>["Squad Fire",`The rotary gun fires for ${i.ability.time} seconds, with the launcher and the drone. ${i.charges} charges.`],owl:i=>["Rocket Pods",`${i.ability.count} rockets, one after another, into one place up to ${i.ability.range} m away. ${i.charges} charges.`],herd:i=>["Missile",`It follows the big one you point at, up to ${i.ability.range} m. ${i.charges} charges.`],mule:i=>["Ammunition Crate",`Sets down a crate that stays ${i.crate.last} seconds and refills ${i.crate.portions} empty squads. ${i.charges} crates.`]},weak:{anvil:i=>`${i.period} seconds to load, and slow to turn.`,rain:i=>`Nothing it can do within ${i.least} m. Somebody has to watch its feet.`,wick:()=>"A heavy unit leaves when it runs dry. Its crew stays, a squad again.",owl:()=>"Thin skin. Cannot repair or relight.",herd:i=>`${i.mag} rounds a magazine, ${i.change} seconds to change it. Squads within ${i.guard.r} m of it take ${Math.round((1-i.guard.k)*100)}% less damage.`,mule:()=>"Thin skin, and its gun is too light for the big ones."},marks:{"anvil.cn":["Unmanned turret","Blade armour","Bow plough"],"anvil.us":["Blow-out magazine","Add-on armour","Straight blade"],"anvil.ru":["Add-on armour","Long gun","Bow beam"],"rain.cn":["Four-round pods","Armoured cab","Magazine section"],"rain.us":["Eight-tube pod","Loading beams","Vision slit"],"rain.ru":["Launch box","Armoured cab","Fuel tank"],"owl.cn":["Swept stub wing","Ducted tail rotor","Nose gun"],"owl.us":["Twin tail","Square pods","Belly gun"],"owl.ru":["Two rotors","Wingtip tubes","Side gun"],"wick.cn":["Rotary gun","Drone","Launcher"],"wick.us":["Rotary gun","Drone","Launcher"],"wick.ru":["Rotary gun","Drone","Launcher"],...Object.fromEntries(["cn","us","ru"].flatMap(i=>[[`herd.${i}`,["Missile box","Autocannon","Side armour"]],[`mule.${i}`,["Roof gun","Ammunition crates","Side armour"]]])),walker:["Runner","Walker"],brute:["Forearms","Thick hide"],spitter:["Acid sac","Spout"],boss:["Furnace","Street lamps it took"],"dog.shanghai":["Black slab","Cut tail"],"dog.tokyo":["Black slab","Cut tail"],"charger.shanghai":["Three slabs","Ram plate"],"charger.tokyo":["Three slabs","Tusks"],"siege.shanghai":["Stele","Replaced tusk"],"siege.tokyo":["Stele","Square forelimb"]},tales:{"anvil.cn":"Assembled in Shanghai. 140 mm gun, nobody in the turret. The crew sits in the hull.","anvil.us":"Assembled in New York. All ammunition in the tail, vented outward when it is hit.","anvil.ru":"Assembled in Moscow. 152 mm gun. A second layer of armour hangs outside the turret, with a gap between.","rain.cn":"Eight wheels, two four-round pods, armour round the cab.","rain.us":"One eight-tube pod. It lifts its own reloads and waits for no crane.","rain.ru":"Eight wheels, eight wide tubes in one thick steel box, two iron hoops round it.","owl.cn":"The tail rotor sits inside a ring, so it can fly close to walls.","owl.us":"No tail rotor: four fans sit in two slanted tail plates. It is on no network. What it sees goes to this one machine.","owl.ru":"Two rotors and no tail rotor. It can turn in a narrow street.","wick.cn":"The gunner carries a rotary gun. The drone trails a fibre and stays within 30 m.","wick.us":"The gunner carries a rotary gun. There is a lamp on every helmet.","wick.ru":"The gunner carries a rotary gun. Orders go by whistle and signal lamp."},no:(i,e)=>`${i} / ${e}`,kinds:{infected:"The Transcribed",weapon:"Miscopies",fused:"Sketches",mutant:"The Drafts",machine:"War machines",chief:"Unplaced"},unseen:"Unconfirmed",pickKind:"The six classes of the enemy",blank:"Not on File",blankLine:"Nobody has brought back a picture.",unknown:"Unknown",rumour:i=>i?`Rumoured in ${i}`:"Rumoured everywhere",rumoured:"Rumoured",toLit:"Get a light on it once and its outline is filed here.",half:"Outline",next:"One step left",toFull:"Take part in bringing one down and the whole file opens.",found:(i,e,t,n)=>[`${i} of ${e} classes confirmed`,n===void 0?`${t} kinds`:`${t} on file, ${n} in full`],open:"Battles do not write this record yet, so every file is open.",broken:"The record could not be read, so every file is open.",foe:{walker:{name:"Walker",also:"Runner",line:"The body of the horde. Bulletins call them the Transcribed. Driven into the city in crowds. The fast ones come first.",unit:"on screen at most",do:i=>`Keep them off you. Thin them far out, hold the barricade, leave the rest to rifles. Runners from wave ${i.runners}.`},brute:{name:"Brute",line:"A miscopy. Hard to stop. Breaks barricades.",unit:"in one wave at most",do:i=>`Bullets do ${Math.round(i.hide*100)}% to it. Use the Anvil's gun: ${i.bars.tough.a} shells.`},spitter:{name:"Spitter",line:"A miscopy. Keeps behind the crowd and spits acid.",unit:"in one wave at most",do:i=>`It reaches ${i.reach} m and is soft itself. Shoot it first, then the crowd.`},boss:{name:"Lamp Eater",line:"Where it walks, the lamps go out.",unit:"only one",do:i=>`The more lamps are out, the less you hurt it. Hold the lamps and stop it before the hub: in the plaza you do only ${Math.round(i.shell*100)}%.`},dog:{name:"Dog Pack",also:{shanghai:"Feral dogs, raccoon dogs",tokyo:"Feral dogs, foxes"},line:"Fast. Goes round by the alleys and takes the lone and the wounded.",unit:i=>`in a pack, ${i.packs} packs a wave at most`,do:()=>"One is nothing, a pack is death. Stay together and watch the alleys."},charger:{name:"Charger",also:{shanghai:"Water buffalo",tokyo:"Wild boar"},line:"Forms a line outside the gate, gathers itself and charges straight.",unit:"in a line",do:i=>`When it paws the ground, clear its path. After the charge it stands for ${i.halt} seconds and takes ${Math.round((i.weak-1)*100)}% more.`},siege:{name:"Siege Beast",also:{shanghai:"Elephant",tokyo:"Brown bear"},line:"Only one comes. It walks straight for the hub.",unit:"only one",do:i=>`Hurt, it runs wild straight ahead: get out of its way. In the plaza you do only ${Math.round(i.shell*100)}%. Bring it down in the street.`}},lost:"NO PICTURE",lostLine:"This device cannot draw the models. Numbers and words work as usual.",drag:"Drag to turn",model:i=>`Model of ${i}. Left and right arrow keys turn it`,pickClass:"Choose a class",family:"Family picture",familyLine:"All six, under one wall.",familyOf:i=>`${i}, all together: tank, helicopter, rocket truck, infantry squad, infantry vehicle and scout car`,pickFoe:"Choose an enemy",pickTown:"From which city"},Gi={zh:hu,en:uu};var Ml={muster:40,wave:64,lull:22,waves:8,hush:26,bossMax:300,burn:.02,offerAfter:[3,6],offerTime:20},ga={cap:15.5,walker:1.2,runner:3,dark:1.25,beam:.7,beamHalf:.175,beamRange:270,beamPeriod:1/0,beamLinger:.5,lure:.72,gnaw:1,tower:.38,bite:22,biteMax:100,climb:{pack:7,thin:5,after:6,rate:6},hunt:{walker:28,runner:40,near:12,far:.4,bodies:100,pace:1.3,every:5},ebb:.35,lullToll:2,glare:1.5,share:.4};var wl={hp:1200,repair:6,rebuild:11,repairRange:17,sealAt:.3,clearR:9,clearN:16,low:.35,lull:3,lullClearN:60};var Pn={anvil:{hp:420,hide:.4,speed:7,run:1.6,turn:1.5,aimTurn:2.4,r:2.4,hull:[2.49,-2.17],y:0,block:3.3,repair:1,relay:1,load:{ammo:16,belt:100,spare:5,charges:3},main:{w:"cannon",period:5,range:220,pierce:60,half:1.5,r:6,foe:480,least:3},side:{w:"mg",period:.5,range:24,r:3,n:.55,foe:7,use:4,change:4},ability:{w:"canister",cd:18,range:50,half:.36,rays:13,rows:2,foe:170},crush:{w:"crush",speed:2,period:.5,r:2.5,n:1.2,foe:6}},rain:{hp:170,speed:9,run:1.6,turn:2.6,aimTurn:3,r:2.2,hull:[3.87,1.94,-2.12],y:0,block:0,repair:1,relay:1,load:{ammo:8,spare:0},main:{w:"rocket",period:8,range:350,min:60,count:1,every:.2,spread:4,scatter:.035,r:12,foe:300,flight:1.2,velocity:110,swap:20,least:5},ability:{w:"rocket",cd:40,every:.1,wide:2}},wick:{hp:200,speed:6.5,run:1.6,turn:9,aimTurn:9,r:1.4,y:0,block:0,repair:2.6,relay:2,load:{ammo:1200,charges:3},main:{w:"rifle",period:.5,range:70,r:3,n:2.05,foe:31,men:4,mag:30,use:2,change:2.5,stagger:2.5},sidearm:{w:"pistol",range:45,n:.2},ability:{w:"gatling",cd:22,time:6,draw:.5,range:70,half:.21,slow:.3,period:.2,lots:3,r:3,n:.85,foe:4,rocket:{w:"bazooka",draw:.6,stow:.5,min:10,range:80,near:2,r:5,foe:300,velocity:130},drone:{w:"drone",range:30,y:9,period:.4,r:2,n:.8,foe:3,rounds:4}},medic:{calm:.06,hit:.02,after:3,help:.02,range:10}},owl:{hp:150,speed:17,run:1.4,turn:4,aimTurn:5,r:2,sky:[8,6,4,2],y:34,block:0,repair:0,relay:0,load:{ammo:300,charges:3},main:{w:"gun",period:.3,range:120,r:4,n:1.5,foe:14,heat:.05,use:1.25},cool:.09,reset:.25,ability:{w:"strike",cd:20,count:8,draw:.1,every:.11,min:22,range:100,spread:8,velocity:95,r:5.5,foe:35}},mule:{hp:130,speed:12.5,run:1.5,turn:3,aimTurn:5,r:2.2,hull:[1.15,-1.08],y:0,block:0,repair:2,relay:2,load:{ammo:400,charges:2},main:{w:"mg",period:.3,range:80,r:3,n:2.4,foe:6,use:2,mag:100,change:3},ability:{w:"crate",cd:10},crush:{w:"crush",speed:4,period:.5,r:1.8,n:.6,foe:3}},herd:{hp:300,hide:.5,speed:9.5,run:1.5,turn:2,aimTurn:3,r:2.4,hull:[1.51,-1.72],y:0,block:0,repair:1.6,relay:1.5,guard:{r:12,k:.65},load:{ammo:240,charges:3},main:{w:"chain",period:.4,range:95,pierce:5,half:1,n:3,foe:24,use:1,mag:30,change:3},ability:{w:"missile",cd:14,range:130,min:8,r:3.5,foe:1400,velocity:90,cone:.35},crush:{w:"crush",speed:2,period:.5,r:2.3,n:1,foe:5}}};var Al={r:7,last:45,portions:4,car:.25,again:.85,all:12},Nn=["cn","us","ru"];var El={anvil:6,rain:4,wick:30,owl:6,mule:4,herd:4};var Tl={price:{owl:350,anvil:500,rain:650,mule:100,herd:240},board:3,bail:2,guard:1.5};var kn={brute:{hp:950,hide:.3,chest:2.5,speed:1.7,r:2,gate:34,unit:90,tower:55,period:1.6},spitter:{hp:380,chest:1.5,speed:1.6,r:1.4,gate:16,unit:120,tower:30,period:3,range:46,splash:5,flight:1,air:1,airLure:.6},boss:{hp:92e3,chest:7,speed:2.35,r:6,gate:1e9,unit:110,tower:480,period:2.2,reach:12,dimTime:1.5,pack:14,packN:45,gloom:.6,shell:.43,hurl:{period:3,range:58,unit:80,splash:5,flight:1.1}},dog:{hp:22,soft:!0,beast:!0,chest:.5,speed:3.9,r:.6,reach:1.6,unit:13,tower:4,period:1.2,lane:.3,shy:26,most:42},charger:{hp:620,hide:.4,beast:!0,chest:1.2,speed:2.4,trot:4,r:1.5,gate:200,butt:30,unit:95,gore:45,tower:60,weak:1.6,charge:{line:34,inner:24,gap:3.2,paw:2,speed:11,far:48,halt:3,push:6,reach:38}},siege:{hp:92e3,beast:!0,chest:3,speed:2.2,r:4.5,gate:700,unit:110,tower:480,period:2.2,reach:11,push:5,dimTime:1.5,pack:14,packN:45,gloom:.6,shell:.43,ram:{time:1.8,at:.85},rage:{time:2.6,reach:15,run:5,pace:2.6}}},Un={flow:1.5,first:40,lead:86,surge:52,hot:[2,3,3,4,4,5,5,5],rate:[19,17.5,18,26,30,25,25,24],trickle:[3.9,4.4,4.9,5.3,5.8,6.3,6.7,6.9],runners:[0,.15,.2,.28,.3,.4,.45,.5],pace:[1,1,1.05,1.1,1.15,1.2,1.25,1.3],brutes:[0,0,3,4,5,7,8,10],spitters:[0,1,4,6,8,9,10,12],boss:{rate:8.5,trickle:2.1,hot:3,runners:.2,every:45},swell:[.8,.85],spent:.6,mood:[1.1,.36,1.5],most:14e3,pendingMax:400};var Rl={block8:{muster:50},"shanghai.1":{flow:.97,by:[.6,.6,.7,.8,.9,.95,1,1.05],way:270,boss:1.12,muster:80,wave:60,lull:20,gates:[1,1,1,1,1,1,1,1,1],beasts:{packs:[0,0,1,1,2,2,2,3],dogs:14,herds:[0,0,0,1,0,1,0,1],chargers:8,siege:!0}},"tokyo.1":{flow:.85,by:[.6,.6,.7,.8,.9,.95,1,1.05],way:270,boss:.8,muster:80,wave:60,lull:20,gates:[1,1,1,1,.85,.85,1,1,1,1],beasts:{packs:[0,0,1,1,2,2,2,3],dogs:14,herds:[0,0,0,1,0,1,0,1],chargers:6,siege:!0}}};var pg={cone:.105,wide:.21,first:15,guard:8,pace:1/1.5,think:7,error:1,near:30,nearer:1.6,same:6,keep:1.25,own:2.5,reach:180,gate:100,worth:{anvil:3,rain:25}},mg={near:10,lamp:16,arm:2.3,gate:{out:78,in:20,wide:.3,lines:[78,48,40]},plaza:45,depot:12,torch:{reach:40,half:Math.PI/9,run:16},pool:{ahead:13,r:16,round:30},head:{reach:45,half:Math.PI*25/180},mule:{reach:62,half:Math.PI*22/180},search:{r:14,min:20,max:48},glow:["boss","spitter","siege"]};var Cl=["anvil","owl","rain","herd","mule"];var fu=i=>Object.fromEntries(["cn","us","ru"].map(e=>[`${i}.${e}`,{files:[`unit.${i}.${e}`]}])),xn={...Object.assign({},...[...Cl,"wick"].map(fu)),walker:{files:[]},brute:{files:["foe.brute"]},spitter:{files:["foe.spitter"]},boss:{files:["foe.boss"]},"dog.shanghai":{files:[]},"dog.tokyo":{files:[]},"charger.shanghai":{files:["foe.buffalo"]},"charger.tokyo":{files:["foe.boar"]},"siege.shanghai":{files:["foe.elephant"]},"siege.tokyo":{files:["foe.bear"]}};var Ir=["anvil","owl","rain","wick","herd","mule"],Lr=["shanghai","tokyo"],Zt=[["infected",["walker"]],["weapon",["brute","spitter"]],["fused",["dog","charger","siege"]],["mutant",[]],["machine",[]],["chief",["boss"]]],Pr=Zt.flatMap(([,i])=>i),Sa=i=>Zt.find(([,e])=>e.includes(i)),Nr=i=>i in Pn&&`${i}.cn`in xn,oi=i=>i in Pl,Pl={dog:"packs",charger:"herds",siege:"siege"},Nl=3,ba=i=>Math.round(i*3.6),ai=(i,e)=>Math.max(.02,Math.min(1,i/e)),Dl=i=>i.main.foe/i.main.period*(i.main.r??i.main.half),xa=i=>i.hp/(i.hide??1),va=i=>i.speed*i.run,ya=i=>Math.max(...Ir.filter(Nr).map(e=>i(Pn[e])));function kl(i){let e=Pn[i],t=e.main;return{bars:{fire:{k:ai(Dl(e),ya(Dl)),a:Math.round(t.foe/t.period),b:t.r,line:t.r?0:t.pierce},guard:{k:ai(xa(e),ya(xa)),a:Math.round(xa(e))},move:{k:ai(va(e),ya(va)),a:ba(va(e))}},range:t.range,ammo:e.load.ammo,crew:Pn.wick.main.men,price:(Tl.price[i]??0)*Nl,most:El[i],least:t.min??0,period:t.period,pierce:t.pierce,ability:e.ability,charges:e.load.charges,mag:t.mag,change:t.change,guard:e.guard,crate:i==="mule"?Al:null}}var du=Pn.wick,Il=Pn.anvil.main,Ul=kn.charger.charge.speed,Ll=Object.entries(Rl).map(([i,e])=>[i.split(".")[0],e]),pu={walker:ga.runner,dog:kn.dog.speed,charger:Ul,siege:kn.siege.speed*kn.siege.rage.pace};function Fl(i,e){let t=kn[i],n=e&&Ll.find(([u])=>u===e)[1],r=Pl[i],s=u=>u.findIndex(f=>f>0)+1,a=pu[i]??t.speed,o=i==="walker"?0:t.hp*(i==="siege"?n.boss??1:1),l=Math.max(1,Math.ceil(o/Il.foe)),c=(i==="walker"?ga.biteMax:t.unit*(i==="dog"?n.beasts.dogs:1))/du.hp,h=i==="walker"?0:Math.min(1,(t.gate??0)/wl.hp);return{bars:{harm:{k:ai(Math.max(c,h),1),wall:h>c,a:Math.round(Math.min(1,Math.max(c,h))*100)},tough:{k:ai(1+Math.log2(l),1+Math.log2(kn.boss.hp/Il.foe)),a:l},speed:{k:ai(a,Ul),a:ba(a)}},n:{walker:Un.most*Nl,brute:Math.max(...Un.brutes),spitter:Math.max(...Un.spitters),boss:1,dog:n?.beasts?.dogs,charger:n?.beasts?.chargers,siege:1}[i],speed:ba(a),wave:i==="boss"||i==="siege"?Ml.waves:i==="walker"?1:s(i==="brute"?Un.brutes:i==="spitter"?Un.spitters:n.beasts[r]),after:i==="boss"||i==="siege",where:r?[e]:i==="boss"?Ll.filter(([,u])=>!u.beasts?.siege).map(([u])=>u):null,hp:t?.hp,hide:t?.hide,reach:t?.range,halt:t?.charge?.halt,weak:t?.weak,shell:t?.shell,runners:s(Un.runners),packs:r==="packs"?Math.max(...n.beasts.packs):0}}var Ps=1;var vc=3,pr=0,yc=1,Ze=2;var bc=1,Ns=2;var Ci=5;var Sc=100;var Di=201;var _c=204,Zn=205;var Xa=0,Ya=1,Za=2,hs=3,Ka=4,Ja=5,Qa=6,ja=7,ks=0,Mc=1,wc=2;var mr=1,vo=2,yo=3,Ii=4,bo=5,So=6,_o=7,$a="attached",Ac="detached",Mo=300;var Ec=302,wo=303;var Ji=1e3,yi=1001,eo=1002,Si=1003;var Li=1006;var Us=1008;var Fs=1009;var Os=1015,gr=1016;var Kn=1023;var Ao=1030;var Qi=2300,us=2301,as=2302,to=2303,no=2400,io=2401,ro=2402;var Tc=3200,Eo=3201;var To=0;var Ro="",Mt="srgb",so="srgb-linear",ao="linear",os="srgb";var ls=7680;var Rc=519;var Cc=35044;var wn=2e3,ji=2001;function mu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function gu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function oo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}var Ol={},fs=null;function Dc(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ue(...i){i=Dc(i);let e="THREE."+i.shift();if(fs)fs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Le(...i){i=Dc(i);let e="THREE."+i.shift();if(fs)fs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function cs(...i){let e=i.join(" ");e in Ol||(Ol[e]=!0,Ue(...i))}var xu={[Xa]:Xa,[Za]:Qa,[Ka]:Ka,[hs]:Ja,[Ya]:Ya,[Qa]:Za,[ja]:ja,[Ja]:hs},An=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _a=Math.PI/180,ds=180/Math.PI;function Pi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[e&255]+je[e>>8&255]+"-"+je[e>>16&15|64]+je[e>>24&255]+"-"+je[t&63|128]+je[t>>8&255]+"-"+je[t>>16&255]+je[t>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function me(i,e,t){return Math.max(e,Math.min(t,i))}function vu(i,e){return(i%e+e)%e}function Ma(i,e,t){return(1-t)*i+t*e}function Co(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yu(i,e){if(e.constructor===Float32Array)return i;let t=Co(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function bu(i,e){if(e.constructor===Float32Array)return i;let t=Co(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Po=class Po{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=me(this.x,e.x,t.x),this.y=me(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=me(this.x,e,t),this.y=me(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(me(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Po.prototype.isVector2=!0;var he=Po,et=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],f=s[a+0],d=s[a+1],p=s[a+2],m=s[a+3];if(u!==m||l!==f||c!==d||h!==p){let v=l*f+c*d+h*p+u*m;v<0&&(f=-f,d=-d,p=-p,m=-m,v=-v);let g=1-o;if(v<.9995){let y=Math.acos(v),b=Math.sin(y);g=Math.sin(g*y)/b,o=Math.sin(o*y)/b,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+m*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+m*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],f=s[a+1],d=s[a+2],p=s[a+3];return e[t]=o*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-o*d,e[t+2]=c*p+h*d+o*f-l*u,e[t+3]=h*p-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),f=l(n/2),d=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(me(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},No=class No{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=me(this.x,e.x,t.x),this.y=me(this.y,e.y,t.y),this.z=me(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=me(this.x,e,t),this.y=me(this.y,e,t),this.z=me(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wa.copy(this).projectOnVector(e),this.sub(wa)}reflect(e){return this.sub(wa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(me(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};No.prototype.isVector3=!0;var M=No,wa=new M,Bl=new et,ko=class ko{constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],m=r[0],v=r[3],g=r[6],y=r[1],b=r[4],x=r[7],S=r[2],T=r[5],E=r[8];return s[0]=a*m+o*y+l*S,s[3]=a*v+o*b+l*T,s[6]=a*g+o*x+l*E,s[1]=c*m+h*y+u*S,s[4]=c*v+h*b+u*T,s[7]=c*g+h*x+u*E,s[2]=f*m+d*y+p*S,s[5]=f*v+d*b+p*T,s[8]=f*g+d*x+p*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*s,d=c*s-a*l,p=t*u+n*f+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-h*n)*m,e[2]=(o*n-r*a)*m,e[3]=f*m,e[4]=(h*t-r*l)*m,e[5]=(r*s-o*t)*m,e[6]=d*m,e[7]=(n*l-c*t)*m,e[8]=(a*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return cs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Aa.makeScale(e,t)),this}rotate(e){return cs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Aa.makeRotation(-e)),this}translate(e,t){return cs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Aa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ko.prototype.isMatrix3=!0;var re=ko,Aa=new re,zl=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hl=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Su(){let i={enabled:!0,workingColorSpace:so,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===os&&(r.r=tn(r.r),r.g=tn(r.g),r.b=tn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===os&&(r.r=bi(r.r),r.g=bi(r.g),r.b=bi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ro?ao:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[so]:{primaries:e,whitePoint:n,transfer:ao,toXYZ:zl,fromXYZ:Hl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:e,whitePoint:n,transfer:os,toXYZ:zl,fromXYZ:Hl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),i}var _t=Su();function tn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var li,ps=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{li===void 0&&(li=oo("canvas")),li.width=e.width,li.height=e.height;let r=li.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=li}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=oo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=tn(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(tn(t[n]/255)*255):t[n]=tn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_u=0,ms=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ea(r[a].image)):s.push(Ea(r[a]))}else s=Ea(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ea(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ps.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var Mu=0,Ta=new M,En=class i extends An{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=yi,r=yi,s=Li,a=Us,o=Kn,l=Fs,c=i.DEFAULT_ANISOTROPY,h=Ro){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=Pi(),this.name="",this.source=new ms(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ta).x}get height(){return this.source.getSize(Ta).y}get depth(){return this.source.getSize(Ta).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ji:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ji:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Mo;En.DEFAULT_ANISOTROPY=1;var Uo=class Uo{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],m=l[2],v=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-m)<.01&&Math.abs(p-v)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+m)<.1&&Math.abs(p+v)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,x=(d+1)/2,S=(g+1)/2,T=(h+f)/4,E=(u+m)/4,w=(p+v)/4;return b>x&&b>S?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=T/n,s=E/n):x>S?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=T/r,s=w/r):S<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),n=E/s,r=w/s),this.set(n,r,s,t),this}let y=Math.sqrt((v-p)*(v-p)+(u-m)*(u-m)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(v-p)/y,this.y=(u-m)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=me(this.x,e.x,t.x),this.y=me(this.y,e.y,t.y),this.z=me(this.z,e.z,t.z),this.w=me(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=me(this.x,e,t),this.y=me(this.y,e,t),this.z=me(this.z,e,t),this.w=me(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uo.prototype.isVector4=!0;var We=Uo;var $i=class extends En{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Si,this.minFilter=Si,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ls=class Ls{constructor(e,t,n,r,s,a,o,l,c,h,u,f,d,p,m,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,u,f,d,p,m,v)}set(e,t,n,r,s,a,o,l,c,h,u,f,d,p,m,v){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=m,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ls().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ci.setFromMatrixColumn(e,0).length(),s=1/ci.setFromMatrixColumn(e,1).length(),a=1/ci.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=a*h,d=a*u,p=o*h,m=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-m*c,t[9]=-o*l,t[2]=m-f*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,m=c*u;t[0]=f+m*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=m+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,m=c*u;t[0]=f-m*o,t[4]=-a*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=m-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,p=o*h,m=o*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+m,t[1]=l*u,t[5]=m*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,p=o*l,m=o*c;t[0]=l*h,t[4]=m-f*u,t[8]=p*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-m*u}else if(e.order==="XZY"){let f=a*l,d=a*c,p=o*l,m=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+m,t[5]=a*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*h,t[10]=m*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wu,e,Au)}lookAt(e,t,n){let r=this.elements;return pt.subVectors(e,t),pt.lengthSq()===0&&(pt.z=1),pt.normalize(),vn.crossVectors(n,pt),vn.lengthSq()===0&&(Math.abs(n.z)===1?pt.x+=1e-4:pt.z+=1e-4,pt.normalize(),vn.crossVectors(n,pt)),vn.normalize(),kr.crossVectors(pt,vn),r[0]=vn.x,r[4]=kr.x,r[8]=pt.x,r[1]=vn.y,r[5]=kr.y,r[9]=pt.y,r[2]=vn.z,r[6]=kr.z,r[10]=pt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],m=n[6],v=n[10],g=n[14],y=n[3],b=n[7],x=n[11],S=n[15],T=r[0],E=r[4],w=r[8],C=r[12],I=r[1],R=r[5],D=r[9],P=r[13],N=r[2],_=r[6],A=r[10],k=r[14],z=r[3],F=r[7],W=r[11],$=r[15];return s[0]=a*T+o*I+l*N+c*z,s[4]=a*E+o*R+l*_+c*F,s[8]=a*w+o*D+l*A+c*W,s[12]=a*C+o*P+l*k+c*$,s[1]=h*T+u*I+f*N+d*z,s[5]=h*E+u*R+f*_+d*F,s[9]=h*w+u*D+f*A+d*W,s[13]=h*C+u*P+f*k+d*$,s[2]=p*T+m*I+v*N+g*z,s[6]=p*E+m*R+v*_+g*F,s[10]=p*w+m*D+v*A+g*W,s[14]=p*C+m*P+v*k+g*$,s[3]=y*T+b*I+x*N+S*z,s[7]=y*E+b*R+x*_+S*F,s[11]=y*w+b*D+x*A+S*W,s[15]=y*C+b*P+x*k+S*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],m=e[7],v=e[11],g=e[15],y=l*d-c*f,b=o*d-c*u,x=o*f-l*u,S=a*d-c*h,T=a*f-l*h,E=a*u-o*h;return t*(m*y-v*b+g*x)-n*(p*y-v*S+g*T)+r*(p*b-m*S+g*E)-s*(p*x-m*T+v*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(s*h-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],m=e[13],v=e[14],g=e[15],y=t*o-n*a,b=t*l-r*a,x=t*c-s*a,S=n*l-r*o,T=n*c-s*o,E=r*c-s*l,w=h*m-u*p,C=h*v-f*p,I=h*g-d*p,R=u*v-f*m,D=u*g-d*m,P=f*g-d*v,N=y*P-b*D+x*R+S*I-T*C+E*w;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/N;return e[0]=(o*P-l*D+c*R)*_,e[1]=(r*D-n*P-s*R)*_,e[2]=(m*E-v*T+g*S)*_,e[3]=(f*T-u*E-d*S)*_,e[4]=(l*I-a*P-c*C)*_,e[5]=(t*P-r*I+s*C)*_,e[6]=(v*x-p*E-g*b)*_,e[7]=(h*E-f*x+d*b)*_,e[8]=(a*D-o*I+c*w)*_,e[9]=(n*I-t*D-s*w)*_,e[10]=(p*T-m*x+g*y)*_,e[11]=(u*x-h*T-d*y)*_,e[12]=(o*C-a*R-l*w)*_,e[13]=(t*R-n*C+r*w)*_,e[14]=(m*b-p*S-v*y)*_,e[15]=(h*S-u*b+f*y)*_,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,f=s*c,d=s*h,p=s*u,m=a*h,v=a*u,g=o*u,y=l*c,b=l*h,x=l*u,S=n.x,T=n.y,E=n.z;return r[0]=(1-(m+g))*S,r[1]=(d+x)*S,r[2]=(p-b)*S,r[3]=0,r[4]=(d-x)*T,r[5]=(1-(f+g))*T,r[6]=(v+y)*T,r[7]=0,r[8]=(p+b)*E,r[9]=(v-y)*E,r[10]=(1-(f+m))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=ci.set(r[0],r[1],r[2]).length(),o=ci.set(r[4],r[5],r[6]).length(),l=ci.set(r[8],r[9],r[10]).length();s<0&&(a=-a),It.copy(this);let c=1/a,h=1/o,u=1/l;return It.elements[0]*=c,It.elements[1]*=c,It.elements[2]*=c,It.elements[4]*=h,It.elements[5]*=h,It.elements[6]*=h,It.elements[8]*=u,It.elements[9]*=u,It.elements[10]*=u,t.setFromRotationMatrix(It),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=wn,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),p,m;if(l)p=s/(a-s),m=a*s/(a-s);else if(o===wn)p=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===ji)p=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=wn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),p,m;if(l)p=1/(a-s),m=a/(a-s);else if(o===wn)p=-2/(a-s),m=-(a+s)/(a-s);else if(o===ji)p=-1/(a-s),m=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ls.prototype.isMatrix4=!0;var ae=Ls,ci=new M,It=new ae,wu=new M(0,0,0),Au=new M(1,1,1),vn=new M,kr=new M,pt=new M,Vl=new ae,Gl=new et,wt=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gl.setFromEuler(this),this.setFromQuaternion(Gl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wt.DEFAULT_ORDER="XYZ";var er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Eu=0,Wl=new M,hi=new et,Kt=new ae,Ur=new M,Wi=new M,Tu=new M,Ru=new et,ql=new M(1,0,0),Xl=new M(0,1,0),Yl=new M(0,0,1),Zl={type:"added"},Cu={type:"removed"},ui={type:"childadded",child:null},Ra={type:"childremoved",child:null},ye=class i extends An{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new M,t=new wt,n=new et,r=new M(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ae},normalMatrix:{value:new re}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hi.setFromAxisAngle(e,t),this.quaternion.multiply(hi),this}rotateOnWorldAxis(e,t){return hi.setFromAxisAngle(e,t),this.quaternion.premultiply(hi),this}rotateX(e){return this.rotateOnAxis(ql,e)}rotateY(e){return this.rotateOnAxis(Xl,e)}rotateZ(e){return this.rotateOnAxis(Yl,e)}translateOnAxis(e,t){return Wl.copy(e).applyQuaternion(this.quaternion),this.position.add(Wl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ql,e)}translateY(e){return this.translateOnAxis(Xl,e)}translateZ(e){return this.translateOnAxis(Yl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ur.copy(e):Ur.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Wi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kt.lookAt(Wi,Ur,this.up):Kt.lookAt(Ur,Wi,this.up),this.quaternion.setFromRotationMatrix(Kt),r&&(Kt.extractRotation(r.matrixWorld),hi.setFromRotationMatrix(Kt),this.quaternion.premultiply(hi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Le("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zl),ui.child=e,this.dispatchEvent(ui),ui.child=null):Le("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cu),Ra.child=e,this.dispatchEvent(Ra),Ra.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zl),ui.child=e,this.dispatchEvent(ui),ui.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wi,e,Tu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wi,Ru,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ye.DEFAULT_UP=new M(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Je=class extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Ic={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yn={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function Ca(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Z=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=_t.workingColorSpace){if(e=vu(e,1),t=me(t,0,1),n=me(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Ca(a,s,e+1/3),this.g=Ca(a,s,e),this.b=Ca(a,s,e-1/3)}return _t.colorSpaceToWorking(this,r),this}setStyle(e,t=Mt){function n(s){s!==void 0&&parseFloat(s)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let n=Ic[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tn(e.r),this.g=tn(e.g),this.b=tn(e.b),this}copyLinearToSRGB(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return _t.workingToColorSpace($e.copy(this),e),Math.round(me($e.r*255,0,255))*65536+Math.round(me($e.g*255,0,255))*256+Math.round(me($e.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace($e.copy(this),t);let n=$e.r,r=$e.g,s=$e.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace($e.copy(this),t),e.r=$e.r,e.g=$e.g,e.b=$e.b,e}getStyle(e=Mt){_t.workingToColorSpace($e.copy(this),e);let t=$e.r,n=$e.g,r=$e.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(yn),this.setHSL(yn.h+e,yn.s+t,yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yn),e.getHSL(Fr);let n=Ma(yn.h,Fr.h,t),r=Ma(yn.s,Fr.s,t),s=Ma(yn.l,Fr.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new Z;Z.NAMES=Ic;var tr=class extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wt,this.environmentIntensity=1,this.environmentRotation=new wt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Lt=new M,Jt=new M,Da=new M,Qt=new M,fi=new M,di=new M,Kl=new M,Ia=new M,La=new M,Pa=new M,Na=new We,ka=new We,Ua=new We,Mn=class i{constructor(e=new M,t=new M,n=new M){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Lt.subVectors(e,t),r.cross(Lt);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Lt.subVectors(r,t),Jt.subVectors(n,t),Da.subVectors(e,t);let a=Lt.dot(Lt),o=Lt.dot(Jt),l=Lt.dot(Da),c=Jt.dot(Jt),h=Jt.dot(Da),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return s.set(1-d-p,p,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Qt)===null?!1:Qt.x>=0&&Qt.y>=0&&Qt.x+Qt.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,Qt)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Qt.x),l.addScaledVector(a,Qt.y),l.addScaledVector(o,Qt.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Na.setScalar(0),ka.setScalar(0),Ua.setScalar(0),Na.fromBufferAttribute(e,t),ka.fromBufferAttribute(e,n),Ua.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Na,s.x),a.addScaledVector(ka,s.y),a.addScaledVector(Ua,s.z),a}static isFrontFacing(e,t,n,r){return Lt.subVectors(n,t),Jt.subVectors(e,t),Lt.cross(Jt).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Lt.subVectors(this.c,this.b),Jt.subVectors(this.a,this.b),Lt.cross(Jt).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;fi.subVectors(r,n),di.subVectors(s,n),Ia.subVectors(e,n);let l=fi.dot(Ia),c=di.dot(Ia);if(l<=0&&c<=0)return t.copy(n);La.subVectors(e,r);let h=fi.dot(La),u=di.dot(La);if(h>=0&&u<=h)return t.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(fi,a);Pa.subVectors(e,s);let d=fi.dot(Pa),p=di.dot(Pa);if(p>=0&&d<=p)return t.copy(s);let m=d*c-l*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(di,o);let v=h*p-d*u;if(v<=0&&u-h>=0&&d-p>=0)return Kl.subVectors(s,r),o=(u-h)/(u-h+(d-p)),t.copy(r).addScaledVector(Kl,o);let g=1/(v+m+f);return a=m*g,o=f*g,t.copy(n).addScaledVector(fi,a).addScaledVector(di,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nn=class{constructor(e=new M(1/0,1/0,1/0),t=new M(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pt):Pt.fromBufferAttribute(s,a),Pt.applyMatrix4(e.matrixWorld),this.expandByPoint(Pt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Or.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Or.copy(n.boundingBox)),Or.applyMatrix4(e.matrixWorld),this.union(Or)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pt),Pt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qi),Br.subVectors(this.max,qi),pi.subVectors(e.a,qi),mi.subVectors(e.b,qi),gi.subVectors(e.c,qi),bn.subVectors(mi,pi),Sn.subVectors(gi,mi),Fn.subVectors(pi,gi);let t=[0,-bn.z,bn.y,0,-Sn.z,Sn.y,0,-Fn.z,Fn.y,bn.z,0,-bn.x,Sn.z,0,-Sn.x,Fn.z,0,-Fn.x,-bn.y,bn.x,0,-Sn.y,Sn.x,0,-Fn.y,Fn.x,0];return!Fa(t,pi,mi,gi,Br)||(t=[1,0,0,0,1,0,0,0,1],!Fa(t,pi,mi,gi,Br))?!1:(zr.crossVectors(bn,Sn),t=[zr.x,zr.y,zr.z],Fa(t,pi,mi,gi,Br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},jt=[new M,new M,new M,new M,new M,new M,new M,new M],Pt=new M,Or=new nn,pi=new M,mi=new M,gi=new M,bn=new M,Sn=new M,Fn=new M,qi=new M,Br=new M,zr=new M,On=new M;function Fa(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){On.fromArray(i,s);let o=r.x*Math.abs(On.x)+r.y*Math.abs(On.y)+r.z*Math.abs(On.z),l=e.dot(On),c=t.dot(On),h=n.dot(On);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var en=Du();function Du(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function Iu(i){Math.abs(i)>65504&&Ue("DataUtils.toHalfFloat(): Value out of range."),i=me(i,-65504,65504),en.floatView[0]=i;let e=en.uint32View[0],t=e>>23&511;return en.baseTable[t]+((e&8388607)>>en.shiftTable[t])}function Lu(i){let e=i>>10;return en.uint32View[0]=en.mantissaTable[en.offsetTable[e]+(i&1023)]+en.exponentTable[e],en.floatView[0]}var Hn=class{static toHalfFloat(e){return Iu(e)}static fromHalfFloat(e){return Lu(e)}},Ve=new M,Hr=new he,Pu=0,Ie=class extends An{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Cc,this.updateRanges=[],this.gpuType=Os,this.version=0,this._normalizationScale=e!==void 0?Co(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Hr.fromBufferAttribute(this,t),Hr.applyMatrix3(e),this.setXY(t,Hr.x,Hr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ve.fromBufferAttribute(this,t),Ve.applyMatrix3(e),this.setXYZ(t,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ve.fromBufferAttribute(this,t),Ve.applyMatrix4(e),this.setXYZ(t,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ve.fromBufferAttribute(this,t),Ve.applyNormalMatrix(e),this.setXYZ(t,Ve.x,Ve.y,Ve.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ve.fromBufferAttribute(this,t),Ve.transformDirection(e),this.setXYZ(t,Ve.x,Ve.y,Ve.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):bu(e,this.array)}};var gs=class extends Ie{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xs=class extends Ie{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var te=class extends Ie{constructor(e,t,n){super(new Float32Array(e),t,n)}},Nu=new nn,Xi=new M,Oa=new M,Nt=class{constructor(e=new M,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Nu.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xi.subVectors(e,this.center);let t=Xi.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Xi,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xi.copy(e.center).add(Oa)),this.expandByPoint(Xi.copy(e.center).sub(Oa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ku=0,St=new ae,Ba=new ye,xi=new M,mt=new nn,Yi=new nn,Ye=new M,_e=class i extends An{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mu(e)?xs:gs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new re().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return St.makeRotationFromQuaternion(e),this.applyMatrix4(St),this}rotateX(e){return St.makeRotationX(e),this.applyMatrix4(St),this}rotateY(e){return St.makeRotationY(e),this.applyMatrix4(St),this}rotateZ(e){return St.makeRotationZ(e),this.applyMatrix4(St),this}translate(e,t,n){return St.makeTranslation(e,t,n),this.applyMatrix4(St),this}scale(e,t,n){return St.makeScale(e,t,n),this.applyMatrix4(St),this}lookAt(e){return Ba.lookAt(e),Ba.updateMatrix(),this.applyMatrix4(Ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xi).negate(),this.translate(xi.x,xi.y,xi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new M(-1/0,-1/0,-1/0),new M(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];mt.setFromBufferAttribute(s),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,mt.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,mt.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(mt.min),this.boundingBox.expandByPoint(mt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new M,1/0);return}if(e){let n=this.boundingSphere.center;if(mt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Yi.setFromBufferAttribute(o),this.morphTargetsRelative?(Ye.addVectors(mt.min,Yi.min),mt.expandByPoint(Ye),Ye.addVectors(mt.max,Yi.max),mt.expandByPoint(Ye)):(mt.expandByPoint(Yi.min),mt.expandByPoint(Yi.max))}mt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Ye.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Ye));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ye.fromBufferAttribute(o,c),l&&(xi.fromBufferAttribute(e,c),Ye.add(xi)),r=Math.max(r,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ie(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new M,l[C]=new M;let h=new M,u=new M,f=new M,d=new he,p=new he,m=new he,v=new M,g=new M;function y(C,I,R){c[C]=c[I]=c[R]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,R),d.fromBufferAttribute(s,C),p.fromBufferAttribute(s,I),m.fromBufferAttribute(s,R),u.sub(h),f.sub(h),p.sub(d),m.sub(d);let D=1/(p.x*m.y-m.x*p.y);isFinite(D)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(D),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(D),o[C].add(v),o[I].add(v),o[R].add(v),l[C].add(g),l[I].add(g),l[R].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,I=b.length;C<I;++C){let R=b[C],D=R.start,P=R.count;for(let N=D,_=D+P;N<_;N+=3)y(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let x=new M,S=new M,T=new M,E=new M;function w(C){T.fromBufferAttribute(r,C),E.copy(T);let I=o[C];x.copy(I),x.sub(T.multiplyScalar(T.dot(I))).normalize(),S.crossVectors(E,I);let D=S.dot(l[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,D)}for(let C=0,I=n.count;C<I;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ie(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new M,s=new M,a=new M,o=new M,l=new M,c=new M,h=new M,u=new M;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),m=e.getX(f+1),v=e.getX(f+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ye.fromBufferAttribute(e,t),Ye.normalize(),e.setXYZ(t,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let m=0,v=l.length;m<v;m++){o.isInterleavedBufferAttribute?d=l[m]*o.data.stride+o.offset:d=l[m]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new Ie(f,h,u)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var za=new M,Uu=new M,Fu=new re,qt=class{constructor(e=new M(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=za.subVectors(n,t).cross(Uu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(za),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fu.getNormalMatrix(e),r=this.coplanarPoint(za).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ou=0,rn=class extends An{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=bc,this.side=pr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_c,this.blendDst=Zn,this.blendEquation=Sc,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Z(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Z().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new qt().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var $t=new M,Ha=new M,Vr=new M,Gr=new M,Vn=class{constructor(e=new M,t=new M(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$t)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$t.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($t.copy(this.origin).addScaledVector(this.direction,t),$t.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ha.copy(e).add(t).multiplyScalar(.5),Vr.copy(t).sub(e).normalize(),Gr.copy(this.origin).sub(Ha);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Vr),o=Gr.dot(this.direction),l=-Gr.dot(Vr),c=Gr.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=s*h,u>=0)if(f>=-p)if(f<=p){let m=1/h;u*=m,f*=m,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ha).addScaledVector(Vr,f),d}intersectSphere(e,t){if(e.radius<0)return null;$t.subVectors(e.center,this.origin);let n=$t.dot(this.direction),r=$t.dot($t)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,$t)!==null}intersectTriangle(e,t,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,m=t.y-a.y,v=t.z-a.z,g=n.x-a.x,y=n.y-a.y,b=n.z-a.z,x=Math.abs(l),S=Math.abs(c),T=Math.abs(h),E,w,C,I,R,D,P,N,_,A,k,z;if(x>=S&&x>=T?(C=l,D=u,_=p,z=g,l>=0?(E=c,w=h,I=f,R=d,P=m,N=v,A=y,k=b):(E=h,w=c,I=d,R=f,P=v,N=m,A=b,k=y)):S>=T?(C=c,D=f,_=m,z=y,c>=0?(E=h,w=l,I=d,R=u,P=v,N=p,A=b,k=g):(E=l,w=h,I=u,R=d,P=p,N=v,A=g,k=b)):(C=h,D=d,_=v,z=b,h>=0?(E=l,w=c,I=u,R=f,P=p,N=m,A=g,k=y):(E=c,w=l,I=f,R=u,P=m,N=p,A=y,k=g)),C===0)return null;let F=E/C,W=w/C,$=1/C,j=I-F*D,le=R-W*D,L=P-F*_,q=N-W*_,B=A-F*z,Y=k-W*z,V=B*q-Y*L,K=j*Y-le*B,ne=L*le-q*j;if(r){if(V<0||K<0||ne<0)return null}else if((V<0||K<0||ne<0)&&(V>0||K>0||ne>0))return null;let we=V+K+ne;if(we===0)return null;let Ae=$*(V*D+K*_+ne*z);return(we>0?Ae<0:Ae>0)?null:this.at(Ae/we,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class extends rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Z(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wt,this.combine=ks,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jl=new ae,Bn=new Vn,Wr=new Nt,Ql=new M,qr=new M,Xr=new M,Yr=new M,Va=new M,Zr=new M,jl=new M,Kr=new M,ze=class extends ye{constructor(e=new _e,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Zr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Va.fromBufferAttribute(u,e),a?Zr.addScaledVector(Va,h):Zr.addScaledVector(Va.sub(t),h))}t.add(Zr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(s),Bn.copy(e.ray).recast(e.near),!(Wr.containsPoint(Bn.origin)===!1&&(Bn.intersectSphere(Wr,Ql)===null||Bn.origin.distanceToSquared(Ql)>(e.far-e.near)**2))&&(Jl.copy(s).invert(),Bn.copy(e.ray).applyMatrix4(Jl),!(n.boundingBox!==null&&Bn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bn)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,m=f.length;p<m;p++){let v=f[p],g=a[v.materialIndex],y=Math.max(v.start,d.start),b=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let x=y,S=b;x<S;x+=3){let T=o.getX(x),E=o.getX(x+1),w=o.getX(x+2);r=Jr(this,g,e,n,c,h,u,T,E,w),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);for(let v=p,g=m;v<g;v+=3){let y=o.getX(v),b=o.getX(v+1),x=o.getX(v+2);r=Jr(this,a,e,n,c,h,u,y,b,x),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,m=f.length;p<m;p++){let v=f[p],g=a[v.materialIndex],y=Math.max(v.start,d.start),b=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));for(let x=y,S=b;x<S;x+=3){let T=x,E=x+1,w=x+2;r=Jr(this,g,e,n,c,h,u,T,E,w),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let v=p,g=m;v<g;v+=3){let y=v,b=v+1,x=v+2;r=Jr(this,a,e,n,c,h,u,y,b,x),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function Bu(i,e,t,n,r,s,a,o){let l;if(e.side===yc?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===pr,o),l===null)return null;Kr.copy(o),Kr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Kr);return c<t.near||c>t.far?null:{distance:c,point:Kr.clone(),object:i}}function Jr(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,qr),i.getVertexPosition(l,Xr),i.getVertexPosition(c,Yr);let h=Bu(i,e,t,n,qr,Xr,Yr,jl);if(h){let u=new M;Mn.getBarycoord(jl,qr,Xr,Yr,u),r&&(h.uv=Mn.getInterpolatedAttribute(r,o,l,c,u,new he)),s&&(h.uv1=Mn.getInterpolatedAttribute(s,o,l,c,u,new he)),a&&(h.normal=Mn.getInterpolatedAttribute(a,o,l,c,u,new M),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new M,materialIndex:0};Mn.getNormal(qr,Xr,Yr,f.normal),h.face=f,h.barycoord=u}return h}var Zi=new We,$l=new We,ec=new We,zu=new We,tc=new ae,Qr=new M,Ga=new Nt,nc=new ae,Wa=new Vn,nr=class extends ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$a,this.bindMatrix=new ae,this.bindMatrixInverse=new ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new nn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qr),this.boundingBox.expandByPoint(Qr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Nt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qr),this.boundingSphere.expandByPoint(Qr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ga.copy(this.boundingSphere),Ga.applyMatrix4(r),e.ray.intersectsSphere(Ga)!==!1&&(nc.copy(r).invert(),Wa.copy(e.ray).applyMatrix4(nc),!(this.boundingBox!==null&&Wa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Wa)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new We,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===$a?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ac?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ue("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;$l.fromBufferAttribute(r.attributes.skinIndex,e),ec.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Zi.copy(t),t.set(0,0,0,0)):(Zi.set(t.x,t.y,t.z,1),t.set(0,0,0)),Zi.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=ec.getComponent(s);if(a!==0){let o=$l.getComponent(s);tc.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(zu.copy(Zi).applyMatrix4(tc),a)}}return t.isVector4&&(t.w=Zi.w),t.applyMatrix4(this.bindMatrixInverse)}},_i=class extends ye{constructor(){super(),this.isBone=!0,this.type="Bone"}},Gn=class extends En{constructor(e=null,t=1,n=1,r,s,a,o,l,c=Si,h=Si,u,f){super(null,a,o,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ic=new ae,Hu=new ae,Mi=class i{constructor(e=[],t=[]){this.uuid=Pi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ue("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new ae)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ae;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Hu;ic.multiplyMatrices(o,t[s]),ic.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Gn(t,e,e,Kn,Os);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(Ue("Skeleton: No bone found with UUID:",s),a=new _i),this.bones.push(a),this.boneInverses.push(new ae().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},Wn=class extends Ie{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var zn=new Nt,Vu=new he(.5,.5),jr=new M,vs=class{constructor(e=new qt,t=new qt,n=new qt,r=new qt,s=new qt,a=new qt){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],p=s[8],m=s[9],v=s[10],g=s[11],y=s[12],b=s[13],x=s[14],S=s[15];if(r[0].setComponents(c-a,d-h,g-p,S-y).normalize(),r[1].setComponents(c+a,d+h,g+p,S+y).normalize(),r[2].setComponents(c+o,d+u,g+m,S+b).normalize(),r[3].setComponents(c-o,d-u,g-m,S-b).normalize(),n)r[4].setComponents(l,f,v,x).normalize(),r[5].setComponents(c-l,d-f,g-v,S-x).normalize();else if(r[4].setComponents(c-l,d-f,g-v,S-x).normalize(),t===wn)r[5].setComponents(c+l,d+f,g+v,S+x).normalize();else if(t===ji)r[5].setComponents(l,f,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zn)}intersectsSprite(e){zn.center.set(0,0,0);let t=Vu.distanceTo(e.center);return zn.radius=.7071067811865476+t,zn.applyMatrix4(e.matrixWorld),this.intersectsSphere(zn)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(jr.x=r.normal.x>0?e.max.x:e.min.x,jr.y=r.normal.y>0?e.max.y:e.min.y,jr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(jr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ys=class extends rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Z(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rc=new ae,lo=new Vn,$r=new Nt,es=new M,ir=class extends ye{constructor(e=new _e,t=new ys){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),$r.radius+=s,e.ray.intersectsSphere($r)===!1)return;rc.copy(r).invert(),lo.copy(e.ray).applyMatrix4(rc);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,m=d;p<m;p++){let v=c.getX(p);es.fromBufferAttribute(u,v),sc(es,v,l,r,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,m=d;p<m;p++)es.fromBufferAttribute(u,p),sc(es,p,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function sc(i,e,t,n,r,s,a){let o=lo.distanceSqToPoint(i);if(o<t){let l=new M;lo.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var wi=class i extends _e{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,a,s,0),p("z","y","x",1,-1,n,t,-e,a,s,1),p("x","z","y",1,1,e,n,t,r,a,2),p("x","z","y",1,-1,e,n,-t,r,a,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function p(m,v,g,y,b,x,S,T,E,w,C){let I=x/E,R=S/w,D=x/2,P=S/2,N=T/2,_=E+1,A=w+1,k=0,z=0,F=new M;for(let W=0;W<A;W++){let $=W*R-P;for(let j=0;j<_;j++){let le=j*I-D;F[m]=le*y,F[v]=$*b,F[g]=N,c.push(F.x,F.y,F.z),F[m]=0,F[v]=0,F[g]=T>0?1:-1,h.push(F.x,F.y,F.z),u.push(j/E),u.push(1-W/w),k+=1}}for(let W=0;W<w;W++)for(let $=0;$<E;$++){let j=f+$+_*W,le=f+$+_*(W+1),L=f+($+1)+_*(W+1),q=f+($+1)+_*W;l.push(j,le,q),l.push(le,L,q),z+=6}o.addGroup(d,z,C),d+=z,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var sn=class i extends _e{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],p=0,m=[],v=n/2,g=0;y(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(d,2));function y(){let x=new M,S=new M,T=0,E=(t-e)/n;for(let w=0;w<=s;w++){let C=[],I=w/s,R=I*(t-e)+e;for(let D=0;D<=r;D++){let P=D/r,N=P*l+o,_=Math.sin(N),A=Math.cos(N);S.x=R*_,S.y=-I*n+v,S.z=R*A,u.push(S.x,S.y,S.z),x.set(_,E,A).normalize(),f.push(x.x,x.y,x.z),d.push(P,1-I),C.push(p++)}m.push(C)}for(let w=0;w<r;w++)for(let C=0;C<s;C++){let I=m[C][w],R=m[C+1][w],D=m[C+1][w+1],P=m[C][w+1];(e>0||C!==0)&&(h.push(I,R,P),T+=3),(t>0||C!==s-1)&&(h.push(R,D,P),T+=3)}c.addGroup(g,T,0),g+=T}function b(x){let S=p,T=new he,E=new M,w=0,C=x===!0?e:t,I=x===!0?1:-1;for(let D=1;D<=r;D++)u.push(0,v*I,0),f.push(0,I,0),d.push(.5,.5),p++;let R=p;for(let D=0;D<=r;D++){let N=D/r*l+o,_=Math.cos(N),A=Math.sin(N);E.x=C*A,E.y=v*I,E.z=C*_,u.push(E.x,E.y,E.z),f.push(0,I,0),T.x=_*.5+.5,T.y=A*.5*I+.5,d.push(T.x,T.y),p++}for(let D=0;D<r;D++){let P=S+D,N=R+D;x===!0?h.push(N,N+1,P):h.push(N+1,N,P),w+=3}c.addGroup(g,w,x===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},rr=class i extends sn{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},bs=class i extends _e{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];o(r),c(n),h(),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(s.slice(),3)),this.setAttribute("uv",new te(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let b=new M,x=new M,S=new M;for(let T=0;T<t.length;T+=3)d(t[T+0],b),d(t[T+1],x),d(t[T+2],S),l(b,x,S,y)}function l(y,b,x,S){let T=S+1,E=[];for(let w=0;w<=T;w++){E[w]=[];let C=y.clone().lerp(x,w/T),I=b.clone().lerp(x,w/T),R=T-w;for(let D=0;D<=R;D++)D===0&&w===T?E[w][D]=C:E[w][D]=C.clone().lerp(I,D/R)}for(let w=0;w<T;w++)for(let C=0;C<2*(T-w)-1;C++){let I=Math.floor(C/2);C%2===0?(f(E[w][I+1]),f(E[w+1][I]),f(E[w][I])):(f(E[w][I+1]),f(E[w+1][I+1]),f(E[w+1][I]))}}function c(y){let b=new M;for(let x=0;x<s.length;x+=3)b.x=s[x+0],b.y=s[x+1],b.z=s[x+2],b.normalize().multiplyScalar(y),s[x+0]=b.x,s[x+1]=b.y,s[x+2]=b.z}function h(){let y=new M;for(let b=0;b<s.length;b+=3){y.x=s[b+0],y.y=s[b+1],y.z=s[b+2];let x=v(y)/2/Math.PI+.5,S=g(y)/Math.PI+.5;a.push(x,1-S)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let b=a[y+0],x=a[y+2],S=a[y+4],T=Math.max(b,x,S),E=Math.min(b,x,S);T>.9&&E<.1&&(b<.2&&(a[y+0]+=1),x<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function d(y,b){let x=y*3;b.x=e[x+0],b.y=e[x+1],b.z=e[x+2]}function p(){let y=new M,b=new M,x=new M,S=new M,T=new he,E=new he,w=new he;for(let C=0,I=0;C<s.length;C+=9,I+=6){y.set(s[C+0],s[C+1],s[C+2]),b.set(s[C+3],s[C+4],s[C+5]),x.set(s[C+6],s[C+7],s[C+8]),T.set(a[I+0],a[I+1]),E.set(a[I+2],a[I+3]),w.set(a[I+4],a[I+5]),S.copy(y).add(b).add(x).divideScalar(3);let R=v(S);m(T,I+0,y,R),m(E,I+2,b,R),m(w,I+4,x,R)}}function m(y,b,x,S){S<0&&y.x===1&&(a[b]=y.x-1),x.x===0&&x.z===0&&(a[b]=S/2/Math.PI+.5)}function v(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};function Gu(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Lc(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=Zu(i,e,s,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let f=t;f<r;f+=t){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return sr(s,a,t,o,l,c,0),a}function Lc(i,e,t,n,r){let s;if(r===af(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=ac(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=ac(a/n|0,i[a],i[a+1],s);return s&&Ai(s,s.next)&&(or(s),s=s.next),s}function qn(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ai(t,t.next)||ke(t.prev,t,t.next)===0)){if(or(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function sr(i,e,t,n,r,s,a){if(!i)return;!a&&s&&$u(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?qu(i,n,r,s):Wu(i)){e.push(l.i,i.i,c.i),or(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Xu(qn(i),e),sr(i,e,t,n,r,s,2)):a===2&&Yu(i,e,t,n,r,s):sr(qn(i),e,t,n,r,s,1);break}}}function Wu(i){let e=i.prev,t=i,n=i.next;if(ke(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(r,s,a),u=Math.min(o,l,c),f=Math.max(r,s,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Ki(r,o,s,l,a,c,p.x,p.y)&&ke(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function qu(i,e,t,n){let r=i.prev,s=i,a=i.next;if(ke(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),m=Math.max(o,l,c),v=Math.max(h,u,f),g=co(d,p,e,t,n),y=co(m,v,e,t,n),b=i.prevZ,x=i.nextZ;for(;b&&b.z>=g&&x&&x.z<=y;){if(b.x>=d&&b.x<=m&&b.y>=p&&b.y<=v&&b!==r&&b!==a&&Ki(o,h,l,u,c,f,b.x,b.y)&&ke(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=d&&x.x<=m&&x.y>=p&&x.y<=v&&x!==r&&x!==a&&Ki(o,h,l,u,c,f,x.x,x.y)&&ke(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=g;){if(b.x>=d&&b.x<=m&&b.y>=p&&b.y<=v&&b!==r&&b!==a&&Ki(o,h,l,u,c,f,b.x,b.y)&&ke(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=y;){if(x.x>=d&&x.x<=m&&x.y>=p&&x.y<=v&&x!==r&&x!==a&&Ki(o,h,l,u,c,f,x.x,x.y)&&ke(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Xu(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Ai(n,r)&&Nc(n,t,t.next,r)&&ar(n,r)&&ar(r,n)&&(e.push(n.i,t.i,r.i),or(t),or(t.next),t=i=r),t=t.next}while(t!==i);return qn(t)}function Yu(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&nf(a,o)){let l=kc(a,o);a=qn(a,a.next),l=qn(l,l.next),sr(a,e,t,n,r,s,0),sr(l,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Zu(i,e,t,n){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*n,l=s<a-1?e[s+1]*n:i.length,c=Lc(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(tf(c))}r.sort(Ku);for(let s=0;s<r.length;s++)t=Ju(r[s],t);return t}function Ku(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Ju(i,e){let t=Qu(i,e);if(!t)return e;let n=kc(t,i);return qn(n,n.next),qn(t,t.next)}function Qu(i,e){let t=e,n=i.x,r=i.y,s=-1/0,a;if(Ai(i,t))return t;do{if(Ai(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Pc(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);ar(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&ju(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function ju(i,e){return ke(i.prev,i,e.prev)<0&&ke(e.next,i,i.next)<0}function $u(i,e,t,n){let r=i;do r.z===0&&(r.z=co(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,ef(r)}function ef(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function co(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function tf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Pc(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Ki(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&Pc(i,e,t,n,r,s,a,o)}function nf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!rf(i,e)&&(ar(i,e)&&ar(e,i)&&sf(i,e)&&(ke(i.prev,i,e.prev)||ke(i,e.prev,e))||Ai(i,e)&&ke(i.prev,i,i.next)>0&&ke(e.prev,e,e.next)>0)}function ke(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ai(i,e){return i.x===e.x&&i.y===e.y}function Nc(i,e,t,n){let r=ns(ke(i,e,t)),s=ns(ke(i,e,n)),a=ns(ke(t,n,i)),o=ns(ke(t,n,e));return!!(r!==s&&a!==o||r===0&&ts(i,t,e)||s===0&&ts(i,n,e)||a===0&&ts(t,i,n)||o===0&&ts(t,e,n))}function ts(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ns(i){return i>0?1:i<0?-1:0}function rf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Nc(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ar(i,e){return ke(i.prev,i,i.next)<0?ke(i,e,i.next)>=0&&ke(i,i.prev,e)>=0:ke(i,e,i.prev)<0||ke(i,i.next,e)<0}function sf(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function kc(i,e){let t=ho(i.i,i.x,i.y),n=ho(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function ac(i,e,t,n){let r=ho(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function or(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ho(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function af(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var uo=class{static triangulate(e,t,n=2){return Gu(e,t,n)}},lr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];oc(e),lc(n,e);let a=e.length;t.forEach(oc);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,lc(n,t[l]);let o=uo.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function oc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function lc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var an=class i extends bs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Xn=class i extends _e{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=e/o,f=t/l,d=[],p=[],m=[],v=[];for(let g=0;g<h;g++){let y=g*f-a;for(let b=0;b<c;b++){let x=b*u-s;p.push(x,-y,0),m.push(0,0,1),v.push(b/o),v.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let b=y+c*g,x=y+c*(g+1),S=y+1+c*(g+1),T=y+1+c*g;d.push(b,x,T),d.push(x,S,T)}this.setIndex(d),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(m,3)),this.setAttribute("uv",new te(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ei=class i extends _e{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],h=[],u=[],f=new M,d=new M,p=new M;for(let m=0;m<=n;m++){let v=a+m/n*o;for(let g=0;g<=r;g++){let y=g/r*s;d.x=(e+t*Math.cos(v))*Math.cos(y),d.y=(e+t*Math.cos(v))*Math.sin(y),d.z=t*Math.sin(v),c.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/r),u.push(m/n)}}for(let m=1;m<=n;m++)for(let v=1;v<=r;v++){let g=(r+1)*m+v-1,y=(r+1)*(m-1)+v-1,b=(r+1)*(m-1)+v,x=(r+1)*m+v;l.push(g,y,x),l.push(y,b,x)}this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Do(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(cc(r))r.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(cc(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function ot(i){let e={};for(let t=0;t<i.length;t++){let n=Do(i[t]);for(let r in n)e[r]=n[r]}return e}function cc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function of(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}var lf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,At=class extends rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lf,this.fragmentShader=cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Do(e.uniforms),this.uniformsGroups=of(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Z().setHex(r.value);break;case"v2":this.uniforms[n].value=new he().fromArray(r.value);break;case"v3":this.uniforms[n].value=new M().fromArray(r.value);break;case"v4":this.uniforms[n].value=new We().fromArray(r.value);break;case"m3":this.uniforms[n].value=new re().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ae().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}};var tt=class extends rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Z(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ut=class extends rn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Z(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wt,this.combine=ks,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},cr=class extends rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};function vi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function is(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Tn=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ss=class extends Tn{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:no,endingEnd:no}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case io:s=e,o=2*t-n;break;case ro:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case io:a=e,l=2*n-t;break;case ro:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(r-t),m=p*p,v=m*p,g=-f*v+2*f*m-f*p,y=(1+f)*v+(-1.5-2*f)*m+(-.5+f)*p+1,b=(-1-d)*v+(1.5+d)*m+.5*p,x=d*v-d*m;for(let S=0;S!==o;++S)s[S]=g*a[h+S]+y*a[c+S]+b*a[l+S]+x*a[u+S];return s}},_s=class extends Tn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),u=1-h;for(let f=0;f!==o;++f)s[f]=a[c+f]*u+a[l+f]*h;return s}},Ms=class extends Tn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ws=class extends Tn{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(r-t),m=1-p;for(let v=0;v!==o;++v)s[v]=a[c+v]*m+a[l+v]*p;return s}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let m=a[c+p],v=a[l+p],g=d*f+p*2,y=u[g],b=u[g+1],x=e*f+p*2,S=h[x],T=h[x+1],E=uf(n,t,y,S,r);s[p]=Uc(E,m,b,T,v)}return s}};function Uc(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function hf(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function uf(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let o=Uc(s,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let l=hf(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var gt=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vi(t,this.TimeBufferType),this.values=vi(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vi(e.times,Array),values:vi(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),is(e.settings)&&(n.settings={inTangents:vi(e.settings.inTangents,Array),outTangents:vi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ms(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _s(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ss(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ws(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Qi:t=this.InterpolantFactoryMethodDiscrete;break;case us:t=this.InterpolantFactoryMethodLinear;break;case as:t=this.InterpolantFactoryMethodSmooth;break;case to:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ue("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qi;case this.InterpolantFactoryMethodLinear:return us;case this.InterpolantFactoryMethodSmooth:return as;case this.InterpolantFactoryMethodBezier:return to}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;is(this.settings)&&(hc(this.settings.inTangents,e),hc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;is(this.settings)&&(uc(this.settings.inTangents,e),uc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Le("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Le("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Le("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Le("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&gu(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Le("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===as,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let m=t[u+p];if(m!==t[f+p]||m!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,is(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function hc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function uc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}gt.prototype.ValueTypeName="";gt.prototype.TimeBufferType=Float32Array;gt.prototype.ValueBufferType=Float32Array;gt.prototype.DefaultInterpolation=us;var Rn=class extends gt{constructor(e,t,n){super(e,t,n)}};Rn.prototype.ValueTypeName="bool";Rn.prototype.ValueBufferType=Array;Rn.prototype.DefaultInterpolation=Qi;Rn.prototype.InterpolantFactoryMethodLinear=void 0;Rn.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends gt{constructor(e,t,n,r){super(e,t,n,r)}};As.prototype.ValueTypeName="color";var Es=class extends gt{constructor(e,t,n,r){super(e,t,n,r)}};Es.prototype.ValueTypeName="number";var Ts=class extends Tn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)et.slerpFlat(s,0,a,c-o,a,c,l);return s}},hr=class extends gt{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ts(this.times,this.values,this.getValueSize(),e)}};hr.prototype.ValueTypeName="quaternion";hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Cn=class extends gt{constructor(e,t,n){super(e,t,n)}};Cn.prototype.ValueTypeName="string";Cn.prototype.ValueBufferType=Array;Cn.prototype.DefaultInterpolation=Qi;Cn.prototype.InterpolantFactoryMethodLinear=void 0;Cn.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends gt{constructor(e,t,n,r){super(e,t,n,r)}};Rs.prototype.ValueTypeName="vector";var Cs=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fc=new Cs,Ds=class{constructor(e){this.manager=e!==void 0?e:Fc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ds.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ti=class extends ye{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Z(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Yn=class extends Ti{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Z(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},qa=new ae,fc=new M,dc=new M,ur=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=Fs,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fc.setFromMatrixPosition(e.matrixWorld),t.position.copy(fc),dc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){qa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(qa,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===ji||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(qa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rs=new M,ss=new et,Wt=new M,fr=class extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rs,ss,Wt),Wt.x===1&&Wt.y===1&&Wt.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rs,ss,Wt.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(rs,ss,Wt),Wt.x===1&&Wt.y===1&&Wt.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rs,ss,Wt.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},_n=new M,pc=new he,mc=new he,Ri=class extends fr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ds*2*Math.atan(Math.tan(_a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_n.x,_n.y).multiplyScalar(-e/_n.z),_n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_n.x,_n.y).multiplyScalar(-e/_n.z)}getViewSize(e,t){return this.getViewBounds(e,pc,mc),t.subVectors(mc,pc)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_a*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fo=class extends ur{constructor(){super(new Ri(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ds*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Dn=class extends Ti{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new fo}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}};var Is=class extends fr{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},po=class extends ur{constructor(){super(new Is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},on=class extends Ti{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new po}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ln=class extends _e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Io="\\[\\]\\.:\\/",ff=new RegExp("["+Io+"]","g"),Lo="[^"+Io+"]",df="[^"+Io.replace("\\.","")+"]",pf=/((?:WC+[\/:])*)/.source.replace("WC",Lo),mf=/(WCOD+)?/.source.replace("WCOD",df),gf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lo),xf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lo),vf=new RegExp("^"+pf+mf+gf+xf+"$"),yf=["material","materials","bones","map"],mo=class{constructor(e,t,n){let r=n||De.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},De=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ff,"")}static parseTrackName(e){let t=vf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);yf.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;Le("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=mo;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mg=new Float32Array(1);var gc=new ae,dr=class{constructor(e,t,n=0,r=1/0){this.ray=new Vn(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Le("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gc),this}intersectObject(e,t=!0,n=[]){return go(e,this,n,t),n.sort(xc),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)go(e[r],this,n,t);return n.sort(xc),n}};function xc(i,e){return i.distance-e.distance}function go(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)go(s[a],e,t,!0)}}var Fo=class Fo{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};Fo.prototype.isMatrix2=!0;var xo=Fo;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__="187");var Sf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_f=`#ifdef USE_ALPHAHASH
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
#endif`,Mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Af=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ef=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tf=`#ifdef USE_AOMAP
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
#endif`,Rf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cf=`#ifdef USE_BATCHING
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
#endif`,Df=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,If=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nf=`#ifdef USE_IRIDESCENCE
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
#endif`,kf=`#ifdef USE_BUMPMAP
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
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wf=`#define PI 3.141592653589793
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
} // validated`,qf=`vec3 transformedNormal = objectNormal;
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
#endif`,Xf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ed=`#ifdef USE_ENVMAP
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
#endif`,td=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nd=`#ifdef USE_ENVMAP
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
#endif`,id=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ad=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,od=`#ifdef USE_GRADIENTMAP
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
}`,ld=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ud=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fd=`#ifdef USE_ENVMAP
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
#endif`,dd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,md=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xd=`PhysicalMaterial material;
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
#endif`,vd=`uniform sampler2D dfgLUT;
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
}`,yd=`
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
#endif`,bd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_d=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Md=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ad=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ed=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Td=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dd=`#if defined( USE_POINTS_UV )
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
#endif`,Id=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ld=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nd=`#if defined( USE_MORPHCOLORS )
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
#endif`,kd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ud=`#ifdef USE_MORPHTARGETS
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
#endif`,Fd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Od=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gd=`#ifdef USE_NORMALMAP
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
#endif`,Wd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$d=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ep=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ip=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sp=`float getShadowMask() {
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
}`,ap=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,op=`#ifdef USE_SKINNING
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
#endif`,lp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cp=`#ifdef USE_SKINNING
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
#endif`,hp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,up=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pp=`#ifdef USE_TRANSMISSION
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
#endif`,mp=`#ifdef USE_TRANSMISSION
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
#endif`,gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sp=`uniform sampler2D t2D;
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mp=`uniform float backgroundBlurriness;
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
}`,wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ap=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ep=`#include <common>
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
}`,Tp=`#if DEPTH_PACKING == 3200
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
}`,Rp=`#define DISTANCE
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
}`,Cp=`#define DISTANCE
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ip=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lp=`uniform float scale;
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
}`,Pp=`uniform vec3 diffuse;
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
}`,Np=`#include <common>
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
}`,kp=`uniform vec3 diffuse;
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
}`,Up=`#define LAMBERT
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
}`,Fp=`#define LAMBERT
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
}`,Op=`#define MATCAP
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
}`,Bp=`#define MATCAP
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
}`,zp=`#define NORMAL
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
}`,Hp=`#define NORMAL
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
}`,Vp=`#define PHONG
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
}`,Gp=`#define PHONG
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
}`,Wp=`#define STANDARD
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
}`,qp=`#define STANDARD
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
}`,Xp=`#define TOON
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
}`,Yp=`#define TOON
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
}`,Zp=`uniform float size;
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
}`,Kp=`uniform vec3 diffuse;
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
}`,Jp=`#include <common>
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
}`,Qp=`uniform vec3 color;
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
}`,jp=`uniform float rotation;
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
}`,$p=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:Sf,alphahash_pars_fragment:_f,alphamap_fragment:Mf,alphamap_pars_fragment:wf,alphatest_fragment:Af,alphatest_pars_fragment:Ef,aomap_fragment:Tf,aomap_pars_fragment:Rf,batching_pars_vertex:Cf,batching_vertex:Df,begin_vertex:If,beginnormal_vertex:Lf,bsdfs:Pf,iridescence_fragment:Nf,bumpmap_pars_fragment:kf,clipping_planes_fragment:Uf,clipping_planes_pars_fragment:Ff,clipping_planes_pars_vertex:Of,clipping_planes_vertex:Bf,color_fragment:zf,color_pars_fragment:Hf,color_pars_vertex:Vf,color_vertex:Gf,common:Wf,defaultnormal_vertex:qf,displacementmap_pars_vertex:Xf,displacementmap_vertex:Yf,emissivemap_fragment:Zf,emissivemap_pars_fragment:Kf,colorspace_fragment:Jf,colorspace_pars_fragment:Qf,envmap_fragment:jf,envmap_common_pars_fragment:$f,envmap_pars_fragment:ed,envmap_pars_vertex:td,envmap_physical_pars_fragment:fd,envmap_vertex:nd,fog_vertex:id,fog_pars_vertex:rd,fog_fragment:sd,fog_pars_fragment:ad,gradientmap_pars_fragment:od,lightmap_pars_fragment:ld,lights_lambert_fragment:cd,lights_lambert_pars_fragment:hd,lights_pars_begin:ud,lights_toon_fragment:dd,lights_toon_pars_fragment:pd,lights_phong_fragment:md,lights_phong_pars_fragment:gd,lights_physical_fragment:xd,lights_physical_pars_fragment:vd,lights_fragment_begin:yd,lights_fragment_maps:bd,lights_fragment_end:Sd,lightprobes_pars_fragment:_d,logdepthbuf_fragment:Md,logdepthbuf_pars_fragment:wd,logdepthbuf_pars_vertex:Ad,logdepthbuf_vertex:Ed,map_fragment:Td,map_pars_fragment:Rd,map_particle_fragment:Cd,map_particle_pars_fragment:Dd,metalnessmap_fragment:Id,metalnessmap_pars_fragment:Ld,morphinstance_vertex:Pd,morphcolor_vertex:Nd,morphnormal_vertex:kd,morphtarget_pars_vertex:Ud,morphtarget_vertex:Fd,normal_fragment_begin:Od,normal_fragment_maps:Bd,normal_pars_fragment:zd,normal_pars_vertex:Hd,normal_vertex:Vd,normalmap_pars_fragment:Gd,clearcoat_normal_fragment_begin:Wd,clearcoat_normal_fragment_maps:qd,clearcoat_pars_fragment:Xd,iridescence_pars_fragment:Yd,opaque_fragment:Zd,packing:Kd,premultiplied_alpha_fragment:Jd,project_vertex:Qd,dithering_fragment:jd,dithering_pars_fragment:$d,roughnessmap_fragment:ep,roughnessmap_pars_fragment:tp,shadowmap_pars_fragment:np,shadowmap_pars_vertex:ip,shadowmap_vertex:rp,shadowmask_pars_fragment:sp,skinbase_vertex:ap,skinning_pars_vertex:op,skinning_vertex:lp,skinnormal_vertex:cp,specularmap_fragment:hp,specularmap_pars_fragment:up,tonemapping_fragment:fp,tonemapping_pars_fragment:dp,transmission_fragment:pp,transmission_pars_fragment:mp,uv_pars_fragment:gp,uv_pars_vertex:xp,uv_vertex:vp,worldpos_vertex:yp,background_vert:bp,background_frag:Sp,backgroundCube_vert:_p,backgroundCube_frag:Mp,cube_vert:wp,cube_frag:Ap,depth_vert:Ep,depth_frag:Tp,distance_vert:Rp,distance_frag:Cp,equirect_vert:Dp,equirect_frag:Ip,linedashed_vert:Lp,linedashed_frag:Pp,meshbasic_vert:Np,meshbasic_frag:kp,meshlambert_vert:Up,meshlambert_frag:Fp,meshmatcap_vert:Op,meshmatcap_frag:Bp,meshnormal_vert:zp,meshnormal_frag:Hp,meshphong_vert:Vp,meshphong_frag:Gp,meshphysical_vert:Wp,meshphysical_frag:qp,meshtoon_vert:Xp,meshtoon_frag:Yp,points_vert:Zp,points_frag:Kp,shadow_vert:Jp,shadow_frag:Qp,sprite_vert:jp,sprite_frag:$p},G={common:{diffuse:{value:new Z(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Z(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Z(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Z(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Oc={basic:{uniforms:ot([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:ot([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new Z(0)},envMapIntensity:{value:1}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:ot([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new Z(0)},specular:{value:new Z(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:ot([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new Z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:ot([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new Z(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:ot([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:ot([G.points,G.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:ot([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:ot([G.common,G.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:ot([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:ot([G.sprite,G.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distance:{uniforms:ot([G.common,G.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distance_vert,fragmentShader:ge.distance_frag},shadow:{uniforms:ot([G.lights,G.fog,{color:{value:new Z(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};Oc.physical={uniforms:ot([Oc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Z(0)},specularColor:{value:new Z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var em=new re;em.set(-1,0,0,0,1,0,0,0,1);var Xb={[mr]:"LINEAR_TONE_MAPPING",[vo]:"REINHARD_TONE_MAPPING",[yo]:"CINEON_TONE_MAPPING",[Ii]:"ACES_FILMIC_TONE_MAPPING",[So]:"AGX_TONE_MAPPING",[_o]:"NEUTRAL_TONE_MAPPING",[bo]:"CUSTOM_TONE_MAPPING"};var Yb=new Float32Array(16),Zb=new Float32Array(9),Kb=new Float32Array(4);var Jb={[mr]:"Linear",[vo]:"Reinhard",[yo]:"Cineon",[Ii]:"ACESFilmic",[So]:"AgX",[_o]:"Neutral",[bo]:"Custom"};var Qb={[Ps]:"SHADOWMAP_TYPE_PCF",[vc]:"SHADOWMAP_TYPE_VSM"};var jb={[Ec]:"ENVMAP_MODE_REFRACTION"};var $b={[ks]:"ENVMAP_BLENDING_MULTIPLY",[Mc]:"ENVMAP_BLENDING_MIX",[wc]:"ENVMAP_BLENDING_ADD"};var tm=new re;tm.set(-1,0,0,0,1,0,0,0,1);var eS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var Et=Uint8Array,Ni=Uint16Array,nm=Int32Array,Bc=new Et([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),zc=new Et([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),im=new Et([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Hc=function(i,e){for(var t=new Ni(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new nm(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},Vc=Hc(Bc,2),Gc=Vc.b,rm=Vc.r;Gc[28]=258,rm[258]=28;var Wc=Hc(zc,0),sm=Wc.b,nS=Wc.r,zo=new Ni(32768);for(Me=0;Me<32768;++Me)cn=(Me&43690)>>1|(Me&21845)<<1,cn=(cn&52428)>>2|(cn&13107)<<2,cn=(cn&61680)>>4|(cn&3855)<<4,zo[Me]=((cn&65280)>>8|(cn&255)<<8)>>1;var cn,Me,xr=(function(i,e,t){for(var n=i.length,r=0,s=new Ni(e);r<n;++r)i[r]&&++s[i[r]-1];var a=new Ni(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new Ni(1<<e);var l=15-e;for(r=0;r<n;++r)if(i[r])for(var c=r<<4|i[r],h=e-i[r],u=a[i[r]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[zo[u]>>l]=c}else for(o=new Ni(n),r=0;r<n;++r)i[r]&&(o[r]=zo[a[i[r]-1]++]>>15-i[r]);return o}),vr=new Et(288);for(Me=0;Me<144;++Me)vr[Me]=8;var Me;for(Me=144;Me<256;++Me)vr[Me]=9;var Me;for(Me=256;Me<280;++Me)vr[Me]=7;var Me;for(Me=280;Me<288;++Me)vr[Me]=8;var Me,qc=new Et(32);for(Me=0;Me<32;++Me)qc[Me]=5;var Me;var am=xr(vr,9,1);var om=xr(qc,5,1),Oo=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Ft=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Bo=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},lm=function(i){return(i+7)/8|0},cm=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Et(i.subarray(e,t))};var hm=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],hn=function(i,e,t){var n=new Error(e||hm[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,hn),!t)throw n;return n},um=function(i,e,t,n){var r=i.length,s=n?n.length:0;if(!r||e.f&&!e.l)return t||new Et(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new Et(r*3));var c=function(we){var Ae=t.length;if(we>Ae){var qe=new Et(Math.max(Ae*2,we));qe.set(t),t=qe}},h=e.f||0,u=e.p||0,f=e.b||0,d=e.l,p=e.d,m=e.m,v=e.n,g=r*8;do{if(!d){h=Ft(i,u,1);var y=Ft(i,u+1,3);if(u+=3,y)if(y==1)d=am,p=om,m=9,v=5;else if(y==2){var T=Ft(i,u,31)+257,E=Ft(i,u+10,15)+4,w=T+Ft(i,u+5,31)+1;u+=14;for(var C=new Et(w),I=new Et(19),R=0;R<E;++R)I[im[R]]=Ft(i,u+R*3,7);u+=E*3;for(var D=Oo(I),P=(1<<D)-1,N=xr(I,D,1),R=0;R<w;){var _=N[Ft(i,u,P)];u+=_&15;var b=_>>4;if(b<16)C[R++]=b;else{var A=0,k=0;for(b==16?(k=3+Ft(i,u,3),u+=2,A=C[R-1]):b==17?(k=3+Ft(i,u,7),u+=3):b==18&&(k=11+Ft(i,u,127),u+=7);k--;)C[R++]=A}}var z=C.subarray(0,T),F=C.subarray(T);m=Oo(z),v=Oo(F),d=xr(z,m,1),p=xr(F,v,1)}else hn(1);else{var b=lm(u)+4,x=i[b-4]|i[b-3]<<8,S=b+x;if(S>r){l&&hn(0);break}o&&c(f+x),t.set(i.subarray(b,S),f),e.b=f+=x,e.p=u=S*8,e.f=h;continue}if(u>g){l&&hn(0);break}}o&&c(f+131072);for(var W=(1<<m)-1,$=(1<<v)-1,j=u;;j=u){var A=d[Bo(i,u)&W],le=A>>4;if(u+=A&15,u>g){l&&hn(0);break}if(A||hn(2),le<256)t[f++]=le;else if(le==256){j=u,d=null;break}else{var L=le-254;if(le>264){var R=le-257,q=Bc[R];L=Ft(i,u,(1<<q)-1)+Gc[R],u+=q}var B=p[Bo(i,u)&$],Y=B>>4;B||hn(3),u+=B&15;var F=sm[Y];if(Y>3){var q=zc[Y];F+=Bo(i,u)&(1<<q)-1,u+=q}if(u>g){l&&hn(0);break}o&&c(f+131072);var V=f+L;if(f<F){var K=s-F,ne=Math.min(F,V);for(K+f<0&&hn(3);f<ne;++f)t[f]=n[K+f]}for(;f<V;++f)t[f]=t[f-F]}}e.l=d,e.p=j,e.b=f,e.f=h,d&&(h=1,e.m=m,e.d=p,e.n=v)}while(!h);return f!=t.length&&a?cm(t,0,f):t.subarray(0,f)};var fm=new Et(0);function Bs(i,e){return um(i,{i:2},e&&e.out,e&&e.dictionary)}var dm=typeof TextDecoder<"u"&&new TextDecoder,pm=0;try{dm.decode(fm,{stream:!0}),pm=1}catch{}function Xc(){let t=new Uint8Array(1769472),n=o=>{let l=new Float32Array(o*o*o),c=1234+o;for(let h=0;h<l.length;h++)c=Math.imul(c,1664525)+1013904223>>>0,l[h]=c/4294967296;return l},r=[16,32,64].map(o=>{let l=n(o),c=new Int32Array(96),h=new Int32Array(96),u=new Float32Array(96);for(let f=0;f<96;f++){let d=f/96*o,p=Math.floor(d),m=d-p;c[f]=p%o,h[f]=(p+1)%o,u[f]=m*m*(3-2*m)}return(f,d,p)=>{let m=c[f],v=h[f],g=c[d]*o,y=h[d]*o,b=c[p]*o*o,x=h[p]*o*o,S=u[f],T=u[d],E=u[p],w=(C,I,R)=>C+(I-C)*R;return w(w(w(l[m+g+b],l[v+g+b],S),w(l[m+y+b],l[v+y+b],S),T),w(w(l[m+g+x],l[v+g+x],S),w(l[m+y+x],l[v+y+x],S),T),E)}}),s=0;for(let o=0;o<96;o++)for(let l=0;l<96;l++)for(let c=0;c<96;c++){let h=r[0](c,l,o);t[s++]=255*(h*.5+r[1](c,l,o)*.28+r[2](c,l,o)*.18+.02),t[s++]=255*h}let a=new $i(t,96,96,96);return a.format=Ao,a.wrapS=a.wrapT=a.wrapR=Ji,a.magFilter=Li,a.minFilter=Us,a.generateMipmaps=!0,a.unpackAlignment=1,a.needsUpdate=!0,a}var un=`
uniform sampler3D tN3;
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float fbm(vec3 p){return texture(tN3,p/16.).r;}
float vn(vec3 p){return texture(tN3,p/16.).g;}`;var Zc=1,mm=4095,gm=5e3,xm=4e3,vm=5e3;var Ho=i=>i>>>1^-(i&1);var ym=i=>{let{team:e,...t}=i;return JSON.stringify(t)};function zs(i,e,t,n){let{n:r,at:s}=i,a=(c,h,u=r)=>e[c+h]|e[c+u+h]<<8,o=(c,h,u,f,d)=>{let p=s[c+f],m=0;for(let v=0;v<r;v++)m=m+Ho(a(p,v))<<16>>16,h[v*u+f]=d(m)},l=n.get(i);if(!l){let c=new _e,h=(b,x,S,T=!1)=>c.setAttribute(b,new Ie(x,S,T)),u=new Float32Array(r*3),f=t?3:4,d=new Float32Array(r*f),p=new Uint8Array(r*4),m=new Uint8Array(r*4);for(let b=0;b<3;b++)o("p",u,3,b,x=>x*i.step);if(h("position",u,3),t){let b=new Float32Array(r*3);for(let x=0;x<3;x++)o("n",b,3,x,S=>S/vm);h("normal",b,3)}else{let b=new Int8Array(r*4);for(let x=0;x<3;x++)for(let S=0;S<r;S++)b[S*4+x]=e[s["n"+x]+S]<<24>>24;h("normal",b,4,!0)}for(let b=0;b<f;b++)o("e",d,f,b,x=>x/(t?xm:gm));h(t?"aF":"aS",d,f);for(let b=0;b<4;b++)for(let x=0;x<r;x++)p[x*4+b]=e[s["i"+b]+x],m[x*4+b]=e[s["w"+b]+x];h("skinIndex",p,4),h("skinWeight",m,4,!0);let v=new Uint16Array(i.i),g=0;for(let b=0;b<i.i;b++){let x=g-a(s.index,b,i.i)&65535;v[b]=x,x===g&&g++}c.setIndex(new Ie(v,1));let y=new Float32Array(r*3);{let b=new Int32Array(r);for(let x=0;x<3;x++){let S=0,T=s["c"+x];for(let E=0;E<r;E++){S=S+Ho(a(T,E))<<16>>16,b[E]+=S;let w=b[E]/mm;y[E*3+x]=w*w*i.gain}}}c.boundingSphere=new Nt(new M(i.ball[0],i.ball[1],i.ball[2]),i.ball[3]),n.set(i,l={g:c,col:y})}return l}var Yc=({g:i,col:e},t,n,r)=>{let s=new _e;for(let[o,l]of Object.entries(i.attributes))s.setAttribute(o,l);s.setIndex(i.index),s.boundingSphere=i.boundingSphere;let a=e;if(t.at.team!==void 0&&r){let o=new Z(r),l=[o.r,o.g,o.b],c=t.at.team;a=e.slice();for(let h=0;h<t.n;h++)if(n[c+h])for(let u=0;u<3;u++)a[h*3+u]=e[h*3+u]*l[u]}return s.setAttribute("color",new Ie(a,3)),s},ki=new Map;function bm(i,e,t){if(ki.has(i))return ki.get(i);let n=i.drop,r=i.at.drop,s=new Set;for(let m=0,v=0;m<n;m++)s.add(v=v+Ho(t[r+m]|t[r+n+m]<<8)&65535);let a=zs(e,t,!1,ki),o=zs(i,t,!1,new Map),l=(m,v)=>{let g=new m.constructor(m.length+v.length);return g.set(m),g.set(v,m.length),g},c=new _e;for(let[m,v]of Object.entries(a.g.attributes))c.setAttribute(m,new Ie(l(v.array,o.g.attributes[m].array),v.itemSize,v.normalized));let h=a.g.index.array,u=o.g.index.array,f=new Uint16Array(h.length-n*3+u.length),d=0;for(let m=0;m<h.length;m+=3)s.has(m/3)||(f[d++]=h[m],f[d++]=h[m+1],f[d++]=h[m+2]);for(let m of u)f[d++]=m+e.n;c.setIndex(new Ie(f,1)),c.boundingSphere=o.g.boundingSphere;let p={g:c,col:l(a.col,o.col)};return ki.set(i,p),p}function Kc(i,e,t){let n=i.dir[e]?.[ym(t)];if(!n)return null;let r=i.bytes,s=h=>new M(h[2],h[3],h[4]),a=n.like&&i.dir[e][n.like],o=n.fx??a?.fx,l=Yc(a?bm(n.body,a.body,r):zs(n.body,r,!1,ki),n.body,r,t.team),c=o?Yc(zs(o,r,!0,ki),o,r,t.team):null;return{g:l,fg:c,mat:n.mat,rest:n.rest,at:n.at,par:n.par,bones:n.bones.map(h=>({name:h[0],parent:h[1],at:s(h)})),inv:n.bones.map(h=>new ae().makeTranslation(-h[2],-h[3],-h[4])),tris:n.tris,fxTris:n.fxTris}}var In=Xc(),Vs=`
#define SEEN_AT(p) 1.
`,Gs={time:"night"},Jc=`#include <common>
varying vec3 vWP,vWN;`,Qc=i=>(i.onBeforeCompile=e=>{e.uniforms.tN3={value:In},e.vertexShader=e.vertexShader.replace("#include <common>",Jc),e.fragmentShader=e.fragmentShader.replace("#include <common>",Jc+un)},i),Ui={uMetal:Qc(new tt),horde:Qc(new Ut({vertexColors:!0}))},jc=!1;var $c="",eh="",yr={buildings:[],size:100,zones:[],GATES:[]},Hs=new Map;function th(i){if(Hs.has(i))return!0;let e=globalThis.LSMODEL?.[i];if(!e||e.v!==Zc)return!1;delete globalThis.LSMODEL[i];let t=atob(e.data),n=new Uint8Array(t.length);for(let a=0;a<n.length;a++)n[a]=t.charCodeAt(a);let r=Bs(n),s=new DataView(r.buffer,r.byteOffset).getUint32(0,!0);return Hs.set(i,{dir:{[i]:{"{}":JSON.parse(new TextDecoder().decode(r.subarray(4,4+s)))}},bytes:r.subarray(4+s)}),!0}function Qe(i,e={}){let{lite:t,...n}=e,r=Hs.has(i)&&Kc(Hs.get(i),i,n);if(!r)throw new Error("no model "+i);return r}var Sm={role:{name:"职责色（谁也不许挪用，见 ls-art-style）",of:{me:["#ff7a1a","自己"],mate:["#d8cfb8","同关口的队友：骨白（青色退役）"],meRing:["#ffa64a","自己每个士兵脚下的小圈：很淡的一层，比己方橙黄一点，压暗以后仍然是琥珀、不变红"],mateRing:["#beb7ab","队友脚下的小圈：骨白（和大圈、弹道线同一族，ART-024）"],other:["#d9dde0","其他队友"],acid:["#6cff10","喷吐者的光。全游戏只有它是绿的"],acidCore:["#78ff12","喷吐者囊体里面的光"],furnace:["#ff5a14","Boss 胸口的炉火"]}},light:{name:"灯和火",of:{headlight:["#ffe2b0","车灯、探照灯灯面"],lantern:["#ff9836","灯芯背上的提灯"],tailRed:["#c87418","尾灯：暗琥珀（人类的灯只有琥珀，发亮的红只给 LOGOS）"],warnAmber:["#ffa11f","警示灯"],searchlight:["#fff0d0","游隼机腹探照灯"],droneLamp:["#ffe9c8","小队无人机的照明灯"],navRed:["#ffa11f","左翼尖航灯：琥珀"],navWhite:["#eaf2ff","右翼尖航灯"],flood:["#ffc78a","路障泛光灯：暖的（冷白的光源只给LOGOS ，ART-112）"],relayLit:["#ff8f24","配电箱：亮着"],relayOut:["#6a3608","配电箱：断电。压得很暗的琥珀，一闪一闪；亮着的是 relayLit，亮得多，不闪"],markAmber:["#ffc070","重生点的光圈"],beacon:["#fff2d0","中枢塔灯室"],mastRed:["#ff9a30","高楼顶的航空障碍灯：琥珀"]}},vehicle:{name:"车体和装备",of:{hullOlive:["#4c5446","车体主色"],hullOliveDark:["#3c433a","车体暗一档的面、军服"],hullDeep:["#262b28","车体最暗处、裤子"],gunmetal:["#2b3033","枪炮、支架"],steel:["#596063","裸钢、履带"],pitch:["#0d0f10","孔洞、格栅底"],rubber:["#121314","轮胎、履带胶面"],canvas:["#5b5342","帆布、背包"],glassDark:["#0c1419","车窗"],humanSkin:["#a07a60","士兵的脸"],rotorBlur:["#5c6b78","旋翼虚影"],helmetPale:["#8a9180","步兵头盔：比军服亮，从上面先看到头"],gunPale:["#a8b0b2","步兵枪管：夜里也看得出一条线"],gunGrey:["#737b7e","步兵枪身"],brass:["#8a6a34","弹链、火箭弹头"],medicWhite:["#c3c8c0","医疗兵的白十字（不用红十字）"],liveryWhite:["#cfcabb","载具上的条和编号：哑光的暖白漆，不发亮（所有联邦一样）"],ammoBand:["#a5977a","弹药箱的漆带、炮弹的弹头：米色哑光漆，比载具的白漆暖一点、暗一点"],liveryWhiteDark:["#8f8c82","载具白漆的背光面"],liveryGrey:["#3a3e43","雪地白的车用的条和编号：深灰"],uniformOlive:["#52543b","士兵的军服·亚洲：军绿，偏黄的橄榄，和载具底色一家；袖和裤子"],uniformOliveDark:["#363829","士兵的军服暗一档·亚洲：胸挂、背包、腰带、发射筒筒身"],helmetOlive:["#7b7e60","士兵的头盔·亚洲：比军服亮一档的橄榄；也用在弹鼓盘面、操作员的横板"],uniformRu:["#5c5e63","士兵的军服·欧洲：蓝灰，和车同一个色相（livery.py 的 CLOTH，明度乘 0.88）"],uniformRuDark:["#434549","士兵的军服暗一档·欧洲：胸挂、背包、腰带、发射筒筒身"],helmetRu:["#5a5d62","士兵的头盔·欧洲：也用在弹鼓盘面"],uniformUs:["#5b5140","士兵的军服·美洲：沙黄，和车同一个色相（和 livery.py 的 CLOTH 同数）"],uniformUsDark:["#443c31","士兵的军服暗一档·美洲：胸挂、背包、腰带、发射筒筒身"],helmetUs:["#554b3a","士兵的头盔·美洲：也用在弹鼓盘面"]}},foe:{name:"敌人",of:{bruteSkin:["#a19e93","巨汉：皮肤"],bruteCloth:["#2c3038","巨汉：破裤子"],bruteFist:["#6f5a54","巨汉：拳头"],bruteBack:["#6f6964","巨汉：背脊"],bruteTooth:["#b5a88c","巨汉：獠牙"],maw:["#140b0c","嘴里"],spitSkin:["#6e5f62","喷吐者：皮肤"],spitSac:["#2f3018","喷吐者：囊壁"],spitClaw:["#3a3032","喷吐者：爪和脚"],bossHide:["#18171a","Boss：皮"],bossHideTop:["#232225","Boss：朝上的皮，亮一档"],bossRib:["#17100f","Boss：胸口的肋条"],bossTooth:["#6d6152","Boss：牙"],bossPole:["#5a6267","Boss：背上的灯杆"],bossPoleRust:["#6a5040","Boss：锈了的灯杆"],bossLampHead:["#4b5358","Boss：灭了的灯头"],bossCable:["#101214","Boss：断电线"],bossSlab:["#34353a","Boss：长进背里的路面"],bossSlabPale:["#4b4a48","Boss：长进背里的路缘石"],bossLane:["#8f8c80","Boss：路面碎块上残留的车道线"],beastSkin:["#2b1817","变异兽：毛脱落后露出的深色病皮"],beastEye:["#ff1408","变异兽、巨汉、喷吐者：眼"],beastRaw:["#4c0d0a","变异兽：LOGOS 切开的断面，露着的红肉。整只最大的一块饱和红"],slabBlack:["#07090c","LOGOS 的黑板：无光，侧面"],slabTop:["#11151b","LOGOS 的黑板：朝上的面，亮一档"],logosRed:["#e54030","LOGOS 的一道竖直红光（方碑、巨兽、战争机器、兽背板）。全游戏发亮的红只有它和界面警报"],logosRedDim:["#aa0f19","LOGOS 的红光：远处、两端淡下去的一档"],beastCoal:["#272123","兽身：炭褐。和尸潮的三档近黑同一族、亮一档（尸潮只还回七成半的灯光，兽全还）；灯下看是 #3a3033 到 #453a3c，比路面暗（ART-243）"],beastCoalTop:["#322b2d","兽身：朝上的面"],beastCoalDeep:["#1d181a","兽身：耳、口鼻、腹、病皮，最暗的一档"],beastCut:["#3a1a1e","兽：切口的肉。压暗、不发光，身上发亮的红只留板上那一道"],eyeDead:["#16110f","兽、犬、巨汉、喷吐者的眼：不发光，一点湿的黑"],bruteDead:["#4b4745","巨汉：死肉灰。游戏的光下受光面看是 #7d7673 上下（ART-246）；皮肉的着色会把它提亮近三倍，所以底色写得暗"],bruteDeadBack:["#343032","巨汉：背脊，死肉灰的暗处"],bruteDeadFist:["#2a1a1d","巨汉：手和前臂下段，压暗的肉色"],beastHoof:["#120d0d","变异兽：蹄、爪垫、小腿"],buffaloFur:["#1e1616","水牛：皮"],buffaloTop:["#2e2120","水牛：朝上的皮"],buffaloHorn:["#ab9a82","水牛：角"],boarFur:["#241917","野猪：毛"],boarTop:["#3a2822","野猪：朝上的毛"],boarMane:["#1a0e0c","野猪：背上的鬃"],elephantHide:["#2c2423","象：皮"],elephantTop:["#463836","象：朝上的皮"],elephantEar:["#33211f","象：耳朵"],elephantTusk:["#bdb096","象：牙"],bearFur:["#1f1513","棕熊：毛"],bearTop:["#33211b","棕熊：朝上的毛"],bearMuzzle:["#2a1c18","棕熊：口鼻"],dogTan:["#482b26","犬群·上海野狗：毛"],dogBelly:["#231615","犬群：肚子和腿内侧"],tanukiFur:["#372624","犬群·貉：毛"],tanukiMask:["#160f0f","犬群·貉：脸和四肢"],shibaFur:["#4c2d26","犬群·东京野犬：毛"],shibaPale:["#332824","犬群·东京野犬：腹面和尾巴内侧"],foxFur:["#4c251f","犬群·狐：毛"],foxTip:["#3e302b","犬群·狐：尾尖和胸口"],foxSock:["#150e0e","犬群·狐：四肢和耳背"]}},prop:{name:"路障、配电箱、街上物件",of:{sandA:["#6a5f49","沙袋一"],sandB:["#5b5140","沙袋二"],sandC:["#72664e","沙袋三"],jersey:["#c9c1b2","水泥隔离墩：米白，和 armorPale 同色（三张图共用）"],hazard:["#f06808","隔离墩、工事的斜条：工业橙"],shStripe:["#7a3540","上海工事的斜条：暗红哑光漆，单道宽条（ART.md 第 5 节的范围）"],hazardPale:["#c9c1b2","隔离墩斜条之间的底：和墩身同一个米白"],armorPale:["#c9c1b2","装甲墙、闸墩、军事建筑的米白（不分昼夜的模型用）。民居不许用"],armorPaleN:["#a9a294","装甲墙、闸墩的米白（夜）"],armorPaleD:["#d6cebf","装甲墙、闸墩的米白（昼）"],wreckDark:["#30353a","废车下半"],wreck:["#4d5a62","废车车身"],wreckRust:["#5a3322","废车引擎盖锈"],wreckTail:["#4a1410","废车灭了的尾灯"],crossRust:["#54483f","钢架拒马"],wire:["#8b9498","铁丝网"],drumRust:["#5a3a2a","油桶"],drumRustLight:["#6b4530","油桶亮一档"],drumLid:["#2a2422","油桶盖"],mastFoot:["#5c5b57","灯架底座"],debrisA:["#5f5e5a","碎块一"],debrisB:["#4a4844","碎块二"],debrisC:["#3a3431","碎块三"],boxGrey:["#5d6260","配电箱箱体"],boxGreyDark:["#4a4f4e","配电箱暗面"],boxPlinth:["#66645f","配电箱底座"],boxDoor:["#6b706d","配电箱门"],boxSign:["#a5742a","配电箱警示牌"],crateRed:["#7a3326","集装箱红"],crateTeal:["#2f5a66","集装箱青"],crateOchre:["#8a6a2c","集装箱黄"],crateGrey:["#54585a","集装箱灰"],fenceA:["#5a6468","铁皮围栏一"],fenceB:["#4b5357","铁皮围栏二"],fenceC:["#6a5a48","铁皮围栏三"],fenceD:["#54606a","铁皮围栏四"],carGlass:["#10161c","停着的车：车窗"],carUnder:["#1d1f21","停着的车：底盘"],carTyre:["#141416","停着的车：轮胎"],carLamp:["#b8b2a6","停着的车：灭了的前灯"],carTail:["#7a1510","停着的车：尾灯"],white:["#ffffff","留给实例颜色的白"]}},landmark:{name:"地标",of:{towerRed:["#a34632","中枢塔红条、塔顶"],towerPale:["#b9b2a2","中枢塔白条"],towerHouse:["#8a8170","中枢塔下的石屋"],hospitalNight:["#9a978c","医院外墙（夜）"],hospitalDay:["#d9d0bc","医院外墙（昼）"]}},roof:{name:"街区外的屋顶（夜）",of:{roofFarA:["#1c2024",""],roofFarB:["#23262a",""],roofFarC:["#171b1f",""],roofFarD:["#282725",""]}},ui:{name:"对局界面（docs/play/index.html 的 CSS 变量；C-087 起和门户同一套：墨底、骨白）",of:{uiAmber:["#ffb25a","--amber：我们的、能按的、进度"],uiCyan:["#d8cfb8","--cyan：同关口的队友。骨白，名字沿用旧的"],uiMe:["#ff8a2e","--me：自己"],uiRed:["#ff4a26","--red：警报、失守、打光（和门户的 alarm 同色）"],uiInk:["#e9e2d0","--ink：正文和数字，骨白（和门户的 bone 同色）"],uiDim:["#a9a69b","--dim：次要文字；白昼时 #b9b6ab"],uiGround:["#040608","--bg：底板的墨色，夜 80%、昼 86% 不透明"],uiLampDot:["#ffe2b0","小地图上街坊的那盏灯"],uiLostEdge:["#8a2a18","小地图上失守街坊的边"],killSeal:["#c2412f","击杀跳字大数目上盖的方印（和结算页「陷」印同色）"],callSmoke:["#ec8a30","我们自己信号弹的烟：工业橙，淡一档，压亮以后不变红"],callTape:["#f46d0c","小地图上我们自己落弹范围的边：工业橙"]}},portal:{name:"门户页（写进 portal.css 的变量，见 EXPANSION.md §10）",of:{ink:["#040608","底"],panel:["#0a0e12","面板"],line:["#2b323a","细线"],bone:["#e9e2d0","正文和大数字"],dim:["#8b9198","次要文字"],lamp:["#ffb25a","我们的：亮着的城、补给线、可以点的东西"],alarm:["#ff4a26","攻势、告急"],fallen:["#7c1d14","沦陷"],cold:["#cfe6ff","LOGOS：方碑和它的网。全页只有它是冷色"]}},style:{name:"共用风格套件（STYLE.md：骨白大字、电缆、灯龛；三座城都用）",of:{bone:["#e9e2d0","骨白：路面、屋顶、墙上的大字和线（和门户的骨白相同）"],boneDim:["#b7b09f","旧漆：很旧的车道线"],shrineAmber:["#ffb25a","电缆上的小灯、屋顶角灯（我们的琥珀）"],cable:["#14161a","电缆"],cableLive:["#6a4418","通电的电缆在夜里的一点微光"],hoodDark:["#232527","灯罩、杆塔的横担"],steleBlack:["#020304","远处的方碑剪影"],steleCold:["#cfe6ff","旧值，停用：LOGOS 的光一律改用 logosRed"]}},block8:{name:"第八街区（新兵训练区；C-160 起楼是工业灰、屋面比路面暗，米白只给工事和中枢。名字带 N 的是夜、带 D 的是昼）",of:{b8WallAN:["#6b6e73","楼墙：工业灰（夜）"],b8WallAD:["#74777c","楼墙：工业灰（昼）"],b8WallBN:["#5e6166","楼墙：工业灰暗一档（夜）"],b8WallBD:["#6a6d72","楼墙：工业灰暗一档（昼）"],b8WallCN:["#72757a","楼墙：工业灰亮一档，用得最多（夜）"],b8WallCD:["#7d8085","楼墙：工业灰亮一档，用得最多（昼）"],b8WallDN:["#676a6e","楼墙：工业灰，矮楼（夜）"],b8WallDD:["#72757a","楼墙：工业灰，矮楼（昼）"],b8WallEN:["#5a5d62","楼墙：深灰，高楼（夜）"],b8WallED:["#63676d","楼墙：深灰，高楼（昼）"],b8BrickN:["#64564f","旧砖修补：压成灰，只剩一点暖。红比绿不能再低，墙的着色器靠它认砖（夜）"],b8BrickD:["#7d6b62","旧砖修补：压成灰，只剩一点暖。红比绿不能再低，墙的着色器靠它认砖（昼）"],b8HospitalN:["#7a7d82","医院的墙：比民居亮一档的灰（夜）"],b8HospitalD:["#888b8f","医院的墙：比民居亮一档的灰（昼）"],b8PlinthTopN:["#5c5f64","底座的台面（夜）"],b8PlinthTopD:["#7a7d82","底座的台面（昼）"],b8RibN:["#74777c","扶壁竖肋、角墩（夜）"],b8RibD:["#85888d","扶壁竖肋、角墩（昼）"],b8BandN:["#65686d","女儿墙的外带（夜）"],b8BandD:["#777a7f","女儿墙的外带（昼）"],b8CapN:["#45484c","女儿墙压顶（夜）"],b8CapD:["#808388","女儿墙压顶：只比墙亮一线（昼）"],b8CapInN:["#232528","女儿墙内侧（夜）"],b8CapInD:["#4c4f54","女儿墙内侧（昼）"],b8DeckN:["#2b2e32","屋面：比路面暗一档（夜）"],b8DeckD:["#36393e","屋面：比路面暗一档（昼）"],b8PieceN:["#4a4d51","屋顶上的水箱、风机房（夜）"],b8PieceD:["#74777c","屋顶上的水箱、风机房（昼）"],b8TowerN:["#a9a294","训练中枢：塔身和扶壁，米白（夜）"],b8TowerD:["#d6cebf","训练中枢：塔身和扶壁，米白（昼）"],b8TowerDarkN:["#3a3d42","训练中枢：台基、平台，深灰（夜）"],b8TowerDarkD:["#50535a","训练中枢：台基、平台，深灰（昼）"],b8TowerSteelN:["#26292d","训练中枢：百叶、灯罩，灰黑（夜）"],b8TowerSteelD:["#33363c","训练中枢：百叶、灯罩，灰黑（昼）"],b8PostN:["#4b4f50","灯柱、杆塔（夜）"],b8PostD:["#3d4346","灯柱、杆塔（昼）"],b8LeafN:["#2b3626","树（夜）"],b8LeafD:["#4a5540","树（昼）"],b8Leaf2N:["#33402b","树亮一档（夜）"],b8Leaf2D:["#566249","树亮一档（昼）"],b8FarN:["#15181b","街区外的楼（夜）"],b8FarD:["#4b494c","街区外的楼（昼）"],b8Trunk:["#6b6259","枯树、树桩（不分昼夜；props.js 靠这个颜色认树）"],b8CarAN:["#4a4d4c","停着的车：灰（夜）"],b8CarAD:["#8f8f88","停着的车：灰（昼）"],b8CarBN:["#5b5a52","停着的车：土灰（夜）"],b8CarBD:["#a5a6a2","停着的车：浅灰（昼）"],b8CarCN:["#3a3f44","停着的车：蓝灰（夜）"],b8CarCD:["#70767a","停着的车：蓝灰（昼）"],b8CrateN:["#4f5350","封路的集装箱（夜）"],b8CrateD:["#7d8489","封路的集装箱（昼）"],b8Crate2N:["#5c5a50","封路的集装箱二（夜）"],b8Crate2D:["#93938d","封路的集装箱二（昼）"],b8DeckK:["#606268","屋面：比路面暗一档，不许成黑洞（黄昏）"],b8CapK:["#8a8d93","女儿墙压顶：比屋面亮 15 到 25（黄昏）"],b8CapInK:["#5c5f66","女儿墙内侧（黄昏）"],b8PieceK:["#6c6f76","屋顶上的水箱、风机房（黄昏）"],b8FarK:["#15181b","墙外的楼：青黑（黄昏）"],b8CarAK:["#4a4d4c","停着的车一（黄昏）"],b8CarBK:["#5b5a52","停着的车二（黄昏）"],b8CarCK:["#3a3f44","停着的车三（黄昏）"],b8CrateK:["#4f5350","封路的集装箱一（黄昏）"],b8Crate2K:["#5c5a50","封路的集装箱二（黄昏）"],b8RoadK:["#717277","路面（黄昏）"],b8WalkK:["#928b88","人行道、街坊地面（黄昏）"],b8PlazaK:["#8c8683","中枢广场的地面（黄昏）"],b8CurbK:["#77787f","路缘石（黄昏）"],b8ArmorK:["#d6cebf","装甲墙、闸墩：米白，暖色交给光（黄昏）"],b8ArmorSeamK:["#807c73","装甲板的拼缝：板面的六成，不是黑线（黄昏）"],b8ArmorTopK:["#c4bdaf","墙顶走道、墩顶（黄昏）"],b8PierInkK:["#2d323d","闸墩上的编号：深灰（黄昏）"],b8TowerK:["#d6cebf","训练中枢：塔身、扶壁、斜收的底座，米白，和装甲墙同色（黄昏）"],b8TowerDarkK:["#50535a","训练中枢：台基、平台，深灰（黄昏）"],b8TowerSteelK:["#33363c","训练中枢：百叶、灯罩，灰黑（黄昏）"]}},tokyo:{name:"东京 · 高架下（夜：台风雨夜，霓虹最密；昼：雨后的白亮天。名字带 N 的是夜、带 D 的是昼；见 CITIES.md §3）",of:{tkWall1N:["#7d6a5e","铅笔楼外墙：褐灰面砖（夜）"],tkWall1D:["#b9a696","铅笔楼外墙：褐灰面砖（昼）"],tkWall2N:["#8a6252","铅笔楼外墙：砖红面砖（夜）"],tkWall2D:["#b88672","铅笔楼外墙：砖红面砖（昼）"],tkWall3N:["#5a5856","铅笔楼外墙：煤灰（夜）"],tkWall3D:["#8e8b88","铅笔楼外墙：煤灰（昼）"],tkWall4N:["#6e4a3c","铅笔楼外墙：深砖褐（夜）"],tkWall4D:["#9c6a56","铅笔楼外墙：深砖褐（昼）"],tkWall5N:["#857d72","铅笔楼外墙：旧水泥（夜）"],tkWall5D:["#c9c1b4","铅笔楼外墙：旧水泥（昼）"],tkWall6N:["#484544","铅笔楼外墙：炭黑（夜）"],tkWall6D:["#757170","铅笔楼外墙：炭黑（昼）"],tkWall7N:["#7a6f66","铅笔楼外墙：灰褐（夜）"],tkWall7D:["#b3a79b","铅笔楼外墙：灰褐（昼）"],tkRoofN:["#3f4144","平屋面（夜）"],tkRoofD:["#55585b","平屋面（昼）"],tkTrimN:["#5e5a54","女儿墙、压顶（夜）"],tkTrimD:["#8e8a82","女儿墙、压顶（昼）"],tkTileN:["#4a5058","瓦顶（夜）"],tkTileD:["#414750","瓦顶（昼）"],tkTile2N:["#3b4149","瓦顶暗一档、屋脊（夜）"],tkTile2D:["#353b44","瓦顶暗一档、屋脊（昼）"],tkWoodN:["#4a382c","町屋木板墙（夜）"],tkWoodD:["#6b4f3a","町屋木板墙（昼）"],tkPlasterN:["#a8a294","町屋白灰墙（夜）"],tkPlasterD:["#ece6d6","町屋白灰墙（昼）"],tkBrickN:["#7a4032","高架红砖（夜）"],tkBrickD:["#a8563f","高架红砖（昼）"],tkBrick2N:["#653428","高架红砖暗一档、拱洞里面（夜）"],tkBrick2D:["#93483a","高架红砖暗一档、拱洞里面（昼）"],tkStoneN:["#77756f","石压顶、桥台、石板路（夜）"],tkStoneD:["#bdb8ab","石压顶、桥台、石板路（昼）"],tkSteelN:["#4d5a52","钢板梁（灰绿漆）（夜）"],tkSteelD:["#6f8478","钢板梁（灰绿漆）（昼）"],tkBallastN:["#3a3531","道砟（夜）"],tkBallastD:["#6d6258","道砟（昼）"],tkRailN:["#8a8d8e","钢轨、架线（夜）"],tkRailD:["#b9bcbd","钢轨、架线（昼）"],tkTrainN:["#9aa1a6","电车车身（银）（夜）"],tkTrainD:["#d5dade","电车车身（银）（昼）"],tkTrainTopN:["#5d6266","电车车顶（夜）"],tkTrainTopD:["#9aa0a4","电车车顶（昼）"],tkCopperN:["#3b6258","神社、车站的铜绿屋顶（夜）"],tkCopperD:["#4d8274","神社、车站的铜绿屋顶（昼）"],tkGravelN:["#7b776c","神社的碎石地（夜）"],tkGravelD:["#cfc9b8","神社的碎石地（昼）"],tkLantStoneN:["#6d6e6a","石灯笼（夜）"],tkLantStoneD:["#a9aaa4","石灯笼（昼）"],tkLeafN:["#2c3f2a","樟树（夜）"],tkLeafD:["#35542c","樟树（昼）"],tkLeaf2N:["#35492d","樟树亮一档（夜）"],tkLeaf2D:["#40622f","樟树亮一档（昼）"],tkPoleN:["#77756f","水泥电线杆（夜）"],tkPoleD:["#b3b0a6","水泥电线杆（昼）"],tkXfmrN:["#70777a","变压器（夜）"],tkXfmrD:["#a5adb0","变压器（昼）"],tkAsphaltN:["#1b1d1f","路面（夜）"],tkAsphaltD:["#474e58","路面（昼）"],tkLaneN:["#b9b4a4","斑马线、路侧白线（夜）"],tkLaneD:["#f1efe6","斑马线、路侧白线（昼）"],tkSideN:["#33373a","街坊地面（夜）"],tkSideD:["#b6babc","街坊地面（昼）"],tkCurbN:["#77756f","路缘（夜）"],tkCurbD:["#d2d5d6","路缘（昼）"],tkCapsuleN:["#b9b4a8","楼顶胶囊住宅：白（夜）"],tkCapsuleD:["#ecebe4","楼顶胶囊住宅：白（昼）"],tkCapsule2N:["#a8603c","楼顶胶囊住宅：橙（夜）"],tkCapsule2D:["#e07a45","楼顶胶囊住宅：橙（昼）"],tkACN:["#8f8d85","空调外机（夜）"],tkACD:["#c9c6bb","空调外机（昼）"],tkTankN:["#6f8288","屋顶水箱：淡蓝（夜）"],tkTankD:["#b9cdd2","屋顶水箱：淡蓝（昼）"],tkTank2N:["#9a9484","屋顶水箱：米色（夜）"],tkTank2D:["#e3dcc6","屋顶水箱：米色（昼）"],tkStairN:["#7a3b2e","外挂楼梯（防锈红）（夜）"],tkStairD:["#9a4a38","外挂楼梯（防锈红）（昼）"],tkToriiN:["#c23a22","鸟居朱红（夜）"],tkToriiD:["#d9442a","鸟居朱红（昼）"],tkFarN:["#26302a","街上的方块广告牌（夜）：深灰绿，不用黑（哑光的黑方块只给LOGOS ，ART-112）"],tkFarD:["#48544b","街上的方块广告牌（昼）：深灰绿"],tkFarRimN:["#5e665a","方块广告牌的边框和支架（夜）"],tkFarRimD:["#8b9285","方块广告牌的边框和支架（昼）"],tkShopN:["#a9a59a","便利店外墙（夜）"],tkShopD:["#e9e6dc","便利店外墙（昼）"],tkCanopyN:["#8d9294","雨棚、站台顶（夜）"],tkCanopyD:["#c9ced0","雨棚、站台顶（昼）"],tkDarkN:["#1d1f21","暗色金属、招牌架（夜）"],tkDarkD:["#3a3c3e","暗色金属、招牌架（昼）"],tkGlassN:["#10161c","车窗、灭了的玻璃（夜）"],tkGlassD:["#2c3a44","车窗、灭了的玻璃（昼）"],tkTrainBand:["#4b3f9e","电车色带（暮蓝，自拟线路色）"],tkTrainLine:["#e8dfc8","电车色带上的细线"],tkTowerRed:["#c8452c","中枢塔红段"],tkTowerWhite:["#b5ab95","中枢塔白段（夜）：和塔顶的球同一个骨白，压暗一档。再亮，被塔脚的灯一照就泛成一团白光（ART-112、ART-171）"],tkTowerWhiteD:["#e8e2c9","中枢塔白段（昼）：照出来和塔顶的球同色（ART-171）"],tkToriiTop:["#1d1b1b","鸟居顶上的黑笠木"],tkTrunk:["#3d3026","树干"],tkWire:["#15171a","电线"],tkRope:["#d8ceb0","注连绳"],tkNeonMint:["#3fa890","霓虹：薄荷绿（偏蓝，和喷吐者的酸绿分开）"],tkNeonYellow:["#d6a23f","霓虹：黄"],tkNeonRed:["#ff5b2e","霓虹：朱红"],tkWarm:["#ffd9a0","店面、售货机的暖白（不用冷白）"],tkLantern:["#ff4a26","红灯笼"],tkLanternPale:["#ffe2b8","白灯笼"],tkVendGreen:["#4fbf95","售货机：绿灯"],tkVendRed:["#a8322a","售货机机身：红"],tkVendBlue:["#2d4f8a","售货机机身：蓝"],tkVendPale:["#cfcabd","售货机机身：白"],tkBrandA:["#6a3fb0","便利店「ひるよる」：紫"],tkBrandA2:["#ffb84a","便利店「ひるよる」：圆点"],tkBrandB:["#2b3440","便利店「ともしび」：陶红"],tkBrandB2:["#d8d0bc","便利店「ともしび」：米白"],tkBrandC:["#e0b62e","便利店「よあけマート」：芥黄"],tkBrandC2:["#1b1b1b","便利店「よあけマート」：墨"],tkBoard:["#0f1012","霓虹招牌的黑底板"],tkNoren:["#2a3a6a","暖帘：靛蓝"],tkNorenRed:["#8a2a22","暖帘：小豆红"],tkHoloA:["#4fc0a8","全息招牌：粉"],tkHoloB:["#e0a84a","全息招牌：蓝"],tkBeacon:["#fff2d0","中枢塔顶的探照灯"],tkStreetLamp:["#ffb060","电线杆上的路灯（我们的琥珀）"],tkArch:["#2f6a66","商店街拱门的漆"],tkPlatform:["#8a8982","站台面"],tkBaseN:["#4a3c36","封死的底层（夜）"],tkBaseD:["#6e5c54","封死的底层（昼）"],tkShutterN:["#5a5e60","装甲卷帘（夜）"],tkShutterD:["#8a9092","装甲卷帘（昼）"],tkBone:["#d8d0bc","招牌的骨白底"],tkRoof2N:["#35383b","平屋面：暗一档（夜）"],tkRoof2D:["#5f574d","平屋面：褐灰（昼）"],tkLotN:["#181b1d","街坊里的地面（夜）"],tkLotD:["#9aa1a6","街坊里的地面（昼）"],tkTowerDeck:["#6e2f22","中枢塔平台：铁锈红"],tkTowerSteel:["#59606a","中枢塔百叶和横担：钢灰"],tkConcN:["#4b4a47","装甲楼的面板：白灰（夜里是青灰）"],tkConcD:["#d4d7d8","装甲楼的面板：白灰（昼）"],tkConc2N:["#41403d","围墙、封板：暗一档（夜）"],tkConc2D:["#bcc2c6","围墙、封板：暗一档（昼）"],tkConc3N:["#575652","护栏、柱顶、中塔：亮一档（夜）"],tkConc3D:["#e8eae8","护栏、柱顶、中塔：亮一档（昼）"],tkArmorN:["#2b2a28","装甲裙、门墩、炮车：蓝灰钢（夜）"],tkArmorD:["#6f7b88","装甲裙、门墩、炮车：蓝灰钢（昼）"],tkGirderN:["#494845","高速的梁和桥墩（夜）"],tkGirderD:["#cdd2d5","高速的梁和桥墩（昼）"],tkDeckN:["#1e1d1c","高速路面、墙顶走道（夜）"],tkDeckD:["#3b414a","高速路面、墙顶走道（昼）"],tkSeamN:["#232627","面板的分缝线（夜）"],tkSeamD:["#8a939c","面板的分缝线（昼）"],tkPitN:["#15181a","下沉坑的坑底（夜）"],tkPitD:["#4c545e","下沉坑的坑底（昼）"],tkLostN:["#15171b","墙外失守区：炭灰（夜；STYLE 0.5 起从偏红紫改成炭灰和焦黑）"],tkLostD:["#34363b","墙外失守区：炭灰（昼）"],tkPatch:["#7d5646","钢板补丁（只在裙座上零星几块）"],tkSignGreen:["#2c6a55","高速路牌的绿底（改成编号牌）"],tkSearch:["#e6c79a","炮位探照灯：很淡的暖色（冷白只属于LOGOS ，所以不用冷色）"],tkRoofFN:["#3d3c39","堡垒楼的屋面板（夜）：比墙的暗面亮一档，俯视时分得清楼顶"],tkRoofFD:["#a3abb2","堡垒楼的屋面板（昼）：浅灰，比街面亮"],tkCaution:["#d6a419","警示黄：检修口盖板、闸口黑黄条的黄"]}},arsenal:{name:"军械体系（STYLE.md §7）：三个体系的底色和色带、联邦军改装套件。车辆、直升机、步兵共用，只加不改",of:{arsCn:["#465047","中系底色：深灰绿"],arsCnDark:["#363e39","中系暗一档的面"],arsUs:["#756f5f","美系底色：灰沙"],arsUsDark:["#5a564b","美系暗一档的面"],arsRu:["#2f372f","俄系底色：墨绿近黑"],arsRuDark:["#222823","俄系暗一档的面"],arsBone:["#d3ccb8","骨白：大字机号、车号；中系色带"],arsGold:["#a8873a","旧金：美系色带"],arsRed:["#8e3423","铁红：俄系色带"],arsLamp:["#ffa53e","改装套件的琥珀灯（带罩）"],arsHood:["#141617","灯罩、线盘的暗铁"],arsReel:["#6b6457","电话线盘上缠的线"],arsCnCloth:["#4d574c","中系步兵雨披"],arsUsCloth:["#7a7362","美系步兵外套"],arsRuCloth:["#3b4439","俄系步兵长大衣"],arsCnHelm:["#8d9482","中系头盔"],arsUsHelm:["#a59d88","美系头盔"],arsRuHelm:["#566150","俄系头盔：暗，坐在亮的翻领里"],arsRuCollar:["#8f8876","俄系大衣的翻领（灰呢，俯视时是头盔外的一圈亮边）"],arsCnDeep:["#272d29","中系车辆最暗处"],arsUsDeep:["#3b382f","美系车辆最暗处"],arsRuDeep:["#151916","俄系车辆最暗处"],arsEra:["#3d473c","俄系贴的方砖（反应装甲块），比底色亮一档"],arsLog:["#4d3c2b","俄系挂的原木"],arsRebar:["#5c4739","俄系焊的钢筋（锈）"],arsStow:["#8b836f","美系的储物箱、油桶，比底色亮一档"],arsIdCn:["#a62813","停用：亚洲联邦的旧识别色。载具的条和编号改用 liveryWhite"],arsIdCnDark:["#741c17","停用：亚洲联邦旧识别色的背光面，改用 liveryWhiteDark"],arsIdUs:["#1d48a4","停用：美洲联邦的旧识别色，改用 liveryWhite"],arsIdUsDark:["#16316c","停用：美洲联邦旧识别色的背光面，改用 liveryWhiteDark"],arsIdRu:["#c39f10","停用：欧洲联邦的旧识别色，改用 liveryWhite"],arsIdRuDark:["#7d6715","停用：欧洲联邦旧识别色的背光面，改用 liveryWhiteDark"],arsStrip:["#2a2e31","车辆示廓条：深灰，不发光"],vehCn:["#3b4642","车辆第二版·中系：炮塔、厚板的朝上面"],vehCnDark:["#222b30","车辆第二版·中系：车体甲板、侧面"],vehCnEdge:["#57625e","车辆第二版·中系：磨亮的棱边"],vehUs:["#51504a","车辆第二版·美系：炮塔、厚板的朝上面"],vehUsDark:["#2e3135","车辆第二版·美系：车体甲板、侧面"],vehUsEdge:["#6f6d65","车辆第二版·美系：磨亮的棱边"],vehRu:["#2f3629","车辆第二版·俄系：炮塔、厚板的朝上面"],vehRuDark:["#1b2325","车辆第二版·俄系：车体甲板、侧面"],vehRuEdge:["#49513e","车辆第二版·俄系：磨亮的棱边"],vehGun:["#38424a","车辆第二版：炮管的裸钢"],vehAsh:["#1f2021","车辆第二版：车体下三分之一的烟灰（从下往上淡掉的一道渐变，STYLE.md 0.5）"],vehWeld:["#454c50","车辆第二版·俄系：焊的钢梁、顶笼（旧铁，不是木头色）"],vehLog:["#463d32","车辆第二版·俄系：车尾的原木"],vehMark:["#bdb8a8","车辆第二版：模板喷的三位数车号（骨白、旧）"],vehGold:["#94793c","车辆第二版：美系细色带（旧金）"],vehRed:["#7f3426","车辆第二版：俄系细色带（铁红）"],vehWarn:["#9a7d18","车辆第二版：黑黄警示条纹的黄（旧漆，比队伍的橙暗两档）"],airCn:["#3b4743","直升机·中系：装甲面"],airCnDark:["#242e2d","直升机·中系：侧面、短翼"],airCnEdge:["#6e7c77","直升机·中系：磨亮的棱边"],airUs:["#615f59","直升机·美系：装甲面"],airUsDark:["#35393d","直升机·美系：侧面、短翼"],airUsEdge:["#89877d","直升机·美系：磨亮的棱边"],airRu:["#323c2e","直升机·俄系：装甲面"],airRuDark:["#1a2220","直升机·俄系：侧面、短翼"],airRuEdge:["#636e5a","直升机·俄系：磨亮的棱边"],airCnDeck:["#151b1e","直升机·中系：背甲（黑底大字的底）"],airUsDeck:["#1d2126","直升机·美系：背甲"],airRuDeck:["#101517","直升机·俄系：背甲"],airWarn:["#9a7d18","直升机：尾桨、桅杆的警示条（旧黄，和近黑相间）"],airStrip:["#1f2427","直升机、步兵仪表条：深灰，不发光"],airBlade:["#1d2123","直升机：桨叶"],airMark:["#c6c0ae","直升机：喷在机背的三位数机号（骨白、旧）"],rigWhite:["#a7a294","载具上的斜条和编号：liveryWhite 压暗两档。车身比路面多吃一点光，直接用 liveryWhite 夜里会比旁边的路面白线还亮"],rigCn:["#5c5e42","载具底色·亚洲：军绿（偏黄的橄榄），朝上的面"],rigCnDark:["#45472f","载具底色·亚洲：甲板、侧面"],rigCnEdge:["#74775a","载具底色·亚洲：棱边"],rigCnDeep:["#2b2d1f","载具底色·亚洲：板缝、车底"],rigUs:["#554b3a","载具底色·美洲：沙黄，朝上的面（src/portal/make/livery.py 的 LIVERY，明度乘 0.68、饱和度乘 1.2：游戏里的灯和日光会把它抬亮、照淡，这样画面上才和展示页一样；下面七个美洲色都是这样，要改先改那边）"],rigUsDark:["#40372b","载具底色·美洲：沙黄，甲板、侧面"],rigUsEdge:["#6a5e4a","载具底色·美洲：沙黄，棱边"],rigUsDeep:["#1f1b16","载具底色·美洲：沙黄，板缝、车底"],rigRu:["#5a5d62","载具底色·欧洲：蓝灰，朝上的面（src/portal/make/livery.py 的 LIVERY，明度乘 0.88、饱和度降到 8%（用户 12-30：「游戏内的饱和度还是太高了 按照展示页的颜色做」；画面上量出来和展示页一样是中性冷灰）：游戏里的月光和日光会把它抬亮、照蓝；下面七个欧洲色都是这样，要改先改那边）"],rigRuDark:["#414347","载具底色·欧洲：蓝灰，甲板、侧面"],rigRuEdge:["#74787e","载具底色·欧洲：蓝灰，棱边"],rigRuDeep:["#252628","载具底色·欧洲：蓝灰，板缝、车底"],infCn:["#3f4a47","步兵·中系：肩甲面"],infCnDark:["#242e2d","步兵·中系：胸甲、胫甲"],infCnEdge:["#5e6c67","步兵·中系：磨亮的甲沿"],infCnHelm:["#687570","步兵·中系头盔：亮"],infUs:["#65645c","步兵·美系：肩板，亮"],infUsDark:["#35393d","步兵·美系：胸甲、背箱"],infUsEdge:["#78776e","步兵·美系：磨亮的甲沿"],infUsHelm:["#292c30","步兵·美系头盔：暗"],infRu:["#363f30","步兵·俄系：钟形甲"],infRuMid:["#2c3529","步兵·俄系：钟形甲相间的暗一档"],infRuDark:["#1d2523","步兵·俄系：甲裙、胸甲"],infRuEdge:["#57614f","步兵·俄系：磨亮的甲沿"],infRuHelm:["#4e5845","步兵·俄系头盔：比甲亮一档，陷在暗的领圈里"],infGun:["#474e51","步兵：枪身、发射筒"],infBarrel:["#7d8688","步兵：枪管，夜里看得出一条线"],infWarn:["#9a7d18","步兵：发射筒后喷口的警示条（旧黄）"],infRound:["#4f412c","步兵：火箭弹头（暗铜）"],infDrone:["#8a9290","步兵：小队无人机的壳"],infMedicHelm:["#a19d8f","步兵：医疗兵的头盔，骨白，压暗一档"],airSoot:["#1d1b1a","直升机机腹、步兵小腿以下的烟灰：一片往上淡出的渐变，不是脏点"]}},shanghai:{name:"上海 · 河口（石灰、铁黑、梧桐暗绿；名字带 shN 的是夜、shD 的是昼；见 CITIES.md §2、STYLE.md §6）",of:{shNStone:["#9a968b","江岸石楼：石灰石墙（夜）"],shDStone:["#d9d6cd","江岸石楼：石灰石墙（昼）"],shNStoneDark:["#5f5c55","石楼的厚底座、桥墩（夜）"],shDStoneDark:["#8a8577","石楼的厚底座、桥墩（昼）"],shNStonePale:["#b0ab9e","竖肋、檐口、门框石（夜）"],shDStonePale:["#e6e4dd","竖肋、檐口、门框石（昼）"],shNBrickGrey:["#6a6d6b","里弄：青灰砖（夜）"],shDBrickGrey:["#8b8e89","里弄：青灰砖（昼）"],shNBrickGrey2:["#74726b","里弄：暖灰砖（夜）"],shDBrickGrey2:["#9c988c","里弄：暖灰砖（昼）"],shNBrickRed:["#6e4c40","里弄的红砖带、新式里弄（压低彩度）（夜）"],shDBrickRed:["#96604b","里弄的红砖带、新式里弄（压低彩度）（昼）"],shNBrickDark:["#5a4138","仓库红砖（夜）"],shDBrickDark:["#7f5444","仓库红砖（昼）"],shNDeco:["#6b5b4e","装饰艺术楼：褐色面砖（夜）"],shDDeco:["#8d775f","装饰艺术楼：褐色面砖（昼）"],shNDecoPale:["#8c8474","装饰艺术楼：水刷石（夜）"],shDDecoPale:["#bdb6a4","装饰艺术楼：水刷石（昼）"],shNDecoGrey:["#70706a","装饰艺术楼：灰水泥（夜）"],shDDecoGrey:["#a09c8e","装饰艺术楼：灰水泥（昼）"],shNTileRed:["#4e3f39","机制红瓦（夜）"],shDTileRed:["#80655a","机制红瓦（昼）"],shNTileGrey:["#3a3c3d","青瓦、石板瓦（夜）"],shDTileGrey:["#666866","青瓦、石板瓦（昼）"],shNRoof:["#3c3c3b","平屋顶（夜）"],shDRoof:["#807e77","平屋顶（昼）"],shNRoofRib:["#4b4a47","屋顶的肋和女儿墙（夜）"],shDRoofRib:["#93918a","屋顶的肋和女儿墙（昼）"],shNCopper:["#3b5149","铜绿屋顶（穹顶、尖顶）（夜）"],shDCopper:["#5c8474","铜绿屋顶（穹顶、尖顶）（昼）"],shNIron:["#1f2224","铁黑：卷帘、钢板、黑漆门（夜）"],shDIron:["#333639","铁黑：卷帘、钢板、黑漆门（昼）"],shNSlot:["#0f1316","竖肋之间的暗窗带（夜）"],shDSlot:["#242c31","竖肋之间的暗窗带（昼）"],shNSteel:["#4d5352","桁架桥的钢（夜）"],shDSteel:["#6a7270","桁架桥的钢（昼）"],shNSteelDark:["#262a2b","桥面钢梁、杆件暗面（夜）"],shDSteelDark:["#42484a","桥面钢梁、杆件暗面（昼）"],shNConcrete:["#7b7971","中枢塔、防汛墙的混凝土（夜）"],shDConcrete:["#cfd0cc","中枢塔、防汛墙的混凝土（昼）"],shNConcreteDark:["#5a5954","混凝土暗一档（夜）"],shDConcreteDark:["#a3a6a7","混凝土暗一档（昼）"],shNBark:["#8b8777","梧桐树皮（浅）（夜）"],shDBark:["#b5af98","梧桐树皮（浅）（昼）"],shNBarkDark:["#5d5947","梧桐树皮（斑）（夜）"],shDBarkDark:["#877e62","梧桐树皮（斑）（昼）"],shNLeafA:["#2f3b25","梧桐叶一（夜）"],shDLeafA:["#3b4529","梧桐叶一（昼）"],shNLeafB:["#394528","梧桐叶二（夜）"],shDLeafB:["#444e2d","梧桐叶二（昼）"],shNLeafC:["#283420","梧桐叶三（夜）"],shDLeafC:["#323b25","梧桐叶三（昼）"],shNClothA:["#8f8a7c","晾晒的布：骨白（夜）"],shDClothA:["#d4cdbb","晾晒的布：骨白（昼）"],shNClothB:["#3f4a55","晾晒的布：靛蓝（夜）"],shDClothB:["#566a7c","晾晒的布：靛蓝（昼）"],shNClothC:["#6a4038","晾晒的布：旧红（夜）"],shDClothC:["#9a5446","晾晒的布：旧红（昼）"],shNBamboo:["#75683f","晾衣竹竿（夜）"],shDBamboo:["#a8935a","晾衣竹竿（昼）"],shNSolar:["#161f30","太阳能板（夜）"],shDSolar:["#22314a","太阳能板（昼）"],shNAsphalt:["#41484c","路面（夜）"],shDAsphalt:["#3d3f42","路面（昼）"],shNLane:["#9c988b","旧车道线（夜）"],shDLane:["#cfcdc4","旧车道线（昼）"],shNSide:["#6a7072","人行道（夜）"],shDSide:["#8d8c88","人行道（昼）"],shNPaving:["#67635c","广场和江堤的石板（夜）"],shDPaving:["#a2a09a","广场和江堤的石板（昼）"],shNGravel:["#57523f","花园的碎石路（夜）"],shDGravel:["#a89b78","花园的碎石路（昼）"],shNGrass:["#263020","花园草地（夜）"],shDGrass:["#454f33","花园草地（昼）"],shNRail:["#3a3d3f","路面里的旧电车轨（夜）"],shDRail:["#55585a","路面里的旧电车轨（昼）"],shNWater:["#1a2a31","北河（夜）"],shDWater:["#39443f","北河（昼）"],shNRiver:["#14222a","大江（夜）"],shDRiver:["#3e4a45","大江（昼）"],shNQuay:["#6e6c65","驳岸（夜）"],shDQuay:["#cbc9c2","驳岸（昼）"],shNHull:["#33393c","渡轮船身（夜）"],shDHull:["#6b7678","渡轮船身（昼）"],shNCabin:["#7d7969","渡轮舱面（夜）"],shDCabin:["#c9c2ab","渡轮舱面（昼）"],shNTrain:["#4f565b","停在磁浮梁上的列车（夜）"],shDTrain:["#b4bbbd","停在磁浮梁上的列车（昼）"],shNLamp:["#ffb060","路灯灯面（夜）"],shDLamp:["#cfc6b0","路灯灯面（昼）"],shNWin:["#ffb765","亮着的暖窗（昼：暗玻璃）（夜）"],shDWin:["#3a3f42","亮着的暖窗（昼：暗玻璃）（昼）"],shNNeonRed:["#ff5236","霓虹：暖红（夜）"],shDNeonRed:["#9c4030","霓虹：暖红（昼）"],shNNeonGold:["#f2b84e","霓虹：旧金（夜）"],shDNeonGold:["#b08a3c","霓虹：旧金（昼）"],shNWash:["#ffb25a","屋顶洗墙灯带、桥拱灯带（琥珀＝我们的灯）（夜）"],shDWash:["#c9b78f","屋顶洗墙灯带、桥拱灯带（琥珀＝我们的灯）（昼）"],shNClock:["#94805c","钟面（夜）"],shDClock:["#ddd3b8","钟面（昼）"],shNVigil:["#fff2d0","塔顶的探照灯（夜）"],shDVigil:["#e9e0c6","塔顶的探照灯（昼）"],shNTip:["#ff9a30","天线和平台边的小琥珀灯（夜）"],shDTip:["#b5793a","天线和平台边的小琥珀灯（昼）"],shNMaglev:["#3a66e8","磁浮梁的检修灯带（线外，全图唯一的蓝）（夜）"],shDMaglev:["#3f5682","磁浮梁的检修灯带（线外，全图唯一的蓝）（昼）"],shNLost:["#16181c","墙外失守区的地面：压暗、偏红紫（夜）"],shDLost:["#47484c","墙外失守区的地面：压暗、偏红紫（昼）"],shNMast:["#5c211b","塔和桅上红白条的红（夜）"],shDMast:["#c8402c","塔和桅上红白条的红（昼）"],shNDuskBg:["#e8663a","黄昏：橙红的天（夜）"],shDDuskBg:["#e8663a","黄昏：橙红的天（昼）"],shNDuskFog:["#c9563a","黄昏：霾（夜）"],shDDuskFog:["#c9563a","黄昏：霾（昼）"],shNDuskSky:["#4a3f78","黄昏：背光面的紫蓝（夜）"],shDDuskSky:["#4a3f78","黄昏：背光面的紫蓝（昼）"],shNDuskSoil:["#241c40","黄昏：地面反光（夜）"],shDDuskSoil:["#241c40","黄昏：地面反光（昼）"],shNDuskSun:["#ff9a4a","黄昏：受光边的亮橙（夜）"],shDDuskSun:["#ff9a4a","黄昏：受光边的亮橙（昼）"],shNDuskFar:["#2a1c24","黄昏：对岸剪影（夜）"],shDDuskFar:["#2a1c24","黄昏：对岸剪影（昼）"],shNStele:["#020304","方碑：不反光的黑（夜）"],shDStele:["#3a4863","方碑：不反光的黑（昼）"],shNSteleEdge:["#e6f0ff","旧值，停用：方碑改用 logosRed（夜）"],shDSteleEdge:["#f2f6ff","旧值，停用：方碑改用 logosRed（昼）"],shNWreck:["#14151a","失守区的废车和瓦砾（夜）"],shDWreck:["#35363a","失守区的废车和瓦砾（昼）"],shNDuskStele:["#0a0710","黄昏：方碑（夜）"],shDDuskStele:["#0a0710","黄昏：方碑（昼）"],shNDuskFar2:["#170f15","黄昏：对岸剪影的背光面（夜）"],shDDuskFar2:["#170f15","黄昏：对岸剪影的背光面（昼）"],shNOurs:["#f2a33a","预览里占位的己方单位（琥珀）（夜）"],shDOurs:["#f2a33a","预览里占位的己方单位（琥珀）（昼）"],shNTheirs:["#e03a26","预览里占位的敌方单位（朱红）（夜）"],shDTheirs:["#e03a26","预览里占位的敌方单位（朱红）（昼）"],shNAsh:["#262930","灰烬：弹坑的灰圈、塌楼的灰堆（夜）"],shDAsh:["#5e5f63","灰烬：弹坑的灰圈、塌楼的灰堆（昼）"],shNFire:["#ff6a1e","灰烬：火（加色）（夜）"],shDFire:["#ff6a1e","灰烬：火（加色）（昼）"],shNFireDeep:["#9c4a0c","灰烬：火光、余烬外圈的暗橙（夜）"],shDFireDeep:["#9c4a0c","灰烬：火光、余烬外圈的暗橙（昼）"],shNEmber:["#ff8a24","灰烬：余烬，橙黄（夜）"],shDEmber:["#ff8a24","灰烬：余烬，橙黄（昼）"],shNHazard:["#7a6220","警示斜纹的黄（夜）"],shDHazard:["#b79a35","警示斜纹的黄（昼）"],shNWarn:["#ff9a30","楼顶、塔顶的航空障碍灯：琥珀（夜）"],shDWarn:["#6e5029","楼顶、塔顶的航空障碍灯：暗琥珀（昼，不亮）"],shNEdge:["#6b4a28","巨构的轮廓灯带：墙顶、塔顶、廊桥边的一道暗琥珀（夜）"],shDEdge:["#5c5a54","巨构的轮廓灯带（昼，不亮）"],shNFarDot:["#dfeaff","旧值，停用：对岸的光点改用 logosRed 或不画（夜）"],shDFarDot:["#c4c4c0","旧值，停用：对岸的光点改用 logosRed 或不画（昼）"],shNHolo:["#ffb25a","全息公告柱的面板（夜）"],shDHolo:["#8f866f","全息公告柱的面板（昼）"],shNCross:["#ffe9c8","医院的白十字灯箱（夜）"],shDCross:["#e6dfcc","医院的白十字灯箱（昼）"],shNFar1:["#171a20","对岸天际线：最近一层（夜）"],shDFar1:["#5a5b61","对岸天际线：最近一层（昼）"],shNFar2:["#0d0f13","对岸天际线：第二层（夜）"],shDFar2:["#3c3d43","对岸天际线：第二层（昼）"],shNFar3:["#121925","对岸天际线：最远一层（夜）"],shDFar3:["#9b9a93","对岸天际线：最远一层（昼）"],shNRefl:["#05090c","天际线在江面的倒影（夜）"],shDRefl:["#333d39","天际线在江面的倒影（昼）"],shNOuterA:["#101115","线外的屋顶一（夜）"],shDOuterA:["#303135","线外的屋顶一（昼）"],shNOuterB:["#0e0f12","线外的屋顶二（夜）"],shDOuterB:["#28292c","线外的屋顶二（昼）"],shNOuterWall:["#15161a","线外的墙（夜）"],shDOuterWall:["#38393d","线外的墙（昼）"],shNBoard:["#0c0d0f","招牌底板（夜）"],shDBoard:["#1c1d1f","招牌底板（昼）"],shNSkyBg:["#0a0d12","天空底色（夜略暖；昼是台风前的黄灰）（夜）"],shDSkyBg:["#5f8ccf","天空底色（夜略暖；昼是台风前的黄灰）（昼）"],shNSkyFog:["#0c1016","雾和远处的霾（夜）"],shDSkyFog:["#46454a","雾和远处的霾（昼）"],shNSkySky:["#7f8896","天光（夜）"],shDSkySky:["#9db9ee","天光（昼）"],shNSkySoil:["#1b1e23","地面反光（夜）"],shDSkySoil:["#4c6294","地面反光（昼）"],shNSkySun:["#b9c2d0","月光／云后的太阳（夜）"],shDSkySun:["#fff6e6","月光／云后的太阳（昼）"]}}},_m=Object.fromEntries(Object.values(Sm).flatMap(i=>Object.entries(i.of).map(([e,[t]])=>[e,t]))),Ce=new Proxy(_m,{get(i,e){if(typeof e=="string"&&!(e in i)&&e!=="then"&&e!=="toJSON")throw new Error(`颜色表里没有「${e}」`);return i[e]}}),hS={deep:3/5,tall:{back:[2,3],walker:5,field:[7,11],horizon:13},gaps:[2,3,5,7],bearing:2.62,lit:1/5},fn={me:Ce.me,mate:Ce.mate,other:Ce.other};function br(i,e={}){let t={};for(let[n,r]of Object.entries(i?.params??{}))t[n]="color"in r?Ce[e[n]??r.color]:e[n]??r.v;return t}var fS=new ae,dS=new re,pS=new M,mS=new M,gS=new M,xS=new et,vS=new wt;var nh=i=>{let e=i.index?i.toNonIndexed():i;return e.computeVertexNormals(),e},Tt=i=>i.index?i.toNonIndexed():i,yS={box:Tt(new wi(1,1,1).translate(0,.5,0)),cyl:Tt(new sn(.5,.5,1,14).translate(0,.5,0)),cyl6:Tt(new sn(.5,.5,1,6).translate(0,.5,0)),taper:Tt(new sn(.36,.5,1,6).translate(0,.5,0)),cone:Tt(new rr(.5,1,7).translate(0,.5,0)),ball:Tt(new an(.5,2)),ball1:Tt(new an(.5,1)),ball0:Tt(new an(.54,0)),taper4:Tt(new sn(.4,.54,1,4,1,!0).translate(0,.5,0)),rock:nh(new an(.5,1)),ring:Tt(new Ei(.5,.07,8,28).rotateX(Math.PI/2)),ringthin:Tt(new Ei(.5,.014,6,64).rotateX(Math.PI/2)),puff:(()=>{let i=new an(.5,4),e=i.attributes.position,t=new M;for(let a=0;a<e.count;a++){t.fromBufferAttribute(e,a);let o=t.clone().normalize(),l=Math.sin(o.x*7+1)*Math.sin(o.y*6+2)*Math.sin(o.z*7)+.5*Math.sin(o.x*13)*Math.sin(o.y*14+1)*Math.sin(o.z*12+2);t.multiplyScalar(1+l*.2),e.setXYZ(a,t.x,t.y,t.z)}i.computeVertexNormals();let n=i.attributes.normal,r=new Map,s=a=>[e.getX(a),e.getY(a),e.getZ(a)].map(o=>o.toFixed(4)).join();for(let a=0;a<e.count;a++){let o=r.get(s(a))??new M;o.x+=n.getX(a),o.y+=n.getY(a),o.z+=n.getZ(a),r.set(s(a),o)}for(let a=0;a<e.count;a++){let o=r.get(s(a)).clone().normalize();n.setXYZ(a,o.x,o.y,o.z)}return Tt(i)})(),hull:(()=>{let i=new wi(1,1,1).translate(0,.5,0),e=i.attributes.position;for(let t=0;t<e.count;t++)e.getY(t)>.5&&(e.setX(t,e.getX(t)*.78),e.setZ(t,e.getZ(t)*.8));return nh(i)})()};var Ws={value:0},rh="vec4 par=vec4(0.,0.,1.,0.);if(skinIndex.w>.5){int pj=int(skinIndex.w+.5)*4,pw=textureSize(boneTexture,0).x;par=texelFetch(boneTexture,ivec2(pj%pw,pj/pw),0);}";function Sr(i,e,t,n,r="",s,a){let o=new tt({vertexColors:!0,roughness:1,metalness:1}),l={value:new Z(t)};return o.onBeforeCompile=(c,h)=>{c.ours=a,i.onBeforeCompile(c,h),c.uniforms.uT=Ws,c.uniforms.uGlow=l,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aS;varying vec4 vS;varying vec3 vOP;flat varying vec4 vPar;`+(s&&Vs)).replace("vWP=(modelMatrix*wq).xyz;vWN=wn;","").replace("#include <skinning_vertex>",s+`#include <skinning_vertex>
vWP=(modelMatrix*vec4(transformed,1.)).xyz;vWN=mat3(modelMatrix)*objectNormal;vOP=position;vS=aS;{`+rh+"vPar=par;}");let u=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vS;varying vec3 vOP;flat varying vec4 vPar;uniform float uT;uniform vec3 uGlow;
`+r);for(let[f,d]of Object.entries(e))u=u.replace(new RegExp(`#include <${f}>[^#]*`),`#include <${f}>
${d}
`);c.fragmentShader=u},o.customProgramCacheKey=()=>n,o.userData.glow=l.value,o}var sh="float rimF=pow(clamp(1.-abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);",ah="diffuseColor.rgb*=1.+.42*clamp(vPar.z,-1.,0.);if(vPar.y<-.5&&vPar.z<.5)diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.25,.6,.15))),diffuseColor.rgb,.5)*.6;",wm="if(vPar.z<0.&&chA>0.){vec3 wN=normalize(vWN);float wT=clamp(1.1*sqrt(dot(vColor.rgb,vec3(.25,.6,.15)))+.4*wN.y+.12*wN.x-.25,0.,1.);gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(mix(vec3(.0095,.0085,.0085),vec3(.027,.0225,.0205),wT)*"+(Gs.time==="day"?"2.1":"1.5")+",gl_FragColor.rgb*2.2,smoothstep(1.25,1.9,-vPar.z)),chA*min(-vPar.z,1.));}",oh={color_fragment:"float gA=vS.w*vPar.z;float nA=fbm(vOP*2.2+3.),nB=fbm(vOP*.7+7.);diffuseColor.rgb*=mix(1.,mix(.62,1.22,nA)*mix(.8,1.15,nB),step(gA,.01));float rainS=smoothstep(.45,.62,fbm(vec3(vOP.x*3.4,vOP.y*.35,vOP.z*3.4)))*(1.-abs(normalize(vWN).y));diffuseColor.rgb*=1.-.35*rainS;float chA=smoothstep(.1,.5,vPar.x*1.3-nA*.9+.12);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.013,.012,.011)*(.4+1.4*nA),chA);"+ah,roughnessmap_fragment:"roughnessFactor=clamp(vS.x*(.6+.75*fbm(vOP*1.3)),.05,1.);",metalnessmap_fragment:"metalnessFactor=vS.y;",opaque_fragment:wm,emissivemap_fragment:sh+"if(gA>.01){totalEmissiveRadiance+=diffuseColor.rgb*gA;diffuseColor.rgb*=.1;}else totalEmissiveRadiance+=diffuseColor.rgb*vS.z+vec3(.35,.5,.7)*rimF*vS.z*.8*(1.-.7*chA);if(vPar.y>.01)totalEmissiveRadiance+=vec3(1.,.42,.08)*vPar.y*vPar.y*chA*(1.-smoothstep(0.,.013,abs(fbm(vOP*1.9+5.)-.5)))*smoothstep(.42,.62,fbm(vOP*1.1+vec3(0.,uT*.3,uT*.2)));if(vPar.w>.01)totalEmissiveRadiance+=vPar.w*(diffuseColor.rgb*2.2+vec3(1.,.82,.55)*(.12+.8*rimF));"},Am={...oh,color_fragment:"float gA=vS.w*vPar.z,nA=.5,chA=0.;if(vPar.x>.001){nA=fbm(vOP*2.2+3.);chA=smoothstep(.1,.5,vPar.x*1.3-nA*.9+.12);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.013,.012,.011)*(.4+1.4*nA),chA);}"+ah,roughnessmap_fragment:"roughnessFactor=clamp(vS.x,.05,1.);"},Em={color_fragment:"float nA=fbm(vOP*1.7),nB=fbm(vOP*5.);diffuseColor.rgb*=mix(.55,1.3,nA)*mix(.75,1.2,nB);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.17,.045,.04),smoothstep(.54,.68,fbm(vOP*1.5+9.))*BLO);float gA=smoothstep(.42,.58,vS.w+(nB-.5)*.55);float vein=(1.-smoothstep(.0,.035,abs(fbm(vOP*2.1+5.)-.5)))*smoothstep(.06,.4,vS.w);",normal_fragment_maps:"if(vS.y<.01){vec3 q=vOP*BF,e=vec3(.12,0.,0.);float h0=fbm(q);vec3 gB=vec3(fbm(q+e.xyy),fbm(q+e.yxy),fbm(q+e.yyx))-h0;gB=(viewMatrix*vec4(gB,0.)).xyz;normal=normalize(normal-(gB-normal*dot(gB,normal))*BA*smoothstep(1.,.4,vS.w));}",roughnessmap_fragment:"roughnessFactor=clamp(vS.x*(.55+.8*nB),.05,1.);",metalnessmap_fragment:"metalnessFactor=vS.y;",emissivemap_fragment:sh+"float heat=fbm(vOP*HF+vec3(0.,-uT*.9,uT*.2));vec3 gl=mix(uGlow*.35,uGlow*1.15+vec3(.25)*uGlow.g,smoothstep(.3,.62,heat+(vS.w-.86)*COOL));float face=mix(1.,pow(clamp(dot(normal,normalize(vViewPosition)),0.,1.),1.6)*1.1+.08,MEM);face*=mix(1.,.3+.7*smoothstep(.015,.09,abs(fbm(vOP*4.5+2.)-.5)),MEM);totalEmissiveRadiance+=gl*GAIN*face*max(gA,vein*.7)+(diffuseColor.rgb*vS.z+vec3(.35,.5,.7)*rimF*vS.z)*(1.-gA);diffuseColor.rgb*=1.-.85*gA;"},Vo=(i,e,t,n="0.",r="1.3",s="0.",a=".45")=>Object.fromEntries(Object.entries(Em).map(([o,l])=>[o,l.replaceAll("GAIN",i).replaceAll("BF",e).replaceAll("BA",t).replaceAll("MEM",n).replaceAll("HF",r).replaceAll("BLO",s).replaceAll("COOL",a)])),Tm=i=>({...i,color_fragment:i.color_fragment+"if(vS.z<1.)diffuseColor.rgb*=mix(.45,1.,SEEN);",emissivemap_fragment:i.emissivemap_fragment+"totalEmissiveRadiance*=vS.z>1.?mix(2.,1.,SEEN):mix(.12,1.,SEEN);"}),Rm=`if(aS.z>1.){float e=(1.-SEEN_AT(modelMatrix[3].xz))*smoothstep(14.,60.,distance(cameraPosition,modelMatrix[3].xyz)),sx=position.x<0.?-1.:1.;vec3 c=vec3(sx*.085,1.93,1.1);transformed=c+vec3(sx*.13,.04,.06)*e+(transformed-c)*(1.+3.2*e);}
`,_r={hard:Sr(Ui.uMetal,oh,"#ffffff","kit-hard","","",!0),clean:Sr(Ui.uMetal,Am,"#ffffff","kit-clean","","",!0),brute:Sr(Ui.uMetal,Tm(Vo("0.","3.","3.","0.","1.3","0.")),"#000000","kit-flesh0",Vs+`#define SEEN SEEN_AT(vWP.xz)
`,Rm,!1),spitter:Sr(Ui.uMetal,Vo(".8","5.","2.","1.","4."),Ce.acidCore,"kit-flesh1","","",!1),boss:Sr(Ui.uMetal,Vo("1.75","1.1","4.","0.",".8","0.","1.5"),Ce.furnace,"kit-flesh2","","",!1)},Go=new At({transparent:!0,depthWrite:!1,side:Ze,blending:Ci,blendSrc:Di,blendDst:Zn,uniforms:{tN3:{value:In},uT:Ws},vertexShader:`attribute vec3 aF;varying vec3 vF,vC,vN,vV,vWP;
    #include <common>
    #include <skinning_pars_vertex>
    void main(){vec3 transformed=position,objectNormal=normal;
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <skinning_vertex>
    vWP=(modelMatrix*vec4(transformed,1.)).xyz;vec4 q=viewMatrix*vec4(vWP,1.);vF=aF;${rh}if(aF.z<1.5||(aF.z>2.5&&aF.z<3.5)||aF.z>5.6)q.xyz*=1.-.4/max(length(q.xyz),1.);
    if(aF.z>4.99&&aF.z<5.5){float sz=length(objectNormal);if(sz>.001)sz=max(sz,-q.z*(aF.z-5.)*.1/projectionMatrix[1][1]);q.xyz*=1.-.6/max(length(q.xyz),1.);q.xy+=aF.xy*sz;}vC=color;if(aF.z>.5)vC*=par.z;else vC*=(aF.z>.2?mix(.55,1.,clamp(par.z,0.,1.)):1.)*clamp(2.+par.z,0.,1.);vN=normalMatrix*objectNormal;vV=-q.xyz;gl_Position=par.z<.04&&aF.z>.5?vec4(2.,2.,2.,1.):projectionMatrix*q;}`,vertexColors:!0,fragmentShader:`varying vec3 vF,vC,vN,vV,vWP;uniform float uT;${un}
    void main(){vec2 q=vF.xy;float k=vF.z;
      if(k>6.5){float a=q.x*(k>7.5?smoothstep(22.,45.,distance(cameraPosition,vWP)):1.);gl_FragColor=vec4(vC*a,a);return;}                     // paint: covers instead of adding light (q.x = opacity), so it keeps its colour in daylight; 8 = only from playing distance, not in portraits
      if(k>.2&&k<.5){float r=max(1.-dot(q,q),0.);gl_FragColor=vec4(0.,0.,0.,min(r*1.6,1.)*vC.r);return;}                     // under a man (actors.js: make): round, never over .4 while his lamps are out, gone at -2
      if(k<.5){vec2 a=max(abs(q)-.45,0.)/.55;float s=max(1.-dot(a,a),0.);gl_FragColor=vec4(0.,0.,0.,s*s*vC.r);return;}
      float wetN=mix(.55,1.25,1.-smoothstep(.36,.6,fbm(vWP*vec3(.33,1.,.33)+20.)))*(.75+.5*vn(vWP*5.));
      if(k<1.5){float r=max(1.-dot(q,q),0.);gl_FragColor=vec4(vC*r*r*r*wetN,0.);return;}
      if(k<2.5){float e=abs(dot(normalize(vN),normalize(vV)));gl_FragColor=vec4(vC*e*e*pow(max(1.-q.y,0.),1.6)*smoothstep(0.,.05,q.y),0.);return;}
      if(k<3.5){float w=mix(.16,1.,q.y),r=q.x/w;float f=max(1.-r*r,0.);gl_FragColor=vec4(vC*f*f*smoothstep(0.,.14,q.y)*pow(max(1.-q.y,0.),1.5)*wetN,0.);return;}
      if(k<4.5){float r=length(q);if(r>1.)discard;float a=atan(q.y,q.x);float s=.5+.5*sin(a*5.+uT*21.);gl_FragColor=vec4(vC*(.5+.5*s)*smoothstep(.12,.7,r),(.10+.16*s)*smoothstep(.1,.3,r));return;}
      if(k<5.5){float r=length(q);if(r>1.)discard;gl_FragColor=vec4(vC*(pow(1.-r,3.)+.9*exp(-r*r*60.)),0.);return;}
      gl_FragColor=vec4(vC*wetN,0.);}`});function it(i){let e=new Je,t={},n=i.bones.map(l=>{let c=new _i;return c.name=l.name,c.position.copy(l.at),l.parent>=0&&c.position.sub(i.bones[l.parent].at),t[l.name]=c,c});i.bones.forEach((l,c)=>(l.parent>=0?n[l.parent]:e).add(n[c]));for(let[l,c]of Object.entries(i.rest))t[l].rotation.set(...c,"YXZ");let r=new Mi(i.par?[...n,null]:n,i.par?[...i.inv,new ae]:i.inv),s=new ae,a=(l,c)=>{let h=new nr(l,c);return h.bind(r,s),h.boundingSphere=l.boundingSphere.clone(),h.boundingSphere.radius*=1.35,e.add(h),h};if(i.par){let l=e.userData.par=new Float32Array([0,0,1,0]);r.update=function(){Mi.prototype.update.call(this),this.boneMatrices.set(l,i.par*16)}}let o=a(i.g,_r[i.mat]);if(o.castShadow=o.receiveShadow=!0,i.fg){let l=a(i.fg,Go);l.layers.set(1),l.renderOrder=2,e.userData.fx=l}return n.forEach(l=>{l.userData.p0=l.position.clone(),l.userData.r0=l.rotation.clone()}),Object.assign(e.userData,{parts:t,body:o,at:i.at,tris:i.tris,fxTris:i.fxTris}),e}var Zo={};ou(Zo,{SQUAD:()=>qs,TEAM:()=>fn,anvil:()=>uh,barricade:()=>Vm,bend:()=>Jn,boss:()=>zm,brute:()=>Fm,drone:()=>km,herd:()=>Xo,mule:()=>Yo,owl:()=>Um,rain:()=>Lm,relay:()=>Wm,respawnMark:()=>qm,roadblock:()=>Gm,spitter:()=>Om,tickModels:()=>Im,wick:()=>Nm});var lh={id:"unit.drone",note:"灯芯小队的无人机：浅色十字机身、四个圆形桨影、背上一条队伍色、机腹一盏暖白灯。它和小队是同一个模型，不多占一次绘制；改完要连 unit.wick 一起重新烘焙。",params:{hull:{name:"机身",color:"gunPale"},arm:{name:"机臂",color:"gunGrey"},dark:{name:"电机、镜头、枪",color:"gunmetal"},blur:{name:"桨影",color:"rotorBlur"},lamp:{name:"机腹灯",color:"droneLamp"},span:{name:"机身对角宽（米）",v:1.9,min:1.2,max:3,step:.05},body:{name:"机身大小",v:1.15,min:.7,max:1.8,step:.05},rotor:{name:"桨影半径（米）",v:.5,min:.3,max:.9,step:.01},blurK:{name:"桨影浓淡",v:.32,min:0,max:1,step:.01},lampHalo:{name:"灯的光晕亮度",v:.7,min:0,max:2,step:.05},lampSize:{name:"灯的光晕大小（米）",v:.34,min:.1,max:1,step:.01}}};var Dm=br(lh);var qs=[[.5,2.5,0],[-2.75,-.1,1],[2.8,-.45,1],[-.65,-2.8,0]],ch=["gunner","rocketeer","operator","medic"];var Im=i=>{Ws.value=i},xt=Math.PI,rt=i=>{let e=Math.min(1,Math.max(0,i));return e*e*(3-2*e)},ht=(i,e,t,n)=>rt((i-e)/(t-e))*(1-rt((i-t)/(n-t))),qo=i=>{for(let e of Object.values(i))e.position.copy(e.userData.p0),e.rotation.copy(e.userData.r0)},Mr=(i,e)=>e?`unit.${i}.${e}`:`unit.${i}`,Xs=(i,e)=>{let t=new ye;return t.position.set(...i),e.add(t),t},wr=(i,e,t)=>{let n=i.body.geometry,r=null;i.lite=s=>{i.body.geometry=s?r??=Qe(e,{team:t,lite:1}).g:n}};function uh(i=fn.me,e=Nn[0],t="anvil",n=.5){let r=Mr(t,e),s=it(Qe(r,{team:i})),a=s.userData,o=a.parts,l=[o.barrelL,o.barrelR],c=o.barrelL.userData.p0.x===o.barrelR.userData.p0.x,h=[0,0];a.muzzles=l.map(p=>Xs(a.at.muzzle,p)),a.mg=Xs(a.at.mg??[0,1.28,3.25],o.turret),e&&wr(a,r,i),a.fire=(p,m)=>{h[p]=ht(m,0,.05,.5),l.forEach((v,g)=>{v.position.z=v.userData.p0.z-(c?n*Math.max(...h):.65*h[g])}),o.turret.position.z=o.turret.userData.p0.z-.05*ht(m,0,.05,.3)};let[u,f]=a.at.links??[.66,.66],d=["linkFL","linkRL","linkFR","linkRR"].map(p=>o[p]);return a.half=o.linkFR.userData.p0.x,a.rear=o.linkRR.userData.p0.z-.4,a.roll=(p,m)=>d.forEach((v,g)=>{v.rotation.x=(g<2?p:m)/(g%2?f:u)%(2*xt)}),s}function Xo(i=fn.me,e=Nn[0]){let t=uh(i,e,"herd",.16),n=t.userData;return n.muzzles.length=1,n.tube=n.mg,t}function Yo(i=fn.me,e=Nn[0]){let t=Mr("mule",e),n=it(Qe(t,{team:i})),r=n.userData,s=r.parts,a=r.wheels=["wheel0L","wheel0R","wheel1L","wheel1R"].map(c=>s[c]);e&&wr(r,t,i);let o=a[0].userData.p0.y;r.base=a[0].userData.p0.z-a[2].userData.p0.z,r.half=a[1].userData.p0.x,r.rear=a[3].userData.p0.z-.5,r.mg=Xs(r.at.muzzle,s.gun),r.lamp=Xs(r.at.lamp,s.turret),r.roll=(c,h=0)=>{let u=c/o%(2*xt);a.forEach((f,d)=>f.rotation.set(u,d<2?h:0,0,"YXZ"))},r.fire=c=>{s.gun.position.z=s.gun.userData.p0.z-.09*ht(c,0,.03,.12)};let l=2;return r.crates=c=>{c!==l&&(l=c,[s.crate0,s.crate1].forEach((h,u)=>h.scale.setScalar(u<c?1:.001)))},n}function Lm(i=fn.me,e=Nn[0]){let t=Mr("rain",e),n=it(Qe(t,{team:i})),r=n.userData,s=r.parts;e&&wr(r,t,i),r.wheels=Object.keys(s).filter(p=>p.startsWith("wheel")).map(p=>s[p]);let a=r.wheels.map(p=>p.userData.p0.z),o=a.length,l=o>6?4:2,c=r.wheels[0].userData.p0.y,h=a.slice(l).reduce((p,m)=>p+m,0)/(o-l);r.base=a[0]-h,r.half=r.wheels[1].userData.p0.x,r.rear=a[o-1]-.75,r.roll=(p,m=0)=>{let v=p/c%(2*xt);r.wheels.forEach((g,y)=>g.rotation.set(v,y>=l?0:y<2?m:Math.atan(Math.tan(m)*(a[y]-h)/r.base),0,"YXZ"))},r.fire=p=>{s.box.rotation.x=-.5-.05*ht(p,0,.06,.4)},r.muzzle=new ye,r.muzzle.position.set(...r.at.muzzle),s.box.add(r.muzzle),r.breech=new ye,r.breech.position.set(...r.at.breech),s.box.add(r.breech);let u=r.at.tubes,f=u&&{8:3,6:5,32:13}[u.length]||1,d=0;return r.load=()=>{if(!u)return;let[p,m,v]=u[d];d=(d+f)%u.length,r.muzzle.position.set(p,m,v),r.breech.position.set(p,m,r.at.breech[2])},n}var Pm=new M(1,1,1),Fi=i=>(i.matrixAutoUpdate=!1,i.updateMatrix(),i.bent=1e9,i),Wo=i=>{i.updateMatrix()};function Jn(i,e){if(Math.abs(e-i.bent)<2e-4)return;i.bent=e;let t=i.matrix.elements,n=Math.sin(e),r=Math.cos(e);t[5]=t[10]=r,t[6]=n,t[9]=-n,i.matrixWorldNeedsUpdate=!0}function Nm(i=fn.me,e=Nn[0]){let t=Mr("wick",e),n=it(Qe(t,{team:i})),r=n.userData,s=r.parts;r.at={waist:.92,neck:.44,kneel:.51,torch:[.1,-.24,1.1],...r.at};for(let w of n.children)w.isBone&&(w.visible=!1);let a=(w,C)=>{let I=new ye;return I.position.set(...w),I.parent=C,I};r.soldiers=qs.map((w,C)=>({role:ch[C],root:s["m"+C],body:s[`m${C}body`],torso:s[`m${C}torso`],arms:s[`m${C}arms`],legs:["L","R"].map(I=>[Fi(s[`m${C}thigh${I}`]),Fi(s[`m${C}shin${I}`])]),kneels:!!qs[C][2],muzzle:a(r.at.muzzle[C],s[`m${C}arms`])}));let o=r.at.size,l=(w,C,I,R,D,P=-1)=>{let N=new M(R,D,0).normalize(),_=new M(0,0,P);return{p:new M(w,C-r.at.waist,I).multiplyScalar(o),q:new et().setFromRotationMatrix(new ae().makeBasis(new M().crossVectors(_,N),_,N))}},c=(w,C,I,R)=>({b:Fi(s[w]),arms:s[`m${C}arms`],hop:I,s:R,k:-1}),h=new M,u=new et,f=w=>Math.max(.001,rt(w)),d=c("gat",0,.35,l(-.6,1,-.8,.8,.6)),p=c("rifle",0,-.35,l(.42,.95,-.74,-.62,.78)),m=c("tube",1,.2,l(.1,1.2,-.6,-.8,.6)),v=c("rifle1",1,-.35,l(.36,.96,-.56,-.5,.86)),g=c("rifle3",3,-.4,l(.55,.95,-.36,0,1,1)),y=(w,C)=>{let{b:I,arms:R,hop:D,s:P}=w;if(!(C>=1&&w.k>=1)){if(w.k=C,h.copy(I.userData.p0).sub(R.userData.p0).applyQuaternion(R.quaternion).add(R.position),u.copy(R.quaternion),C>0){let N=Math.sin(C*xt)*o;h.lerp(P.p,C),h.y+=.75*N,h.x+=D*N,u.slerp(P.q,C)}I.matrix.compose(h,u,Pm),I.matrixWorldNeedsUpdate=!0}},b=w=>{let C=-1;return Fi(w),I=>{I!==C&&(C=I,w.scale.setScalar(f(I)),Wo(w))}},x=b(s.belt),S=b(s.stand),T=b(s.round);Fi(s.barrels),Fi(s.sign),r.gatling={muzzle:a(r.at.big,s.m0arms),eject:a(r.at.eject,s.m0arms),spin:w=>{s.barrels.rotation.z!==w*38&&(s.barrels.rotation.z=w*38,Wo(s.barrels))},deploy:w=>{y(p,rt(w*2)),y(d,r.at.held?0:1-rt((w-.25)/.75));let C=Math.max(0,(w-.7)/.3);x(C),S(C)}},r.launcher={muzzle:a(r.at.tube,s.m1arms),breech:a(r.at.breech,s.m1arms),deploy:w=>{y(v,rt(w*2)),y(m,1-rt((w-.2)/.8))},load:T},r.stow=w=>y(g,rt(w));let E=0;r.gesture=w=>{w!==E&&(E=w,s.sign.rotation.set(-1.5*w,0,-.5*w),Wo(s.sign))},r.drone=s.drone,wr(r,t,i);for(let w of[r.body,r.fx])w.boundingSphere.set(h.set(0,5,0),24);return r.pose=(w,C="aim",I=-1)=>r.soldiers.forEach((R,D)=>{if(I>=0&&I!==D)return;let P=C==="gatling",N=P||C==="aim"&&R.kneels,_=C==="walk",A=w*7.5+D*1.9,k=Math.sin(A);R.body.position.y=N?-r.at.kneel:_?.04*Math.abs(k):0,R.legs.forEach(([z,F],W)=>{let $=W?-1:1;N?(Jn(z,W?.15:-1.45),Jn(F,W?1.35:1.45)):_?(Jn(z,-.62*k*$),Jn(F,.75*Math.max(0,Math.cos(A)*$))):(Jn(z,W?.2:-.22),Jn(F,.1))}),R.torso.rotation.set(_?.2:N?.1:.13,_?.12*k:0,0),R.arms.rotation.x=_?.22:C==="stand"?.28:N?-.07:-.1,P&&!D&&(R.torso.rotation.x=.06),D?D===1?(r.launcher.deploy(P?1:0),r.launcher.load(1)):D===3&&r.stow(0):(r.gatling.deploy(P?1:0),r.gatling.spin(P?w:0))}),r.gesture(0),r.pose(0,"aim"),n}function km(i=fn.me){return it(Qe("unit.drone",{team:i}))}function Um(i=fn.me,e=Nn[0]){let t=Mr("owl",e),n=it(Qe(t,{team:i})),r=n.userData,s=r.parts;wr(r,t,i);for(let a of["podL","podR"])r[a]=new ye,r[a].position.set(...r.at[a]),s.body.add(r[a]);return r.rotors=[s.rotorL,s.rotorR],r.spin=a=>{s.rotorL.rotation.y=a*24,s.rotorR.rotation.y=-a*24},r.setLight=(a,o,l)=>{s.ground.scale.setScalar(.001);let c=a-1.15,h=Math.max(.5,o-.8);s.beam.rotation.x=-Math.atan2(c,h),s.beam.scale.set(l,Math.hypot(c,h),l)},r.setAltitude=a=>{s.ground.position.y=-a,s.beam.scale.set(3.4,a-.8,3.4)},r.setAltitude(12),r.fx.frustumCulled=!1,r.lean=(a,o)=>{s.body.rotation.set(a,0,o)},r.muzzle=new ye,r.muzzle.position.set(...r.at.muzzle),s.gun.add(r.muzzle),n}function fh(i){let e=i.userData,t=e.parts;return{P:t,leg:(s,a,o)=>{t["thigh"+s].rotation.x+=a,t["shin"+s].rotation.x+=o},arm:(s,a,o,l=0)=>{t["arm"+s].rotation.x+=a,t["fore"+s].rotation.x+=o,t["arm"+s].rotation.z+=(s==="L"?-1:1)*l}}}function Fm(){let i=it(Qe("foe.brute")),e=i.userData,{P:t,leg:n,arm:r}=fh(i);return e.pose=(s,a="walk")=>{if(qo(t),a==="walk"){let o=s*4.2,l=Math.sin(o),c=Math.cos(o);n("L",-.5*l,.55*Math.max(0,c)),n("R",.5*l,.55*Math.max(0,-c)),r("L",.42*l,-.12-.15*c),r("R",-.42*l,-.12+.15*c),t.hips.position.y+=.05*Math.abs(c)-.03,t.spine.rotation.set(.06+.04*Math.cos(2*o),.14*l,.07*l),t.head.rotation.set(-.08,-.12*l,0)}if(a==="attack"){let o=s%1.3,l=ht(o,0,.5,.68),c=ht(o,.6,.7,1.25);t.spine.rotation.x=-.45*l+.4*c,r("L",-2.5*l-.55*c,-.5*l,.15*l),r("R",-2.5*l-.55*c,-.5*l,.15*l),t.head.rotation.x=-.3*c,n("L",-.25,.3),n("R",.3,.15)}if(a==="die"){let o=rt(s/.9);t.hips.position.y-=.58*o,t.hips.rotation.x=1.25*o,t.hips.position.z+=.4*o,n("L",.2*o,.5*o),n("R",-.1*o,.2*o),r("L",-1.1*o,-.2*o,.5*o),r("R",-.4*o,.2*o,.7*o),t.head.rotation.set(-.4*o,.5*o,0)}},e.pose(0),i}function Om(){let i=it(Qe("foe.spitter")),e=i.userData,{P:t,leg:n,arm:r}=fh(i);return e.muzzle=new ye,e.muzzle.position.set(...e.at.muzzle),t.head.add(e.muzzle),e.pose=(s,a="walk")=>{if(qo(t),a==="walk"){let o=s*5,l=Math.sin(o),c=Math.cos(o);n("L",-.6*l,.8*Math.max(0,c)),n("R",.6*l,.8*Math.max(0,-c)),r("L",.35*l-.2,-.3),r("R",-.35*l-.2,-.3),t.hips.position.y+=.04*Math.abs(c),t.spine.rotation.set(-.12,.16*l,.08*c),t.head.rotation.set(.1,0,.1*l)}if(a==="attack"){let o=s%1.5,l=ht(o,0,.7,.85),c=ht(o,.78,.88,1.4);t.spine.rotation.x=-.45*l+.5*c,t.head.rotation.x=-.5*l+.35*c,t.spine.scale.setScalar(1+.12*l),r("L",.5*l-.9*c,-.4,.7*l),r("R",.5*l-.9*c,-.4,.7*l),n("L",-.35,.4),n("R",.3,.2)}else t.spine.scale.setScalar(1);if(a==="die"){let o=rt(s/.8);t.hips.position.y-=.78*o,t.hips.rotation.x=-1.4*o,n("L",-.3*o,.8*o),n("R",.15*o,.2*o),r("L",-.6*o,0,.9*o),r("R",.1*o,0,.7*o),t.head.rotation.x=-.3*o,t.spine.scale.setScalar(1-.22*o)}},e.pose(0),i}function Bm(i,e,t,n){let r=i,s=e;for(let a=0;a<14;a++){let o=0,l=0;for(let c of yr.buildings){let h=Math.max(c.x0-r,0,r-c.x1),u=Math.max(c.z0-s,0,s-c.z1);if(h>=t||u>=t)continue;let f=Math.hypot(h,u);if(!(f>=t))if(f<.01){let d=r-c.x0,p=c.x1-r,m=s-c.z0,v=c.z1-s,g=Math.min(d,p,m,v);g===d?o-=g+1:g===p?o+=g+1:g===m?l-=g+1:l+=g+1}else o+=(r<c.x0?-h:h)/f*(t-f),l+=(s<c.z0?-u:u)/f*(t-f)}if(Math.hypot(o,l)<.05)break;r+=o*.6,s+=l*.6}n.x=r-i,n.z=s-e}var hh=Gs.time==="day"?.5:1;function zm(){let i=it(Qe("foe.boss")),e=i.userData,t=e.parts,n=e.at.size,r=_r.boss.userData.glow,s=new Z(e.at.fire),a=Math.sin,o=Math.cos,l=Math.max,c=Math.min,h=(L,q)=>{let B=new ye;return B.position.set(...L),q.add(B),B},u=()=>new M,f=()=>new et,d=()=>new ae,p=0,m=Object.keys(t).filter(L=>L.startsWith("lamps")).map(L=>[+L[5],t[L]]);e.heat=L=>{L*=1+.22*p,r.copy(s).multiplyScalar(L);let q=l(.001,c(1.35,L));t.floor.scale.set(q*hh,1,q*hh)},e.setStage=L=>{p=L;for(let[q,B]of m)B.scale.setScalar(q<L?1e-4:1)},e.muzzle=h(e.at.muzzle,t.head),e.furnace=h(e.at.furnace,t.chest);let v=(L,q,B,Y)=>{let V=t[q].userData.p0.clone(),K=t[B].userData.p0.clone(),ne=t[Y].userData.p0.clone(),we=u().crossVectors(K,ne).normalize(),Ae=Math.acos(c(1,l(-1,K.dot(ne)/K.length()/ne.length())));return{hang:t[L],up:t[q],low:t[B],end:t[Y],S:V,a:K,b:ne,h:we,la:K.length(),lb:ne.length(),rest:Ae,at:u(),home:u()}},g=[v("chest","armL","foreL","handL"),v("chest","armR","foreR","handR")],y=[v("hips","thighL","shinL","footL"),v("hips","thighR","shinR","footR")],b=[...g,...y];e.hands=[0,1].map(L=>h([0,-1.5*n,1.5*n],g[L].end)),e.feet=[0,1].map(L=>h([0,-.95*n,.9*n],y[L].end));let x=u(),S=u(),T=u(),E=f(),w=f(),C=f(),I=d(),R=new M(0,1,0),D=L=>{I.identity();let q=[];for(let B=L;B&&B!==t.root;B=B.parent)q.push(B);for(let B=q.length-1;B>=0;B--)q[B].updateMatrix(),I.multiply(q[B].matrix);return I};i.updateMatrixWorld(!0);for(let L of b)D(L.end),L.home.setFromMatrixPosition(I);function P(L,q=0,B=0){D(L.hang),C.setFromRotationMatrix(I),I.invert(),x.copy(L.at).applyMatrix4(I).sub(L.S);let Y=c(L.la+L.lb-.05,l(Math.abs(L.la-L.lb)+.3,x.length())),V=Math.acos(c(1,l(-1,(Y*Y-L.la*L.la-L.lb*L.lb)/(2*L.la*L.lb))))-L.rest;w.setFromAxisAngle(L.h,V),S.copy(L.b).applyQuaternion(w).add(L.a),L.up.quaternion.setFromUnitVectors(S.normalize(),T.copy(x).normalize()),L.low.quaternion.copy(w),C.multiply(L.up.quaternion).multiply(w).invert(),L.end.quaternion.copy(C).multiply(E.setFromAxisAngle(R,q)),B&&L.end.quaternion.multiply(w.setFromAxisAngle(S.set(1,0,0),B))}e.drawn={x:0,z:0};let N={x:0,z:0},_={x:0,z:0},A=0,k=1e9,z=0;function F(){let L=i.rotation.y,q=Math.hypot(i.position.x-k,i.position.z-z),B=qe=>qe-2*xt*Math.floor(qe/(2*xt)+.5);k=i.position.x,z=i.position.z,Bm(k,z,9*n,N);let Y=Math.hypot(N.x,N.z),V=Y>3?3/Y:1;N.x*=V,N.z*=V;let K=q>8?1:1-Math.exp(-q/3),ne=o(L),we=a(L);_.x+=(N.x-_.x)*K,_.z+=(N.z-_.z)*K,e.drawn.x=k+_.x,e.drawn.z=z+_.z,t.root.position.set(_.x*ne-_.z*we,0,_.x*we+_.z*ne),q>8?A=L:A+=B(L-A)*(1-Math.exp(-q/7));let Ae=B(L-A);return Math.abs(Ae)>1.1&&(A=L-Math.sign(Ae)*1.1),Math.sign(Ae)*c(Math.abs(Ae),1.1)}let W=2*xt/1.9,$=.62,j=2.35*W*$,le=L=>{if(L-=Math.floor(L),L<$)return[j*(.5-L/$),0];let q=(L-$)/(1-$);return[j*(rt(q)-.5),a(xt*Math.pow(q,.8))]};return e.pose=(L,q="walk")=>{qo(t);let B=1,Y=.14+.08*a(L*2.3),V=F(),K=t.hips.position,ne=t.spine.rotation,we=t.chest.rotation,Ae=t.head.rotation,qe=[0,0,0,0];for(let Re of b)Re.at.copy(Re.home);if(q==="attack"&&(q="strike"),q==="walk"){let Re=L*1.9,Ne=(Re-xt/2)/(2*xt),Ee=Math.exp(-((Re-xt/2)/xt%1+1)%1*5),Q=a(Re),ce=o(Re);[[g[0],Ne,2.1],[g[1],Ne+.5,2.1],[y[1],Ne-.06,1],[y[0],Ne+.44,1]].forEach(([ee,se,He],xe)=>{let[Xe,Gt]=le(se);ee.at.z+=Xe*n,ee.at.y+=Gt*He*n,qe[xe]=Gt}),K.y+=(.22*o(2*Re-.6)-.38*Ee)*n,K.x+=.4*Q*n,ne.set(.035*a(2*Re),.07*ce,.05*Q),we.set(.03*Ee,.07*ce,.09*Q),Ae.set(.12*Ee-.05,-.13*ce+.05*a(L*.7),-.06*Q),t.armL.position.y+=.55*qe[0]*n,t.armR.position.y+=.55*qe[1]*n}else{let Re=q==="rear"?rt(L/1.6):0,Ne=q==="strike"?L%3.2:0,Ee=q==="strike"?ht(Ne,0,1.3,1.78):Re,Q=q==="strike"?ht(Ne,1.62,1.78,3.1):0;if(Ee||Q){let ce=a(L*1.4)*.03*Ee;K.y+=(.9*Ee-.9*Q)*n,K.z+=(4.2*Ee+.8*Q)*n,t.hips.rotation.x=-.5*Ee+.04*Q,ne.set(-.5*Ee+.06*Q,0,ce),we.set(-.42*Ee+.16*Q,0,ce),Ae.x=.85*Ee-.25*Q,Y=.3+.5*l(Ee,Q),B=1+.55*l(Ee,Q);let ee=q==="rear"?.1*a(L*2.1):0;g.forEach((se,He)=>{let xe=He?1:-1;se.at.lerp(T.set(xe*(4.6+ee),23+(He?ee:-ee)*6,5).multiplyScalar(n),Ee),se.at.z+=2.2*Q*n}),y.forEach(se=>{se.at.z+=4*Ee*n})}if(q==="hurl"){let ce=ht(L,0,.45,.85),ee=ht(L,.5,.88,1.05),se=ht(L,.9,1.06,1.9);ne.set(-.1*ee+.08*se,-.22*ee+.3*se,0),we.set(-.2*ee+.14*se,-.3*ee+.34*se,0),Ae.set(.1-.2*se,.3*ee,0),K.y+=.5*ee*n,B=1+.7*l(ce,ee),Y=.5*se,g[1].at.lerp(T.set(1.6,6.8,9).multiplyScalar(n),ce).lerp(T.set(6.5,18,.5).multiplyScalar(n),ee).lerp(T.set(2.6,11,12).multiplyScalar(n),se)}if(q==="die"){let ce=ht(L,0,.5,1.3),ee=rt((L-.7)/1.1),se=rt((L-1.5)/1.5),He=L>1.75?Math.exp(-(L-1.75)*4)*a((L-1.75)*13)*.25:0;K.y+=(.6*ce-4.2*ee+He)*n,K.z+=.8*ee*n,t.hips.rotation.set(0,0,.1*se),ne.set(-.16*ce+.06*ee,.1*se,.08*se),we.set(-.2*ce+.1*ee,.16*se,.12*se),Ae.set(-.5*ce+.5*ee,.3*se,.25*se),Y=.6*ee;let xe=[[-3.4,1.2,3.4],[2.8,0,4.6]];g.forEach((Xe,Gt)=>{Xe.at.x+=xe[Gt][0]*ee*n,Xe.at.z+=xe[Gt][2]*ee*n}),y.forEach((Xe,Gt)=>{Xe.at.x+=(Gt?2.2:-2.2)*ee*n,Xe.at.z-=2*ee*n}),B=(1+.5*ce)*(1-rt((L-.9)/2.8))}}if(t.jaw.rotation.x=Y,e.heat(B),V){let Re=o(-V),Ne=a(-V),Ee=Q=>{let ce=Q.x*Re+Q.z*Ne;Q.z=Q.z*Re-Q.x*Ne,Q.x=ce};Ee(K);for(let Q of y)Ee(Q.at);t.hips.rotation.y-=V,ne.y+=V*.5,we.y+=V*.5}g.forEach((Re,Ne)=>P(Re,0,.5*(qe[Ne]??0))),y.forEach((Re,Ne)=>P(Re,-V,.35*(qe[3-Ne]??0)))},e.setStage(0),e.pose(0),i}var Hm={ok:0,hurt:1,broken:2};function Vm(i=18,e=!1){let t=new Je,n={},r=t.userData;return r.parts={},r.setState=s=>{let a=Hm[s];n[s]??=(()=>{let o=it(Qe("prop.barricade",e?{w:i,st:a,nd:1}:{w:i,st:a}));return t.add(o),o})();for(let o in n)n[o].visible=o===s;r.state=s,r.body=n[s].userData.body,r.tris=n[s].userData.tris,r.fxTris=n[s].userData.fxTris},r.setState("ok"),t}var Gm=i=>it(Qe("prop.roadblock",{st:i}));function Wm(){let i=it(Qe("prop.relay")),e=i.userData,t=e.parts,n=!0;return e.setLit=r=>{n=r,t.lit.scale.setScalar(r?1:1e-4),t.dark.scale.setScalar(r?1e-4:1)},e.tick=r=>{n||t.dark.scale.setScalar(Math.max(1e-4,rt((Math.sin(r*xt*1.25)+.55)*2)))},e.setLit(!0),i}function qm(i=15.5,e=.2){return it(Qe("landmark.respawn",{r:i,y:e}))}var{sin:de,cos:Yt,PI:Ks,min:ph,max:$n,abs:Xm,asin:Ym,exp:Zm}=Math,Ke=Ks*2,Pe=i=>{let e=ph(1,$n(0,i));return e*e*(3-2*e)},Fe=(i,e,t,n)=>Pe((i-e)/(t-e))*(1-Pe((i-t)/(n-t))),mh=(i,e,t)=>i+(e-i)*t;function Km(i){for(let e in i){let t=i[e];t.position.copy(t.userData.p0),t.rotation.copy(t.userData.r0),t.scale.set(1,1,1)}}var Jm=(i,e)=>{if(i-=Math.floor(i),i<e)return[1-2*i/e,0];let t=(i-e)/(1-e);return[-1+2*t*t*(3-2*t),de(t*Ks)]},Xt={walk:{off:[.25,.75,0,.5],duty:.68},amble:{off:[.1,.6,0,.5],duty:.62},trot:{off:[0,.5,.5,0],duty:.5},gallop:{off:[.52,.62,0,.1],duty:.3}},Er={dog:{trot:[Xt.trot,.5,1.25,2.6],run:[Xt.gallop,.82,1.5,3.1],leg:.8},buffalo:{walk:[Xt.trot,.34,.8,1.25],charge:[Xt.gallop,.62,1.3,2.3],leg:.9},boar:{walk:[Xt.trot,.4,.9,1.7],charge:[Xt.gallop,.66,1.3,2.8],leg:.9},elephant:{walk:[Xt.walk,.3,.5,.5],charge:[Xt.walk,.4,.7,.95],leg:.92},bear:{walk:[Xt.amble,.42,.85,.62],charge:[Xt.gallop,.6,1.2,1.5],leg:.95}},Ko=[["armL","foreL"],["armR","foreR"],["thighL","shinL"],["thighR","shinR"]],O=(i,e=0,t=0,n=0)=>{i.rotation.x+=e,i.rotation.y+=t,i.rotation.z+=n},ue=(i,e,t,n=0)=>{let r=e>1;i[Ko[e][0]].rotation.x+=-t-n*(r?.5:.55),i[Ko[e][1]].rotation.x+=n*(r?1.15:1.3)};function ei(i,[e,t,n],r,s=1){let a=de(t);for(let o=0;o<4;o++){let[l,c]=Jm(r+e.off[o],e.duty);ue(i,o,s*Ym(l*a),s*c*n)}}var Ot=(i,e,t=e)=>{for(let n=0;n<4;n++)i[Ko[n][0]].rotation.x-=n>1?t:e},Ys=i=>1-.5*(Yt(.55*i)+Yt(.75*i));function Ar(i,e,t,n=1,r=1){ue(i,0,0,e*n),ue(i,1,0,e*n),ue(i,2,0,e*r),ue(i,3,0,e*r),i.hips.position.y-=t*Ys(e*(n+r)/2)}var lt=(i,e,t)=>{O(i.tail,e,0,t),i.tail2&&O(i.tail2,e*.5,0,t*1.4)};function Js(i,e,t,n,r=1){let s=i.hips.userData.p0.y,a=n.wide??s*.3,o=n.side??1,l=Pe(e/t),c=$n(0,e-t),h=o*(1.5*l*l-.07*Xm(de(c*10))*Zm(-c*7));i.hips.rotation.z+=h,i.hips.position.y+=a+(s-a)*Yt(h)-s,i.hips.position.x-=o*s*.35*l,i.hips.rotation.y+=o*.2*l;let u=Pe(e/t*1.6)*r;ue(i,0,.25*u,.7*u),ue(i,1,-.1*u,.35*u),ue(i,2,-.2*u,.5*u),ue(i,3,.15*u,.8*u),O(i.neck,.25*l,o*.45*Pe(e/t-.25),0),O(i.head,.2*l,o*.3*Pe(e/t-.4),-o*.3*l),lt(i,-.3*l,0)}function Zs(i,e,t){if(!e)return;let n=t.side??1,r=i.hips.userData.p0.y;i.hips.position.y-=r*.05*e,O(i.hips,0,0,n*.06*e),O(i.chest,-.05*e,-n*.1*e,0),O(i.neck,-.22*e,-n*.3*e,0),O(i.head,-.15*e,-n*.2*e,n*.2*e)}function Qm(i,e,t,n){let r=i.hips.userData.p0.y,s=Er.dog,a=r*s.leg;if(t==="stand"){let o=de(e*2.2);Ar(i,.2,a),O(i.neck,.3+.04*o,.25*de(e*1.1)),O(i.head,-.1,.2*de(e*1.1+.5)),lt(i,.15,.1*de(e*2.2))}if(t==="trot"){let o=n.phase??e*s.trot[3],l=de(o*Ke),c=Yt(o*Ke*2);ei(i,s.trot,o),Ar(i,.42,a),i.hips.position.y+=r*.025*c,O(i.hips,.05,.07*l,.05*l),O(i.chest,.1,-.14*l,0),O(i.neck,.62+.05*c,.12*l),O(i.head,-.34,0,-.08*l),lt(i,.3,.28*l)}if(t==="run"){let o=n.phase??e*s.run[3],l=de(o*Ke),c=Yt(o*Ke);ei(i,s.run,o),Ar(i,.3,a),i.hips.position.y+=r*(.1*l),O(i.hips,-.16*c,0,0),O(i.chest,.3*c+.05,0,0),Ot(i,.14*c+.05,-.16*c),O(i.neck,.4-.2*c),O(i.head,-.25+.1*c),lt(i,1.1+.25*c,0)}if(t==="pounce"){let o=Fe(e,0,.2,.34),l=Fe(e,.2,.45,.72),c=Pe((e-.22)/.46),h=Fe(e,.62,.74,.9),u=de(ph(1,$n(0,(e-.22)/.46))*Ks);Ar(i,.9*o+.5*h,a,1,1-.5*h),i.hips.position.y+=r*1.15*u*(e>.22?1:0);let f=l*mh(-.55,.5,c)+.1*o;O(i.hips,f,0,0),ue(i,0,1.15*l-f*.3,.25*l),ue(i,1,1*l-f*.3,.15*l),ue(i,2,-1.05*l*(1-.5*c),.1),ue(i,3,-.9*l*(1-.5*c),.1),O(i.neck,.45*o-.35*l+.3*h),O(i.head,-.2*o+.3*l),i.jaw&&O(i.jaw,.5*l),lt(i,1.3*l+.2,0)}if(t==="die"){let o=Pe(e/.7);Js(i,e,.7,n),i.hips.position.z+=r*.5*o*(2-o),O(i.hips,0,(n.side??1)*.5*o,0)}}function jm(i,e,t,n,r){let s=i.hips.userData.p0.y,a=Er[e],o=s*a.leg,l=e==="boar",c=l?.32:.62;if(n==="stand"){let h=de(t*1.6);i.hips.position.y+=s*.008*h,O(i.neck,.12+.03*h,.12*de(t*.8)),lt(i,0,.35*de(t*2.4))}if(n==="walk"){let h=r.phase??t*a.walk[3],u=de(h*Ke),f=Yt(h*Ke*2);ei(i,a.walk,h),i.hips.position.y+=s*(.018*f-.02),O(i.hips,0,.04*u,.03*u),O(i.chest,0,-.07*u,0),O(i.neck,.22+.06*f,.05*u),O(i.head,.08,0,0),lt(i,.1,.4*de(h*Ke+1))}if(n==="paw"){let h=r.k??Pe(t/.45)*(.62+.38*Pe(t/1.6)),u=1.3*t+.55*t*t,f=u-Math.floor(u),d=f<.45?Pe(f/.45):1-Pe((f-.45)/.55),p=Fe(f,.45,.72,1),m=(r.side??1)>0?1:0,v=de(u*Ke);i.hips.position.z-=s*.2*h,i.hips.position.y-=o*Ys(.7*h),O(i.chest,.14*h,0,.03*v*h),Ot(i,.14*h,0),ue(i,2,.3*h,.7*h),ue(i,3,.24*h,.7*h),ue(i,1-m,.45*h,0),ue(i,m,mh(.8,-.5,d)*h,(.3+p)*h),O(i.neck,(c+.28)*h+.07*v*h,.08*de(u*Ks)*h,0),O(i.head,(l?.25:.4)*h+.05*v*h,0,0),lt(i,1.7*h,.5*de(t*13)*h)}if(n==="charge"){let h=r.phase??t*a.charge[3],u=de(h*Ke),f=Yt(h*Ke);ei(i,a.charge,h),i.hips.position.y+=s*(.06*u-.04),O(i.hips,-.1*f+.04,0,0),O(i.chest,.16*f+.05,0,0),Ot(i,.06*f+.09,-.1*f+.04),O(i.neck,c+.08-.14*f,0,0),O(i.head,(l?.2:.38)+.06*f,0,0),lt(i,1.5+.2*f,.1*u)}if(n==="halt"){let h=Fe(t,-.1,.12,.75),u=Pe((t-.5)/.5),f=de(t*14)*u,d=.5+.5*de(t*14-.6);i.hips.position.y-=s*(.13*h+.03*u-.012*f),i.hips.position.z-=s*.1*h,O(i.hips,-.2*h+.05*u,0,0),Ot(i,-.2*h+.05*u),ue(i,0,.5*h+.1*u,0),ue(i,1,.42*h+.04*u,0),ue(i,2,.5*h,.55*h),ue(i,3,.4*h,.5*h);for(let[p,m]of[["L",-1],["R",1]])O(i["arm"+p],0,0,m*.1*u),O(i["thigh"+p],0,0,m*.06*u);i.chest.scale.x=1+.06*f,O(i.chest,.03*f,0,0),O(i.neck,-.3*h+(c+.2)*u+.05*f,0,0),O(i.head,.25*u+.06*d*u,0,0),lt(i,.1,.15*de(t*2)*u)}n==="die"&&Js(i,t,.9,r)}var Qn=(i,e,t=e,n=t,r=n,s=0)=>{O(i.trunk1,e,0,s),O(i.trunk2,t,0,s),O(i.trunk3,n,0,s*1.3),O(i.trunk4,r,0,s*1.5)},jn=(i,e,t=0)=>{O(i.earL,0,1.15*e+t,0),O(i.earR,0,-1.15*e-t,0)};function $m(i,e,t,n){let r=i.hips.userData.p0.y,s=Er.elephant,a=r*s.leg,o=(l,c,h)=>{let u=de(c*Ke),f=Yt(c*Ke*2);return ei(i,l,c),i.hips.position.y+=r*(.012*f-.012),O(i.hips,0,.03*u,.035*u*h),O(i.chest,0,-.05*u,-.02*u),O(i.neck,.04*f,.05*u,0),O(i.head,.05*f*h,0,-.04*u),lt(i,.05,.3*de(c*Ke+1)),[u,f]};if(t==="stand"){let l=de(e*1.1);i.hips.position.y+=r*.004*l,O(i.head,.03*l,.06*de(e*.5)),Qn(i,.05*l,.08*l,.1,.1,.06*de(e*.7)),jn(i,.06,.1*$n(0,de(e*1.7))),lt(i,0,.25*de(e*1.3))}if(t==="walk"){let l=n.phase??e*s.walk[3],[c,h]=o(s.walk,l,1);Qn(i,.06*h,.1*h+.05,.12*h,.1,.1*c),jn(i,.08,.14*$n(0,de(l*Ke*2+1)))}if(t==="charge"){let l=n.phase??e*s.charge[3],[c,h]=o(s.charge,l,1.6);O(i.neck,-.12,0,0),O(i.head,-.1,0,0),Qn(i,-.5,-.9,-1.1+.1*h,-1.2,.06*c),jn(i,.95,.08*h),lt(i,1.2,0)}if(t==="ram"){let l=n.side??1,c=Fe(e,0,.55,.8),h=Fe(e,.68,.86,1.7),u=Fe(e,.6,.9,1.7);i.hips.position.z+=r*(-.08*c+.16*u),i.hips.position.y-=r*.04*c,O(i.hips,.05*c-.05*h,0,0),Ot(i,.05*c-.05*h),ue(i,0,-.16*c+.2*u,.3*Fe(e,.55,.7,.86)),ue(i,1,-.1*c+.12*u,0),ue(i,2,.1*c-.14*u,0),ue(i,3,.1*c-.14*u,0),O(i.neck,.34*c-.38*h,l*(.3*c-.42*h),0),O(i.head,.4*c-.5*h,l*(.2*c-.3*h),l*.15*h),Qn(i,-.3*c-.5*h,-.7*c-.9*h,-.9*(c+h),-1*(c+h)),jn(i,.5*c+.9*h),lt(i,.9*h,0)}if(t==="rage"||t==="rear"){let l=t==="rear",c=l?Pe(e/.9):Fe(e,0,.9,1.5),h=l?Pe(e/.7):Fe(e,0,.7,2.6),u=l?0:Fe(e,1.42,1.56,2.1),f=de(e*17)*.03*h;i.hips.position.y-=r*(.05*c+.05*u),O(i.hips,-.36*c+.05*u,0,0),Ot(i,0,-.36*c+.05*u),Ar(i,0,a),ue(i,2,.12*c,.3*c+.25*u),ue(i,3,.12*c,.3*c+.25*u),ue(i,0,.5*c,.9*c),ue(i,1,.3*c,.6*c),O(i.neck,-.25*h,0,0),O(i.head,-.3*h+f,0,0),Qn(i,-.75*h,-.95*h+f,-.7*h,-.35*h+2*f),jn(i,h,f*2),lt(i,1.3*h,.2*de(e*9)*h)}if(t==="hurt"){let l=Fe(e,-.05,.1,.55);Zs(i,l,n),jn(i,.7*l),Qn(i,-.3*l,-.5*l,-.5*l,-.4*l)}if(t==="die"){let l=Fe(e,0,1,9),c=$n(0,e-1.1);ue(i,0,.1*l,1.1*l*(1-Pe(c/1.2))),ue(i,1,0,1.25*l*(1-Pe(c/1.2))),O(i.hips,.2*l*(1-Pe(c/1.2)),0,0),Ot(i,0,.2*l*(1-Pe(c/1.2))),i.hips.position.y-=r*.1*l*(1-Pe(c/1.2)),Js(i,c,1.5,n,.6);let h=Pe(c/1.5);Qn(i,.15*l-.4*h,.2*l,.3*h,.4*h,-(n.side??1)*.25*h),jn(i,.3*l*(1-h)),O(i.head,.25*l,0,0)}t!=="hurt"&&Zs(i,n.flinch??0,n)}function e0(i,e,t,n){let r=i.hips.userData.p0.y,s=Er.bear,a=r*s.leg;if(t==="stand"){let o=de(e*1.3);i.hips.position.y+=r*.006*o,O(i.neck,.2+.03*o,.3*de(e*.55),0),O(i.head,.1,.15*de(e*.55+.6),0)}if(t==="walk"){let o=n.phase??e*s.walk[3],l=de(o*Ke),c=Yt(o*Ke*2);ei(i,s.walk,o),i.hips.position.y+=r*(.02*c-.03),O(i.hips,.02,.06*l,.07*l),O(i.chest,.03,-.1*l,-.09*l),O(i.neck,.38+.05*c,.16*l,0),O(i.head,.1,.1*l,-.06*l),O(i.armL,0,-.18,0),O(i.armR,0,.18,0)}if(t==="charge"){let o=n.phase??e*s.charge[3],l=de(o*Ke),c=Yt(o*Ke);ei(i,s.charge,o),i.hips.position.y+=r*(.07*l-.04),O(i.hips,-.14*c,0,0),O(i.chest,.24*c+.05,0,0),Ot(i,.1*c+.05,-.14*c),O(i.neck,.12-.16*c,0,0),O(i.head,-.1,0,0),O(i.jaw,.35,0,0)}if(t==="ram"){let o=n.side??1,l=o>0?1:0,c=o>0?"R":"L",h=Fe(e,0,.55,.8),u=Fe(e,.68,.86,1.6),f=Fe(e,.6,.9,1.6),d=Fe(e,0,.6,1.3);i.hips.position.z+=r*.14*f,O(i.hips,-.42*d,o*(.25*h-.3*u),0),Ot(i,0,-.42*d),ue(i,2,0,.35*d),ue(i,3,0,.35*d),i.hips.position.y-=a*Ys(.35*d),ue(i,l,.9*h-.5*u+.5*d,.6*h),O(i["arm"+c],0,0,o*(.7*h-.5*u)),ue(i,1-l,.45*d,.5*d),O(i.neck,-.2*h+.3*u,-o*(.3*h-.5*u),0),O(i.head,-.2*h+.25*u,-o*(.2*h-.35*u),0),O(i.jaw,.55*(h+u),0,0)}if(t==="rage"||t==="rear"){let o=t==="rear",l=o?Pe(e/.8):Fe(e,0,.8,1.95),c=o?0:Fe(e,1.86,2,2.5),h=o?Pe((e-.5)/.4):Fe(e,.55,.9,1.7),u=de(e*19)*.025*h;O(i.hips,-1.18*l+.06*c,0,u),Ot(i,0,-1.18*l+.06*c),ue(i,2,-.1*l,.5*l+.2*c),ue(i,3,.12*l,.4*l+.2*c),i.hips.position.y-=a*(Ys(.45*l)+.1*c)-r*.1*l,i.hips.position.z-=r*.15*l,O(i.chest,-.12*l,0,0);for(let[f,d,p]of[["L",-1,0],["R",1,1]])ue(i,p,(.75+.25*h)*l,(.7-.3*h)*l+.3*c),O(i["arm"+f],0,0,d*(.45+.45*h)*l);O(i.neck,.5*l-.5*h,0,0),O(i.head,.45*l-.45*h+u,0,0),O(i.jaw,.75*h+.2*c,0,0)}if(t==="hurt"){let o=Fe(e,-.05,.1,.55);Zs(i,o,n),O(i.jaw,.5*o,0,0)}if(t==="die"){let o=Fe(e,0,.8,9),l=$n(0,e-.9),c=1-Pe(l/1.1);ue(i,0,.2*o,1.2*o*c),ue(i,1,0,1.3*o*c),O(i.hips,.22*o*c,0,0),Ot(i,0,.22*o*c),i.hips.position.y-=r*.12*o*c,O(i.neck,.3*o,0,0),O(i.jaw,.4*o,0,0),Js(i,l,1.3,n,.6)}t!=="hurt"&&Zs(i,n.flinch??0,n)}function Qs(i,e,t,n="stand",r={}){Km(i),e==="dog"?Qm(i,t,n,r):e==="elephant"?$m(i,t,n,r):e==="bear"?e0(i,t,n,r):jm(i,e,t,n,r)}var dh=(i,e,t)=>{let n=Er[i][e];return n?2*t*de(n[1])/n[0].duty:0};function gh(i){let e=i.userData,t=e.parts,n=e.at.kind,r=t.hips.userData.p0.y+t.chest.userData.p0.y+t.armL.userData.p0.y;return e.pose=(s,a="walk",o={})=>Qs(t,n,s,a,{wide:e.at.wide,...o}),e.stride={walk:dh(n,"walk",r),charge:dh(n,"charge",r)},e.pose(0,"stand"),i}var ct=(i,e,t)=>new M(i,e,t),xh=Math.PI*2,vh=["hips","chest","neck","head","tail","tail2","armL","foreL","armR","foreR","thighL","shinL","thighR","shinR"],t0=[-1,0,1,2,0,4,1,6,1,8,0,10,0,12],Jo=i=>{let e=vh.indexOf(i);if(e<0)throw new Error("no bone "+i);return e},Qo=class{constructor(){this.p=[],this.n=[],this.c=[],this.b=[],this.i=[]}add(e,t,n,r,s){let a=new Z(n),[o,l,c]=Array.isArray(r)?[Jo(r[0]),Jo(r[1]),r[2]]:[Jo(r),0,0];return this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.c.push(a.r,a.g,a.b),this.b.push(o,l,c,s),this.p.length/3-1}tube(e,t,{turn:n=0,cap:r=0,skip:s=[]}={}){let a=e.map(g=>ct(...g.at)),o=[],l=[],c=null;e.forEach((g,y)=>{let b=a[Math.min(y+1,a.length-1)].clone().sub(a[Math.max(y-1,0)]).normalize();c=c?c.clone().addScaledVector(b,-c.dot(b)).normalize():(Math.abs(b.y)>.8?ct(0,0,1):ct(0,1,0)).cross(b).normalize();let x=b.clone().cross(c);for(let S=0;S<t;S++){let T=(S+n)/t*xh;o.push(a[y].clone().addScaledVector(c,Math.cos(T)*g.r[0]).addScaledVector(x,Math.sin(T)*g.r[1]))}});for(let g=0;g+1<e.length;g++)for(let y=0;y<t;y++){if(s.includes(y))continue;let b=g*t+y,x=g*t+(y+1)%t,S=x+t,T=b+t;l.push([b,x,T],[x,S,T])}this.end=o.slice(-t);let h=(e.length-1)*t;if(r&1)for(let g=1;g+1<t;g++)l.push([h,h+g,h+g+1]);if(r&2)for(let g=1;g+1<t;g++)l.push([0,g+1,g]);let u=ct(),f=ct(),d=l.filter(([g,y,b])=>u.subVectors(o[y],o[g]).cross(f.subVectors(o[b],o[g])).lengthSq()>1e-12);l.length=0,l.push(...d);let p=o.map(()=>ct(0,0,0));for(let[g,y,b]of l)u.subVectors(o[y],o[g]).cross(f.subVectors(o[b],o[g])),p[g].add(u),p[y].add(u),p[b].add(u);let m=Array.from({length:t},(g,y)=>Math.sin((y+n)/t*xh)).reduce((g,y,b,x)=>y<x[g]?b:g,0),v=o.map((g,y)=>{let b=e[Math.floor(y/t)];return this.add(g,p[y].lengthSq()?p[y].normalize():ct(0,1,0),b.under&&y%t===m?b.under:b.col,b.bone,b.code??0)});for(let g of l)this.i.push(...g.map(y=>v[y]));return this}flat(e,t,n,r,s,a=0,o=!0){let l=ct().subVectors(ct(...t),ct(...e)).cross(ct().subVectors(ct(...n),ct(...e))).normalize(),c=[e,t,n].map(h=>this.add(ct(...h),l,s,r,a));if(this.i.push(...c),o){let h=l.clone().negate(),u=[e,n,t].map(f=>this.add(ct(...f),h,s,r,a));this.i.push(...u)}return this}quad(e,t,n,r,s,a,o){return this.flat(e,t,n,s,a,o,!1),this.flat(e,n,r,s,a,o,!1)}stump(){let[e,t,n]=this.end,r=t.clone().sub(e).cross(n.clone().sub(e)).normalize(),s=[e,t,n].map(a=>a.clone().addScaledVector(r,.004).toArray());return this.flat(...s,"tail",Ce.beastCut,0,!1)}slab(e,t,[n,r,s],a,o){let l=n/2,c=e+s/2,h=e-s/2,u=t-l/a*o-.03,f=t+r,d=Ce.slabBlack,p=this.p.length,m=.72,v=[0,t+.016,e+.15],g=[0,t+.016,e-.3];for(let T of[1,-1])this.flat(...T>0?[v,[m*a+.014,t-m*o+.014,e-.04],g]:[g,[-m*a-.014,t-m*o+.014,e-.04],v],"chest",Ce.beastCut,0,!1);this.quad([-l,u,c],[l,u,c],[l,f,c],[-l,f,c],"chest",d,0).quad([l,u,h],[-l,u,h],[-l,f,h],[l,f,h],"chest",d,0).quad([l,u,c],[l,u,h],[l,f,h],[l,f,c],"chest",d,0).quad([-l,u,h],[-l,u,c],[-l,f,c],[-l,f,h],"chest",d,0),this.quad([-l,f,c],[l,f,c],[l,f,h],[-l,f,h],"chest",Ce.slabTop,0);let y=n/16,b=t+r*.42,x=t+r*.96,S=new Z(Ce.logosRed).multiplyScalar(.8/6);this.flat([-y,x,c+.004],[0,b,c+.004],[y,x,c+.004],"chest",S,9,!1).flat([y,x,h-.004],[0,b,h-.004],[-y,x,h-.004],"chest",S,9,!1);for(let T=p+18;T<this.p.length;T+=3)this.p[T+2]-=(this.p[T+1]-t)*.14;return this}};function js(i,e){let t=new Qo,n=i.L/2,r=-i.L/2,s=i.hS-i.d,a=(i.hS+i.hH)/2-.015,o=n+.1+i.neck*Math.cos(i.up),l=i.hS-i.d*.45+i.neck*Math.sin(i.up),[c,h,u,f]=i.head,d=i.hH-i.d*.7,p={hips:[0,i.hH-i.d*.6,r+.04],chest:[0,s,n-.1],neck:[0,i.hS-i.d*.55,n+.08],head:[0,l,o-.02],tail:[0,i.hH-i.d*.3,r-.13],tail2:null};t.tube([{at:[0,i.hH-i.d*.42,r-.17],r:[0,0],bone:"hips",col:e.fur,under:e.under,code:1},{at:[0,i.hH-i.d*.62,r],r:[i.w*.95,i.d*.62],bone:"hips",col:e.fur,under:e.under,code:1},{at:[0,a-i.waist[1],-i.L*.08],r:i.waist,bone:["hips","chest",.5],col:e.fur,under:e.under,code:2},{at:[0,s,n-.06],r:[i.w,i.d],bone:"chest",col:e.fur,under:e.under,code:3},{at:[0,i.hS-i.d*.62,n+.13],r:[i.w*.5,i.d*.62],bone:["chest","neck",.5],col:e.fur,under:e.chest??e.under,code:4},{at:[0,l,o],r:[h*.62,u*.95],bone:["neck","head",.5],col:e.fur,under:e.chest??e.under,code:4}],4),t.tube([{at:[0,l+.01,o-.05],r:[h,u],bone:"head",col:e.fur,code:4},{at:[0,l,o+c*.42],r:[h*.95,u*.95],bone:"head",col:e.face??e.fur},{at:[0,l-u*.5,o+c],r:[f,f*.9],bone:"head",col:e.nose??e.face??e.fur}],4,{cap:1});for(let g of[-1,1]){let y=g<0?"L":"R",b=g<0?1.5:0,x=g*i.w*.8,S=g*i.w*.74,T=i.leg;p["arm"+y]=[x,s-i.d*.2,n-.02],p["fore"+y]=[x,i.knee,n-.03];let E=i.hock+(d-i.hock)*.5,w=r+.15*i.hH,C=r-.25*i.hH,I=r-.13*i.hH;p["thigh"+y]=[S,d,r+.03],p["shin"+y]=[S,E,w],t.tube([{at:[x,s-i.d*.15,n-.02],r:[T*1.3,T*1.8],bone:"arm"+y,col:e.fur,code:3},{at:[x,i.knee,n-.03],r:[T*.95,T*1.1],bone:["arm"+y,"fore"+y,.5],col:e.legs},{at:[x,.035,n+.04],r:[T*.75,T*1.05],bone:"fore"+y,col:e.legs}],3,{turn:b,skip:[1]}),t.tube([{at:[S,d,r+.04],r:[T*1.6,T*2.9],bone:"thigh"+y,col:e.fur,code:1},{at:[S,E,w],r:[T*1.25,T*1.7],bone:["thigh"+y,"shin"+y,.4],col:e.fur,code:1},{at:[S,i.hock*.8,C],r:[T*.8,T*.85],bone:"shin"+y,col:e.legs},{at:[S,.035,I],r:[T*.9,T*1.3],bone:"shin"+y,col:e.legs}],3,{turn:b,skip:[1]});let R=i.ear,D=g*h,P=l+u*.75,N=o+.02;R[0]==="lop"?t.flat([D*.5,P+u*.25,N+.05],[D*.95,P,N-.03],[D*1.35,P-R[1],N+.06],"head",e.ear??e.fur,0,!1):t.flat([D*.25,P+u*.2,N+.06],[D*1,P-u*.2,N-.02],[D*(R[0]==="round"?.95:1.05),P+R[1],N-.02],"head",e.ear??e.fur,0,!1),t.flat([D*.62,l+u*.62,o+c*.46],[D*.95,l+u*.34,o+c*.42],[D*.76,l+u*.42,o+c*.56],"head",e.eye,0,!1)}let m=i.tail.map(([g,y,b])=>[g,y,b]),v=1;return p.tail2=[0,m[v][0],r+m[v][1]],t.tube(m.map(([g,y,b],x)=>({at:[0,g,r+y],r:[b,b],bone:"tail",col:e.tailCol??e.fur,code:x<v?1:5})),3,{turn:.25}),t.stump(),t.slab(n-.02,i.hS,i.slab,i.w,i.d),{...t,at:p,tris:t.i.length/3}}function $s(i,e){let t=e==="tokyo",n={fur:i.furA,under:i.underA,legs:i.underA,eye:i.eye},r={fur:i.furB,under:i.underB,legs:i.underB,eye:i.eye},s=t?[["野犬",js({L:.7,hS:.8,hH:.78,w:.25,d:.2,waist:[.115,.12],neck:.2,up:.5,head:[.38,.18,.11,.075],leg:.065,knee:.4,hock:.36,ear:["prick",.17],tail:[[.74,-.12,.07],[.93,-.24,.075]],slab:[.27,.5,.13]},{...n,chest:i.underA,tailCol:i.underA})],["狐",js({L:.56,hS:.5,hH:.5,w:.185,d:.12,waist:[.085,.085],neck:.2,up:.55,head:[.32,.14,.08,.04],leg:.045,knee:.26,hock:.24,ear:["prick",.22],tail:[[.45,-.1,.05],[.38,-.62,.17]],slab:[.22,.44,.11]},{...r,chest:i.markB,ear:i.underB})]]:[["野狗",js({L:.8,hS:.86,hH:.84,w:.25,d:.215,waist:[.11,.105],neck:.22,up:.35,head:[.42,.175,.105,.08],leg:.065,knee:.44,hock:.4,ear:["lop",.15],tail:[[.76,-.13,.06],[.6,-.36,.05]],slab:[.27,.5,.13]},n)],["貉",js({L:.5,hS:.47,hH:.47,w:.25,d:.17,waist:[.2,.16],neck:.12,up:.3,head:[.26,.17,.095,.055],leg:.055,knee:.2,hock:.18,ear:["round",.09],tail:[[.4,-.1,.1],[.3,-.4,.14]],slab:[.27,.42,.13]},{...r,face:i.markB,nose:i.markB,tailCol:i.furB})]];for(let[,a]of s){for(let o=0;o<a.p.length;o++)a.p[o]*=i.size;for(let o in a.at)a.at[o]=a.at[o].map(l=>l*i.size)}return{kinds:s.map(([a,o])=>({name:a,...o})),bones:vh,parent:t0,mange:i.mange,bare:i.skin,size:i.size}}function yh(i){let e={},t=0;for(let[n,r,s,a,o,l]of i)e[n]={row:t,n:s,dur:a,loop:o,state:r,o:l??{}},t+=s+(o?1:0);return[e,t]}var[QS,jS]=yh([["stand","stand",12,5.712,!0,{time:1}],["trot","trot",16,1/2.6,!0],["run","run",12,1/3.1,!0],["pounce","pounce",14,.9,!1],["dieL","die",12,1,!1,{side:1}],["dieR","die",12,1,!1,{side:-1}]]),[$S,e_]=yh([["stand","stand",24,7.854,!0,{time:1}],["walk","walk",16,1,!0],["paw","paw",44,2,!1],["charge","charge",12,1,!0],["halt","halt",48,3,!1],["dieL","die",14,1.3,!1,{side:1}],["dieR","die",14,1.3,!1,{side:-1}]]);var n0=`
attribute vec4 aB,iAt,iAn;attribute float aV;uniform highp sampler2D tPose;uniform float uRows;vec3 bP,bN;
float bh(float n){return fract(sin(n*91.7)*43758.5453);}
mat4 bM(float b,int y){int x=int(b+.5)*3;vec4 r0=texelFetch(tPose,ivec2(x,y),0),r1=texelFetch(tPose,ivec2(x+1,y),0),r2=texelFetch(tPose,ivec2(x+2,y),0);return mat4(r0.x,r1.x,r2.x,0.,r0.y,r1.y,r2.y,0.,r0.z,r1.z,r2.z,0.,r0.w,r1.w,r2.w,1.);}
bool beastAt(float v){
  if(abs(v-iAn.y)>.5||iAn.w<=0.){bP=vec3(0.,-9e3,0.);bN=vec3(0.,1.,0.);return false;}                 // the other kind of the pair, or an empty slot
  float row=iAn.x+iAn.y*uRows;int y=int(row);float f=row-float(y);
  mat4 m=(bM(aB.x,y)*(1.-aB.z)+bM(aB.y,y)*aB.z)*(1.-f)+(bM(aB.x,y+1)*(1.-aB.z)+bM(aB.y,y+1)*aB.z)*f;
  vec3 p=(m*vec4(position,1.)).xyz*iAn.w,n=normalize(mat3(m)*normal);float c=cos(iAt.w),s=sin(iAt.w);
  p.xz=vec2(p.x*c+p.z*s,p.z*c-p.x*s);n.xz=vec2(n.x*c+n.z*s,n.z*c-n.x*s);bP=p+iAt.xyz;bN=n;return true;
}`,t_=n0+`
uniform vec3 uBare;uniform float uMange;vec3 bC;float bEye;
void beast(){
  bEye=0.;bC=vec3(0.);if(!beastAt(aV))return;bEye=step(8.5,aB.w);
  bC=color*(bEye>.5?1.:mix(.78,1.12,bh(iAn.z*3.1)));if(aB.w>.5&&aB.w<8.5&&bh(iAn.z*7.3+aB.w)<uMange)bC=uBare*mix(.8,1.25,bh(iAn.z+aB.w));   // each one has lost its coat in different places
}`;function i0(i,e,t){i.onBeforeCompile(e,t);let n=e.vertexShader.indexOf("if(aS.z>1.){float e=");n>=0&&(e.vertexShader=e.vertexShader.slice(0,n)+e.vertexShader.slice(e.vertexShader.indexOf(`
`,n)));let r="float rimF=pow(clamp(1.-abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);";if(!e.fragmentShader.includes(r))throw new Error("beast shader: the rim light of the game kit has changed");e.fragmentShader=e.fragmentShader.replace(r,r+"rimF*=step(vS.y,.01);");let s="diffuseColor.rgb*=mix(.55,1.3,nA)*mix(.75,1.2,nB);",a=e.fragmentShader;if(!a.includes(s))throw new Error("beast shader: the flesh of the game kit has changed");if(e.fragmentShader=a.replace(s,"float grown=step(vS.y,.01);diffuseColor.rgb*=mix(.84,1.12,nA);if(grown<.5)diffuseColor.rgb=vColor.rgb;").replace("fbm(vOP*1.5+9.))*.55","fbm(vOP*1.5+9.))*0.").replace("*3.*smoothstep(1.,.4,vS.w)","*.7*smoothstep(1.,.4,vS.w)").replace("clamp(vS.x*(.55+.8*nB),.05,1.)","(vS.y>.01?vS.x:clamp(vS.x*(.7+.5*nB),.05,1.))"),!e.fragmentShader.includes("*.7*smoothstep")||!e.fragmentShader.includes("(vS.y>.01?vS.x"))throw new Error("beast shader: the flesh of the game kit has changed")}var jo=null;function r0(i){if(jo)return jo;let e=jo=new tt({vertexColors:!0,roughness:1,metalness:1,flatShading:!0});return e.onBeforeCompile=(t,n)=>i0(i,t,n),e.customProgramCacheKey=()=>"kit-beast",e}function bh(i,e){return i.userData.body.material=r0(e),gh(i)}var Tr={leg:0,torso:1,head:2,arm:3,card:4,stump:1.2},Rr={skin:0,top:1,legs:2,raw:4,hair:5,sleeve:6},ti=class{constructor(){this.p=[],this.n=[],this.c=[],this.l=[],this.i=[]}loft(e,t,n,r,s,a,{cap:o=!1,turn:l=0,skip:c=[],peak:h=null,warp:u=null}={}){let f=[],d=[],p=this.p.length/3;for(let[y,b,x,S=0,T=0]of a)for(let E=0;E<s;E++){let w=(E+l)/s*Math.PI*2;f.push(T+Math.sin(w)*b,y,S+Math.cos(w)*x)}for(let y=0;y+1<a.length;y++)for(let b=0;b<s;b++){if(c.includes(b))continue;let x=y*s+b,S=y*s+(b+1)%s;d.push(x,S,x+s,S,S+s,x+s)}let m=(a.length-1)*s;if(o)for(let y=1;y+1<s;y++)d.push(m,m+y,m+y+1);if(h){let y=a[a.length-1];f.push(y[4]??0,h[0],(y[3]??0)+h[1]);for(let b=0;b<s;b++)d.push(m+b,m+(b+1)%s,m+s)}u?.(f);let v=new _e;v.setAttribute("position",new te(f,3)),v.setIndex(d),v.computeVertexNormals();let g=new Z(r);if(a.forEach(y=>{for(let b=0;b<s;b++)this.c.push(g.r,g.g,g.b),this.l.push(Tr[e],t,y[5]??0,Rr[y[6]??n])}),h){let y=a[a.length-1];this.c.push(g.r,g.g,g.b),this.l.push(Tr[e],t,y[5]??0,Rr[y[6]??n])}this.p.push(...f),this.n.push(...v.attributes.normal.array),this.i.push(...d.map(y=>y+p))}spike(e,t,n,r,[s,a,o,l],[c,h,u,f],d=0){let p=[],m=this.p.length/3,v=new Z(r);for(let b=0;b<3;b++){let x=(b+d)/3*Math.PI*2;p.push(s+Math.sin(x)*l,a,o+Math.cos(x)*l)}p.push(c,h,u);let g=[3,1,0,3,2,1,3,0,2],y=new _e;y.setAttribute("position",new te(p,3)),y.setIndex(g),y.computeVertexNormals();for(let b=0;b<4;b++)this.c.push(v.r,v.g,v.b),this.l.push(Tr[e],t,b<3?0:1,Rr[b<3?n:f]);this.p.push(...p),this.n.push(...y.attributes.normal.array),this.i.push(...g.map(b=>b+m))}box(e,t,n,r,[s,a,o],[l,c,h],u,f){let d=new Z(r),p={X:[1,0,0],x:[-1,0,0],Y:[0,1,0],y:[0,-1,0],Z:[0,0,1],z:[0,0,-1]};for(let m of f){let v=new M(...p[m]),g=new M(...Math.abs(v.y)?[1,0,0]:[0,1,0]),y=v.clone().cross(g),b=this.p.length/3;for(let[x,S]of[[-1,-1],[1,-1],[1,1],[-1,1]])this.p.push(s+(v.x+g.x*x+y.x*S)*l/2,a+(v.y+g.y*x+y.y*S)*c/2,o+(v.z+g.z*x+y.z*S)*h/2),this.n.push(v.x,v.y,v.z),this.c.push(d.r,d.g,d.b),this.l.push(Tr[e],t,u,Rr[n]);this.i.push(b,b+1,b+2,b,b+2,b+3)}}card(e){let t=this.p.length/3;e.forEach(([n,r,s])=>{for(let a of[-1,1])this.p.push(a*r,n,0),this.n.push(0,1,0),this.c.push(1,1,1),this.l.push(Tr.card,0,0,Rr[s])});for(let n=0;n+1<e.length;n++){let r=t+n*2;this.i.push(r,r+1,r+2,r+1,r+3,r+2)}}};var Bt="#ffffff";function s0(){let i=new ti;i.loft("torso",0,"top",Bt,4,[[.71,.25,.19],[.98,.24,.18],[1.24,.33,.24],[1.47,.37,.21,-.01]],{cap:!0,turn:.5}),i.loft("head",0,"skin",Bt,4,[[1.45,.1,.11,.03],[1.7,.18,.2,.045],[1.93,.11,.13,0,0,0,"hair"]],{cap:!0,turn:.5});for(let e of[-1,1])i.loft("arm",e,"sleeve",Bt,3,[[.6,.04,.09,0,e*.33,1,"skin"],[1.05,.066,.07,0,e*.33,.5,"skin"],[1.45,.1,.095,0,e*.31,0]]),i.loft("leg",e,"legs",Bt,3,[[.03,.08,.13,.06,e*.13,1],[.44,.1,.105,0,e*.13,.5],[.86,.095,.11,0,e*.095,0]]);return i}var Oi=[[1.54,.16,.175,-.05],[2.03,.195,.22,-.07]],Sh=(i,e)=>i.loft("leg",e,"legs",Bt,3,[[0,.08,.12,.03,e*.13,0],[.86,.14,.16,0,e*.12,0]],{skip:[e<0?0:2]});function a0(){let i=new ti;i.loft("torso",0,"top",Bt,4,[[.7,.32,.28],[1.4,.41,.29]],{turn:.5,peak:[1.52,-.05]}),i.loft("head",0,"skin",Bt,3,[Oi[0],[...Oi[1],0,0,"hair"]],{cap:!0});for(let e of[-1,1])i.spike("arm",e,"sleeve","#d8d8d8",[e*.3,1.4,0,.075],[e*.3,.62,0,"skin"],e>0?.75:2.25),Sh(i,e);return i}var o0=i=>{i[9]+=.057,i[10]-=.117,i[15]-=.057,i[16]-=.117,i[13]+=.06,i[14]+=.03};function l0(){let i=new ti;i.loft("stump",0,"top",Bt,3,[[.7,.33,.29],[1.48,.38,.33]],{cap:!0,turn:.5,warp:o0}),i.loft("head",0,"skin",Bt,3,[Oi[0],[...Oi[1],0,0,"hair"]],{cap:!0});for(let e of[-1,1])Sh(i,e);return i}function c0(){let i=new ti;return i.loft("torso",1,"top",Bt,3,[[0,.24,.2,0,0,1,"legs"],[1.48,.5,.27]],{cap:!0,turn:.5,warp:e=>{e[10]-=.06,e[16]-=.06,e[13]+=.06}}),i.loft("head",1,"skin",Bt,3,[Oi[0],[...Oi[1],0,0,"hair"]],{cap:!0}),i}function _h(){let i=new ti;return i.card([[0,.15,"legs"],[.8,.24,"top"],[1.45,.3,"top"],[1.92,.1,"skin"]]),i}function h0(){let i=_h(),e=t=>i.p.slice(t*6,t*6+6);return i.p=[...e(0),...e(2),0,2.02,0],i.i=[0,1,2,1,3,2,2,3,4],i.n.length=i.c.length=15,i.l.length=20,i}var u0=[s0,a0,l0,_h,c0,h0];function Mh(i){let e=u0[i](),t=new ln;return t.setAttribute("position",new te(e.p,3)),t.setAttribute("normal",new te(e.n,3)),t.setAttribute("color",new te(e.c,3)),t.setAttribute("aL",new te(e.l,4)),t.setIndex(e.i),t.userData.tris=e.i.length/3,t}var l_=`
attribute vec4 aL;uniform highp usampler2D s0,s1;uniform highp sampler2D tHeap;uniform sampler2D f0,f2;uniform int uLive,uFrom;uniform float uT,uGrow;uniform vec3 uSkin[4],uTop[8],uLeg[4];vec3 hP,hN,hC;float hDead;
#define BLOODY ${jc?"vec3(.044,.026,.021)":"vec3(.034,.021,.017)"}
${$c}${eh}
void rX(inout vec3 p,inout vec3 n,float a){float c=cos(a),s=sin(a);p.yz=vec2(p.y*c-p.z*s,p.y*s+p.z*c);n.yz=vec2(n.y*c-n.z*s,n.y*s+n.z*c);}
void rZ(inout vec3 p,inout vec3 n,float a){float c=cos(a),s=sin(a);p.xy=vec2(p.x*c-p.y*s,p.x*s+p.y*c);n.xy=vec2(n.x*c-n.y*s,n.x*s+n.y*c);}
void rY(inout vec3 p,inout vec3 n,float a){float c=cos(a),s=sin(a);p.xz=vec2(p.x*c+p.z*s,p.z*c-p.x*s);n.xz=vec2(n.x*c+n.z*s,n.z*c-n.x*s);}
// x: foot position -1..1, linear while planted so the sole does not slide; y: lift while swinging forward
vec2 step1(float u,float d){if(u<d)return vec2(1.-2.*u/d,0.);float w=(u-d)/(1.-d);return vec2(-1.+2.*w*w*(3.-2.*w),sin(w*PI));}
struct Build{float sc,sh,tl,dp,bl,hd,al,lean,hunch,neck,tilt,fore;vec2 gone;float h1,h2,h3,h4,h5;};
Build build(float sd,float run){
  float h1=hh(sd),h2=hh(sd+1.),h3=hh(sd+2.),h4=hh(sd+3.),h5=hh(sd+4.),t=hh(sd+6.),m=hh(sd+7.),q=hh(sd+8.);
  Build b=Build(.94+.26*h2,1.,1.,1.,1.,1.,1.,.16+.16*h1,.12+.2*q,.1+.08*h5,(h5-.5)*.3,h3<.5?-1.:1.,vec2(0.),h1,h2,h3,h4,h5);
  if(t<.2){b.sh=.85;b.tl=1.12;b.al=1.15;}
  else if(t<.4){b.sh=1.25;b.dp=1.2;b.hd=.9;b.hunch=.3+.2*q;}
  else if(t<.55){b.bl=1.45;b.sh=1.1;b.al=.9;b.lean*=.5;b.hunch*=.6;}
  else if(t<.65){b.sc*=.9;b.hd=1.03;}
  if(m<.1)b.lean=.5+.25*q;
  // The runner (C-273, the owner's «lunge»): one build of its own, lean and long in the arm, about to fall on its face. Same figure, same triangles: everything it has of its own is here and in the lines marked run or r below.
  if(run>.5){b.sh=.72+.1*q;b.tl=1.1;b.dp=1.;b.bl=.5;b.hd=.95;b.al=1.25;b.lean=.9+.12*h1;b.hunch=.16+.08*q;b.neck=.13;b.tilt=b.fore*.16;}
  if(m>.9)b.gone=m<.93?vec2(2.,0.):m<.96?vec2(0.,2.):m<.98?vec2(1.,0.):vec2(0.,1.);
  return b;
}
struct Fall{float an,go,h,yaw,fold,back;vec2 whip;float kind,k,g;vec3 nod;float wide;};
float gAir,gSpin,gRoll,gSkew,gHeap,gT;
float wrap(float a){return a-PI2*floor(a/PI2+.5);}
Fall falling(float sd,float t,float q,vec2 shot,float head,vec2 fly,bool heap){
  Fall D;float a=hh(sd+11.),b=hh(sd+12.),c=hh(sd+13.),e=hh(sd+14.),u=min(t/.42,1.),away_=.5-.5*cos(q);gT=t;gHeap=heap?1.:0.;
  D.kind=heap?(a<.55?2.:a<.8?0.:1.):a<mix(.55,.25,away_)?0.:a<mix(.7,.68,away_)?1.:2.;
  D.g=smoothstep(0.,.17,t);float to=D.kind<.5?0.:D.kind<1.5?PI:(q<0.?-.5:.5)*PI;to+=(b-.5)*.9;float turn=wrap(q-to);D.yaw=(heap?turn:clamp(turn,-2.3,2.3))*smoothstep(0.,.3,t);float s=abs(sin(q-D.yaw)),low=mix(.2,.27,s);
  if(D.kind<.5){D.k=pow(clamp((t-.11)/.3,0.,1.),1.7);D.an=D.k*1.57;D.go=.42*D.g+.42*sin(D.an);D.h=mix(.84,.08+.42*cos(D.an),D.g);D.fold=.08*D.g+.1*sin(PI*D.k);D.back=.25*D.g*(1.-.8*D.k);D.wide=.4;D.nod=vec3(.3*D.g*(1.-D.k)-.2*D.k,0.,(c<.5?-1.:1.)*.9*D.k);}
  else if(D.kind<1.5){D.k=u*u;D.an=D.k*1.57;D.go=.84*sin(D.an);D.h=.84*cos(D.an)*(1.-.3*sin(PI*min(t/.34,1.)));D.fold=-.38*sin(PI*min(t/.36,1.))+.1*D.k;D.back=-.25*sin(PI*u)+.12*D.k;D.wide=.62;D.nod=vec3(-.35*D.g,0.,(c-.5)*1.6*D.k);}
  else{D.k=pow(u,1.7);D.an=D.k*1.57;D.go=.8*sin(D.an);D.h=mix(.84,low,smoothstep(0.,.36,t));D.fold=(.35+.5*c)*D.g;D.back=.35*D.g;D.wide=.25;D.nod=vec3(.3*D.g,0.,0.);}
  D.h=max(D.h,low);
  if(heap){D.wide=.12;D.go=.85;D.an+=(e-.4)*.2;D.nod.z*=.4;D.h=low+.03;if(D.kind>1.5){D.fold=.9+.4*c;D.back=.45;D.nod.x=.7;}else if(D.kind<.5){D.fold=-.05;D.back=.05;D.nod.x=.1;}else{D.fold=.12+.2*c;D.back=.25;D.nod.x=.5;}}
  {float w=smoothstep(0.,.07,t)*(1.-smoothstep(.1,.24,t)),x=cos(head),y=sin(head);D.whip=vec2(shot.x*x-shot.y*y,shot.x*y+shot.y*x)*w;if(heap)D.whip=vec2(0.);{float a=D.kind>1.5?.35:.75;D.nod.x+=D.whip.y*a;D.nod.y-=D.whip.x*a;}}
  float f=fly.x,far=step(4.4,fly.y),way=b<.5?-1.:1.;gAir=smoothstep(0.,.22,f)*(1.-smoothstep(.72,1.,f))*min(fly.y/5.,1.);gSpin=way*PI2*f*far+(1.-far)*.6*gAir;gSkew=(c-.5)*2.6*gAir;gRoll=(e<.2?-1.:e<.4?1.:0.)*PI2*f*far+(e-.5)*gAir;
  D.fold=mix(D.fold,a<.6?1.15+.4*c:-.65,gAir);D.back=mix(D.back,a<.6?.5:-.25,gAir);D.wide=mix(D.wide,.8,gAir);return D;}
vec2 legOf(Fall D,float dk,float side){vec2 r;
  if(D.kind<.5)r=vec2(-.55*sin(PI*D.g)-.25*dk*D.k,mix(1.5*D.g,.1+.9*dk*dk,D.k));
  else if(D.kind<1.5)r=mix(vec2(-.45,.95)*D.g,vec2(-.1-.95*dk*dk,.25+1.5*dk*dk),D.k);
  else r=vec2(-.45-.75*dk,.75+.8*dk)*D.g;
  if(gHeap>.5)r=D.kind>1.5?vec2(-1.5-.5*dk,2.+.4*dk):vec2(-.2-.6*dk,.5+1.2*dk);
  float x=sin(gT*9.+dk*6.+side*1.6);return mix(r,(D.fold>0.?vec2(-.55,.7):vec2(.45,1.))+vec2(.5,.45)*x,gAir);}
vec2 armOf(Fall D,float dk,float side){vec2 r;
  if(D.kind<.5)r=mix(vec2(-.15*D.g,-.2),dk<.5?vec2(-2.5-.5*dk,-.5):vec2(.25,-.35),D.k);
  else if(D.kind<1.5)r=mix(vec2(-.85*D.g,-.7),dk<.4?vec2(-2.7,-.6):vec2(-.35*dk,-.3-.7*dk),D.k);
  else r=vec2(-.35-.95*dk,-.5-.8*dk)*D.g;
  if(gHeap>.5)r=D.kind>1.5?vec2(-.5-.4*dk,-1.9):vec2(-.1-.4*dk,-1.1);
  float x=sin(gT*8.+dk*7.+side*2.1);return mix(r,vec2(D.fold>0.?-1.:-2.5,-.6)+vec2(1.1,.4)*x,gAir);}
void horde(){
  vec4 at;float ph=0.,A=.1,cl=0.,run=0.,sd,dead=0.,fall=0.,off=0.,up1=0.,flat_=0.;hDead=0.;Fall D=Fall(0.,0.,0.,0.,0.,0.,vec2(0.),0.,0.,0.,vec3(0.),0.);vec2 shot=vec2(0.),fly=vec2(0.);                              // at: x, y, z, heading
  int id=gl_InstanceID+uFrom;if(id<uLive){
    Body b=body(s0,s1,id);if(b.mode==FREE){hP=vec3(0.,-9e3,0.);hN=vec3(0.,1.,0.);hC=vec3(0.);return;}
    at=vec4(b.p.x,b.y,b.p.y,b.head);sd=b.seed;run=b.run;
    if(b.mode>=DEAD){dead=max(b.t,0.);fall=b.ph*PI2;off=max(b.air,0.);if(b.mode==FLAT){flat_=min(dead*8.,1.);dead*=3.;}if(b.t<=0.)A=.12;
      shot=dot(b.v,b.v)>1e-5?normalize(b.v):vec2(sin(fall),cos(fall));if(b.mode==DEAD&&b.vy!=0.){float v=sqrt(max(b.vy*b.vy+26.*off+.22*b.vy,.01));fly=vec2(clamp(.5-.5*b.vy/v,0.,1.),v)*smoothstep(0.,.08,dead);}}
    else{ph=b.ph;A=gait(sd,run,length(b.v));vec2 q=(b.p+${yr.size/2}.)/${yr.size}.;float J=textureLod(f0,q,0.).b,E=textureLod(f2,q,0.).a;up1=clamp((b.y-.5)*1.6,0.,1.)*E;cl=max(smoothstep(.45,.8,E),smoothstep(.4,.8,J)*(fract(sd*7.)<.3?.7:.12));if(b.mode==OVER){up1=clamp(b.y*1.1-.2,0.,1.);cl=.8*(1.-up1);A=.5;}}      // on all fours over the barricade
  }else{
    int k=(id-uLive)*2;vec4 a=texelFetch(tHeap,ivec2(k&127,k>>7),0),c=texelFetch(tHeap,ivec2((k&127)+1,k>>7),0);
    at=a;sd=c.x;fall=c.y;dead=9.;flat_=-1.;at.y-=.55*(1.-smoothstep(0.,2.5,uT-c.z))+.7*smoothstep(0.,2.5,uT-c.w);
  }
  Build B=build(sd,run);float h1=B.h1,h2=B.h2,h3=B.h3,h4=B.h4,h5=B.h5,sc=B.sc*uGrow;
  float pt=aL.w;vec3 skin=uSkin[int(h1*3.99)],top=uTop[int(h2*7.99)]*(1.+.15*run);
  hC=pt<.5?skin:pt<1.5?top:pt<2.5?uLeg[int(h3*3.99)]:pt<4.5?vec3(1.):pt<5.5?skin*(.25+.5*h4):h5<.5?top:skin;
  hDead=smoothstep(0.,.5,dead);if(dead>0.)hC=mix(hC,BLOODY,hDead*(pt>.5&&pt<1.5?.75:hh(sd+pt)*.65));                      // the dead are bloody, above all the chest
  float limp=smoothstep(0.,.35,dead),k=min(dead/.42,1.);k*=k;bool own=dead>0.&&flat_<=0.;if(own){if(aL.x<3.5)D=falling(sd,dead,fall-at.w,shot,at.w,fly,flat_<0.);limp=smoothstep(0.,.12,dead);}else k-=step(.42,dead)*.07*abs(sin((dead-.42)*11.))*exp(-(dead-.42)*7.);      // own: a body with a fall of its own; the run over keep the old one
  vec3 p=position,n=normal;
  if(aL.x>3.5){                                                                                          // a flat outline, turned to the camera
    vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);vec2 F=vec2(sin(fall),cos(fall));float w=sin(ph*PI2)*.08*p.y;if(own)r=mix(r,vec3(-F.y,0.,F.x),k);      // lying down its width goes across the way it fell: with the camera's own sideways it shrank to a line, or turned its back, half of the time
   
    float ln=B.lean+B.hunch*.4,top=max(p.y-.81,0.)*B.tl,fw=(top*sin(ln)+step(1.7,p.y)*(B.neck+.3*run))*sc*(1.-k);if(p.y>1.&&p.y<1.7)p.x*=B.sh;p.y=min(p.y,.81)+top*mix(cos(ln),1.,k);      // the outline carries height, shoulders and the lean: its upper rows are pushed the way it walks
    p.x+=w;if(flat_<0.)p*=vec3(1.3,.7,1.);p*=sc;hP=at.xyz+r*p.x*mix(1.,1.35,k)+mix(vec3(0.,p.y,0.),vec3(F.x*p.y,.2+off*.4,F.y*p.y),k)+vec3(sin(at.w),0.,cos(at.w))*fw;hN=normalize(vec3(r.z*-.4+sin(at.w)*.3,1.,.5+cos(at.w)*.3));return;}
  float sA=sin(A),d=mix(STANCE_W,STANCE_R,run),side=aL.y,w=aL.z;
  vec2 L=step1(ph,d),Rr=step1(fract(ph+.5),d);float sl=L.x*sA,sr=Rr.x*sA,cA=cos(A);
  float drop=LEG*(1.-max(L.y>0.?cA:sqrt(1.-sl*sl),Rr.y>0.?cA:sqrt(1.-sr*sr)))*(1.-limp);
  float wob=sin(uT*(1.1+h1)+sd*40.),beat=sin(ph*PI2),tq=uT*(4.2+2.6*h2)+sd*50.;
  float r=run*(1.-limp)*(1.-cl)*(1.-up1);                                                                                  // r: a runner on its way, not one that falls, climbs or stands at a barricade
  float lean=mix(B.lean,.3+.12*sin(tq*.5),cl)+wob*.04+up1*.75;lean=lean*(1.-mix(limp,smoothstep(0.,.3,dead),run))*(run>.5&&side>.5&&aL.x<2.5&&aL.x>.5?.6:1.)+D.fold;      // up1: on top of the others, crawling forward. A runner that is shot keeps its lean on the way down, or it would stand up first; the one without legs (side) leans less, or it is a lump
  float hn=B.hunch*(1.-limp)+D.back,CH=.81+.34*B.tl;                                                             // the back bends above the chest; shoulders, arms and head ride on it
  if(aL.x<.5){
    vec2 g=side<0.?L:Rr;float lame=abs(side-(h3<.5?-1.:1.))<.5&&h4<.6?mix(.3,1.,run):1.;                 // most drag one foot
    float th=asin(g.x*sA),kn=g.y*(.2+1.25*A+.75*run)*lame+.03+up1*.9;float up=-(th+kn*.5)-up1*(.2+.5*h2)*side;
    float dk=side<0.?h2:h5;vec2 to=own?legOf(D,dk,side):vec2(-dk*.55+.1,dk*1.1);up=mix(up,to.x,limp);kn=mix(kn,to.y,limp);if(own&&w<.01&&p.y<.3)w=limp;      // a leg without a knee: its foot goes where the foot of a bent leg would be, so that all figures kneel and curl up alike
    p-=vec3(0.,.86,0.);
    if(w>1.5){p.y+=.8;rX(p,n,-(up+kn)*.85*(1.-limp)+limp*.6);p.y-=.8;}
    if(w>.01){p.y+=.42;rX(p,n,kn*min(w,1.));p.y-=.42;}
    rX(p,n,up);rZ(p,n,side*(.03+limp*(own?D.wide*.4*dk:.28*dk)));p.y+=.86;
  }else{
    if(aL.x>2.5){
      // Walking, the arms hang: away from the trunk, elbows a little bent, one in front and one behind, and they do not follow the trunk as it leans (keep: a trunk bent forward would swing a stiff arm back). Held out level they are only on top of the others and at a barricade (cl). Away from the trunk by 6 to 14 degrees, no more: wider and they are the legs of a crab (ART-740).
      float s=side<0.?-beat:beat,fr=step(0.,side*B.fore),keep=(lean-up1*.75+hn)*.8,miss=side<0.?B.gone.x:B.gone.y;
      float a=mix(.16+.3*h5,-(.3+.25*h4),fr)+.2*s*A-keep;a=mix(a,-(1.12+.45*h3+.12*side*(h4-.5))+.13*s,up1);
      float el=-mix(.15+.2*h3,.25+.25*h5,fr);el=mix(el,-(.3+.3*h5),up1);
      // The lunge: angles against the ground, not the trunk. One claw (B.fore) reaches ahead at the height of the chest and shoots out with the step, the other is held up beside the head and rakes down.
      a=mix(a,mix(-1.02+.28*s,-1.36-.14*s,fr)-lean-hn,run);el=mix(el,mix(-1.6-.4*s,-.22+.3*s,fr),run);
      float ck=sin(tq+side*(1.2+h4));a=mix(a,-(1.75+.35*h3)-.55*ck,cl);el=mix(el,-(.55-.5*ck),cl);
      float dk=side<0.?h3:h4;vec2 to=own?armOf(D,dk,side):vec2(dk<.55?-.7*dk:-3.5+.9*dk,-.5*h2);a=mix(a,to.x,limp);el=mix(el,to.y,limp);
      vec3 j=vec3(side*.33,1.41,0.);p-=j;if(run>.5){if(w<.1){bool m=position.y<1.42;p.xz=normalize(p.xz)*(m?.19:.145);p.y-=m?.04:.05*fr;}else if(w>.9)p=p.z>.05?vec3(p.x,p.y-.24,mix(.12,-.05,fr)):p.z<-.02?vec3(p.x*2.3,p.y,p.z):p-vec3(0.,.3,.05);}      // m: the middle figure, 5 to 27 pixels a metre, has it thicker and longer still. A thick root, set a little outside the shoulder, or from the height of a match nothing of the arm is left but two pixels; the end of the arm is a claw: wide at the knuckles, then one point that hooks down; the raised arm is turned about, so that its point hooks forward
      if(run>.5){if(fr<.5){p.xz=-p.xz;n.xz=-n.xz;}if(w<.1)p.x-=side*.08;}p.y*=B.al;float eb=.36*B.al;
      if(miss>1.5)p=vec3(0.);else if(miss>.5&&w>.01)p=vec3(0.,-eb,0.);                                   // a missing arm ends at the shoulder, a missing forearm at the elbow: no area, no triangle more
      if(w>.01){p.y+=eb;rX(p,n,el*min(w,1.));p.y-=eb;}
      rX(p,n,a);rZ(p,n,side*(mix(mix(.105+.14*h5,-.12,step(a+keep,-.6)),mix(-.58,.12,fr),r)+limp*(own?D.wide*(.2+.9*dk)-.1:.25+1.1*dk)));p+=j;p.x+=side*.26*(B.sh-1.);p.y+=.6*(B.tl-1.);
    }else if(aL.x>1.5){
      vec3 j=vec3(0.,1.47,.02);p-=j;p*=B.hd;rZ(p,n,(h4-.5)*.75+beat*.05);if(r>0.&&aL.w>4.5&&p.z<.02){p.z-=r*.3;p.x*=1.-.6*r;p.y-=r*(.24+.04*sin(uT*17.+sd*50.+p.x*9.));}rX(p,n,-(lean+hn)*mix(.3,.85,r)+(h5-.5)*.3+cl*.12*sin(tq*.7)-(own?0.:limp*.3)+D.nod.x);rZ(p,n,D.nod.y);rY(p,n,(h3-.5)*.7+wob*.12+D.nod.z);p+=j;p.z+=B.neck*(own?1.-(.8+.4*gHeap)*limp:1.);p.y+=.66*(B.tl-1.)-(own?(.07+.1*gHeap)*limp:0.)+side*.03*beat*beat;p.x-=side*.05*beat;p.y-=r*.1;      // the head is carried in front of the shoulders, and lower the more the back is bent
    }else{float t=smoothstep(.8,1.4,p.y);p.x*=mix(.5+.5*B.bl,B.sh,t);p.z=p.z*mix(B.bl,B.dp,t)+(B.bl-1.)*.12*(1.-t);p.y+=max(p.y-.81,0.)*(B.tl-1.)+step(1.5,position.y)*.04*smoothstep(.15,.4,B.hunch);p.x-=side*(1.-w)*.05*beat;if(p.y<.8&&p.z<0.&&w<.5)p.z-=r*.12;}      // the point of the back stands .12 to .16 m over the shoulders; side: only the column without legs has it, and sways .05 m with its step, its head .03 m up and down
    {float hw=aL.x>1.5?.5:smoothstep(1.,1.4,position.y);p.y-=CH;rX(p,n,hn*hw);p.y+=CH;}
    float st=aL.x<1.5?1.-w:1.;p.y-=.81;rX(p,n,lean*st);rZ(p,n,(beat*.09*(.4+A)+B.tilt+wob*.02)*st);rY(p,n,((sl-sr)*.22+cl*.18*sin(tq*.5))*st);p.y+=.81;
    if(aL.x>1.1&&aL.x<1.3&&position.y>1.&&position.z>0.)p+=r*(p.x*B.fore>0.?vec3(0.,-.08,.5):vec3(0.,.16,.22));      // no arms to reach with: the corners of the shoulders do it
    // st: the foot of a figure without legs stays on the ground
  }
  p.y+=min(L.y,Rr.y)*.35*r-drop;p.xz+=vec2(wob,sin(uT*1.3+sd*70.))*.02*p.y*(1.-limp);p*=sc;
  if(own){
    // tipped about the hips, which come down on their own way; a thrown one turns about them, each about another axis. A bent body is set back by half its bend, so that its middle stays on the line. Nothing goes through the ground it lies on
    float hip=.84*sc,q=fall-at.w-D.yaw,lift=min(off,1.);if(aL.x>.5){float up=clamp((p.y-hip)/hip,0.,1.6);p.xz+=D.whip*.1*up;}p.y-=hip;p.z-=.42*sin(max(D.fold,0.))*D.k*sc;rY(p,n,gRoll);q+=gSkew;vec2 F=vec2(sin(q),cos(q));float an=D.an+gSpin,c=cos(an),s=sin(an),a=dot(p.xz,F),na=dot(n.xz,F);
    p.xz+=F*(a*c+p.y*s-a);p.y=p.y*c-a*s;n.xz+=F*(na*c+n.y*s-na);n.y=n.y*c-na*s;q-=gSkew;p.xz+=vec2(sin(q),cos(q))*D.go*sc;p.y=max(p.y+D.h*sc+.75*lift,.03-off);at.w+=D.yaw;
  }else if(dead>0.){                                                                                     // run over: pressed flat the way the tracks went
    float q=fall-at.w,an=k*1.5;vec2 F=vec2(sin(q),cos(q));float c=cos(an),s=sin(an),a=dot(p.xz,F),na=dot(n.xz,F);
    p.xz+=F*(a*c+p.y*s-a);p.y=p.y*c-a*s+.17*k;n.xz+=F*(na*c+n.y*s-na);n.y=n.y*c-na*s;p.y*=1.-.6*flat_;p.xz*=1.+.12*flat_;
  }
  rY(p,n,at.w);hP=p+at.xyz;hN=n;
}`;var{sin:Ln,cos:ta,asin:f0,sqrt:wh,abs:d0,max:Ah,min:Eh,PI:Rh}=Math,dn=(i,e,t)=>i+(e-i)*t,Ch=i=>i-Math.floor(i),Cr=i=>Ch(Ln(i*91.73+.37)*4375.85),p0=.8,ni=(i,e)=>{let t=ta(e),n=Ln(e),r=i.y;i.y=r*t-i.z*n,i.z=r*n+i.z*t},ea=(i,e)=>{let t=ta(e),n=Ln(e),r=i.x;i.x=r*t-i.y*n,i.y=r*n+i.y*t},$o=(i,e)=>{let t=ta(e),n=Ln(e),r=i.x;i.x=r*t+i.z*n,i.z=i.z*t-r*n},Th=(i,e)=>{if(i<e)return[1-2*i/e,0];let t=(i-e)/(1-e);return[-1+2*t*t*(3-2*t),Ln(t*Rh)]},m0=["#66655b","#6d6355","#5e6257","#6f655b"],g0=["#4a2a26","#3b3f45","#484238","#343e42","#4d4338","#3a3540"],x0=["#26292e","#2e2a25","#232629","#312c28"];function v0(i,e,{x:t,z:n,ry:r,sd:s,ph:a,run:o}){let l=e.attributes.position.array,c=e.attributes.color.array,h=e.attributes.aL.array,u=Cr(s),f=Cr(s+1),d=Cr(s+2),p=Cr(s+3),m=Cr(s+4),v=.96+.22*f,g=dn(.32+.18*m,.6+.14*m,o),y=Ln(g),b=ta(g),x=dn(.56,.42,o),S=Th(a,x),T=Th(Ch(a+.5),x),E=S[0]*y,w=T[0]*y,C=p0*(1-Ah(S[1]>0?b:wh(1-E*E),T[1]>0?b:wh(1-w*w))),I=Ln(a*2*Rh),R=Ln(s*40),D=dn(.12+.26*u,.5+.12*u,o),P=(j,le)=>new Z(j[Math.floor(le*(j.length-.01))]),N=P(m0,u),_=P(g0,f),A=P(x0,d),k=new Z("#fff"),z=N.clone().multiplyScalar(.25+.5*p),F=new M,W=[];for(let j=0;j<l.length/3;j++){let le=h[j*4],L=h[j*4+1],q=h[j*4+2],B=h[j*4+3];if(F.fromArray(l,j*3),le<.5){let V=L<0?S:T,K=d0(L-(d<.5?-1:1))<.5&&p<.6?dn(.3,1,o):1,ne=f0(V[0]*y),we=V[1]*(.2+1.25*g+.75*o)*K+.03,Ae=-(ne+we*.5);F.y-=.86,q>1.5&&(F.y+=.8,ni(F,-(Ae+we)*.85),F.y-=.8),q>.01&&(F.y+=.42,ni(F,we*Eh(q,1)),F.y-=.42),ni(F,Ae),ea(F,L*.03),F.y+=.86}else{if(le>2.5){let V=L<0?-I:I,K=f<.3&&L<0||f>.7&&L>0?1:0,ne=dn(-(1.12+.45*d+.12*L*(p-.5))+.13*V,.12-.45*V*g,K);ne=dn(ne,-1.15+.75*V,o);let we=dn(-dn(.3+.3*m,.12+.2*d,K),-1+.3*V,o);F.x-=L*.33,F.y-=1.41,q>.01&&(F.y+=.36,ni(F,we*Eh(q,1)),F.y-=.36),ni(F,ne),ea(F,L*(dn(.1,-.12,ne>=-.6?0:1)+.1*m*(1-K))),F.x+=L*.33,F.y+=1.41}else le>1.5&&(F.y-=1.47,F.z-=.02,ea(F,(p-.5)*.75+I*.05),ni(F,-D*.55+(m-.5)*.3),$o(F,(d-.5)*.7+R*.12),F.y+=1.47,F.z+=.02);F.y-=.81,ni(F,D),ea(F,I*.09*(.4+g)+(m-.5)*.16+R*.02),$o(F,(E-w)*.22),F.y+=.81}F.y-=C,F.multiplyScalar(v),$o(F,r),W.push(F.x+t,Ah(F.y,.004),F.z+n);let Y=B<.5?N:B<1.5?_:B<2.5?A:B<4.5?k:B<5.5?z:m<.5?_:N;i.c.push(Y.r*c[j*3],Y.g*c[j*3+1],Y.b*c[j*3+2])}let $=i.p.length/3;i.p.push(...W);for(let j of e.index.array)i.i.push(j+$)}function el(i){let e=Mh(0),t={p:[],c:[],i:[]};for(let s of i)v0(t,e,s);e.dispose();let n=new _e;n.setAttribute("position",new te(t.p,3)),n.setAttribute("color",new te(t.c,3)),n.setIndex(t.i),n.computeVertexNormals();let r=new ze(n,new tt({vertexColors:!0,roughness:.9,metalness:0,side:Ze}));return r.castShadow=r.receiveShadow=!0,r.userData.tris=t.i.length/3,r}var tl=i=>{let e=Math.sin(i*91.7)*43758.5453;return e-Math.floor(e)};function nl(i,e,t){let n=$s(i,e),r={p:[],c:[],e:[]},s=new Z(n.bare),a=new Z,o=new M,l=new M,c=new M,h=new ae;for(let p of t){let m=n.kinds[p.kind],v=new Je,g={},y=n.bones.map((S,T)=>{let E=new ye,w=m.at[S],C=n.parent[T]<0?[0,0,0]:m.at[n.bones[n.parent[T]]];return E.position.set(w[0]-C[0],w[1]-C[1],w[2]-C[2]),E.userData.p0=E.position.clone(),E.userData.r0=E.rotation.clone(),g[S]=E,E});y.forEach((S,T)=>(n.parent[T]<0?v:y[n.parent[T]]).add(S)),Qs(g,"dog",p.t,p.state,{wide:m.at.armR[0]*1.3}),v.position.set(p.x,0,p.z),v.rotation.y=p.ry,v.updateMatrixWorld(!0);let b=y.map((S,T)=>new ae().multiplyMatrices(S.matrixWorld,h.makeTranslation(...m.at[n.bones[T]].map(E=>-E)))),x=[];for(let S=0;S<m.p.length/3;S++){o.set(m.p[S*3],m.p[S*3+1],m.p[S*3+2]);let T=m.b[S*4+2];l.copy(o).applyMatrix4(b[m.b[S*4]]),c.copy(o).applyMatrix4(b[m.b[S*4+1]]),x.push(l.lerp(c,T).clone())}for(let S of m.i){let T=m.b[S*4+3],E=T>8.5;a.setRGB(m.c[S*3],m.c[S*3+1],m.c[S*3+2]),T>.5&&!E&&tl(p.seed*7.3+T)<n.mange?a.copy(s).multiplyScalar(.8+.45*tl(p.seed+T)):E||a.multiplyScalar(.78+.34*tl(p.seed*3.1)),r.p.push(x[S].x,x[S].y,x[S].z),r.c.push(a.r,a.g,a.b),r.e.push(E?6:0)}}let u=new _e;u.setAttribute("position",new te(r.p,3)),u.setAttribute("color",new te(r.c,3)),u.setAttribute("aE",new te(r.e,1)),u.computeVertexNormals();let f=new tt({vertexColors:!0,roughness:.9,metalness:0,side:Ze});f.onBeforeCompile=p=>{p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
attribute float aE;varying float vE;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vE=aE;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying float vE;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vColor.rgb*vE;")};let d=new ze(u,f);return d.castShadow=d.receiveShadow=!0,d.userData.tris=r.e.length/3,d}var il={id:"foe.packsh",note:"犬群（上海）：野狗和貉。一副骨架两种比例，肩胛之间立一块黑板，尾巴切断。每只不超过 120 个三角形，实例化绘制（src/art/make/beast-pack.js）。",params:{furA:{name:"第一种：毛",color:"beastCoalTop"},underA:{name:"第一种：肚子和腿",color:"beastCoalDeep"},furB:{name:"第二种：毛",color:"beastCoal"},underB:{name:"第二种：肚子和腿",color:"tanukiMask"},markB:{name:"第二种：记号（貉的黑脸；狐的尾尖和胸口）",color:"tanukiMask"},skin:{name:"毛掉了露出的病皮",color:"beastCoalDeep"},eye:{name:"眼（不发光；身上发亮的红只有板上那一道）",color:"eyeDead"},size:{name:"整体大小（1 = 约真实的 1.5 倍）",v:1.3,min:.7,max:1.5,step:.01},mange:{name:"每块毛掉光的机会",v:.4,min:0,max:1,step:.01}}};var rl={id:"foe.packtk",note:"犬群（东京）：野犬和狐。一副骨架两种比例，肩胛之间立一块黑板，尾巴切断。每只不超过 120 个三角形，实例化绘制（src/art/make/beast-pack.js）。",params:{furA:{name:"第一种：毛",color:"beastCoalTop"},underA:{name:"第一种：肚子和腿",color:"beastCoalDeep"},furB:{name:"第二种：毛",color:"beastCoal"},underB:{name:"第二种：肚子和腿",color:"foxSock"},markB:{name:"第二种：记号（貉的黑脸；狐的尾尖和胸口）",color:"beastCoalTop"},skin:{name:"毛掉了露出的病皮",color:"beastCoalDeep"},eye:{name:"眼（不发光；身上发亮的红只有板上那一道）",color:"eyeDead"},size:{name:"整体大小（1 = 约真实的 1.5 倍）",v:1.3,min:.7,max:1.5,step:.01},mange:{name:"每块毛掉光的机会",v:.4,min:0,max:1,step:.01}}};var{anvil:sl,rain:al,wick:ol,owl:ll,brute:S0,spitter:_0,boss:M0,TEAM:ut}=Zo,na=(i,e="stand",t=0,n={})=>{let r=bh(it(Qe(i)),_r.brute);return r.userData.pose(t,e,n),r},ia=i=>{let e=new Je;return e.add(i),e.userData={body:i,tris:i.userData.tris,drop:()=>{i.geometry.dispose(),i.material.dispose()}},e},Dh=(i,e)=>ia(nl(br(i),e,[[0,1.35,0,0],[-1.75,.5,.16,1],[1.7,.25,-.14,0],[-.6,-1.3,.06,0],[1.05,-1.8,-.05,1],[-2.5,-1.9,.16,0]].map(([t,n,r,s],a)=>({x:t,z:n,ry:r,kind:s,state:a?"trot":"stand",t:a*.13,seed:.17+a*.29})))),Lh=Array.from({length:34},(i,e)=>{let t=e<1?0:e<5?1:e<11?2:e<18?3:e<26?4:5,n=[0,1,5,11,18,26][t],r=[1,4,6,7,8,8][t],s=e-n,a=o=>{let l=Math.sin(e*12.9+o*78.2)*43758.5;return l-Math.floor(l)};return{x:(s-(r-1)/2)*1.05+(a(1)-.5)*.5-(t?0:.3),z:2.7-t*1.15+(a(2)-.5)*.5,ry:(a(3)-.5)*.5,sd:3.3+e*2.7,ph:a(4),run:t?0:1}}),w0=()=>ia(el(Lh)),A0=()=>ia(el([[-1.25,.15,2.1],[0,.62,4.4],[1.3,.3,7.7]].map(([i,e,t],n)=>({x:i,z:0,ry:-.5,sd:t,ph:e,run:n===2?1:0})))),Ih=(i,e)=>()=>ia(nl(br(i),e,[[-1.95,"trot",.08],[0,"stand",0],[1.95,"trot",.3]].map(([t,n,r],s)=>({x:t,z:0,ry:1.25,kind:s===1?0:s>>1,state:n,t:r,seed:.3+s*.29})))),zt={"anvil.cn":{make:()=>sl(ut.me,"cn"),r:5.2,h:3.4,y:1.3,yaw:-38,marks:[["turret",-.13,.94,-1.46,1,.06,1],["turret",1.18,.43,1.71,-1,.2],["hull",1.05,-.01,4,-1,.84]]},"anvil.us":{make:()=>sl(ut.me,"us"),r:5.2,h:3.4,y:1.3,yaw:-38,marks:[["turret",-.12,.93,-2.62,-1,.06,1],["turret",2.55,.7,-.32,1,.12],["hull",.02,.19,3.52,-1,.84]]},"anvil.ru":{make:()=>sl(ut.me,"ru"),r:5.2,h:3.6,y:1.5,yaw:-38,marks:[["turret",-.02,1.61,-.86,1,.02,1],["barrelL",.21,.17,3.35,-1,.24],["hull",1.51,.03,3.39,-1,.84]]},"rain.cn":{make:()=>al(ut.me,"cn"),r:5.6,h:4.2,y:1.6,yaw:-38,marks:[["box",1.09,.39,3.66,1,.02,1],["hull",.48,1.26,4.21,-1,.3],["hull",1.25,.09,.65,1,.78]]},"rain.us":{make:()=>al(ut.me,"us"),r:5.2,h:4.2,y:1.6,yaw:-38,marks:[["box",.14,.38,2.89,1,.2,1],["box",1.4,1.32,3.91,-1,0,1],["hull",.13,1.54,2.96,-1,.3]]},"rain.ru":{make:()=>al(ut.me,"ru"),r:5.6,h:4.2,y:1.6,yaw:-38,marks:[["box",.26,.31,3.3,1,.02,1],["hull",-1.12,1.94,1.58,-1,.18],["hull",1.86,.48,1.21,1,.78]]},"owl.cn":{make:()=>ll(ut.me,"cn"),fly:2.6,r:7,h:5,y:3.6,yaw:-38,marks:[["body",1.42,-.16,1.14,1,.62],["body",.87,1.11,-6.21,1,.04,1],["gun",.04,-.19,2.9,-1,.8]]},"owl.us":{make:()=>ll(ut.me,"us"),fly:2.6,r:7,h:5,y:3.6,yaw:-38,marks:[["body",.5,2.3,.64,-1,.08,1],["body",2.6,-.78,2.2,1,.72],["gun",.09,-.35,1.7,-1,.8]]},"owl.ru":{make:()=>ll(ut.me,"ru"),fly:2.6,r:7,h:5,y:3.6,yaw:-38,marks:[["rotorL",.21,.1,.27,-1,.04,1],["body",3.58,0,.86,1,.66],["gun",-.15,-.09,2.88,-1,.76]]},"wick.cn":{make:()=>ol(ut.me,"cn"),r:4.2,h:5.6,y:2.1,yaw:-24,marks:[["barrels",-.04,-.23,1.25,1,.42],["drone",.1,.16,.43,1,0,1],["tube",.15,-.01,-.55,-1,.34,1]]},"wick.us":{make:()=>ol(ut.me,"us"),r:4.2,h:5.6,y:2.1,yaw:-24,marks:[["barrels",-.04,-.23,1.25,1,.42],["drone",.1,.16,.43,1,0,1],["tube",.15,-.01,-.55,-1,.34,1]]},"wick.ru":{make:()=>ol(ut.me,"ru"),r:4.2,h:5.6,y:2.1,yaw:-24,marks:[["barrels",-.04,-.23,1.25,1,.42],["drone",.1,.16,.43,1,0,1],["tube",.15,-.01,-.55,-1,.34,1]]},walker:{night:!0,make:()=>w0(),mates:Lh.slice(1),few:{make:A0,r:2.1,h:2.2,y:1},r:4.1,h:3.4,y:1,yaw:-8,pitch:8,dim:[.42,1.35,.3,.5,2.2],marks:[["",-.3,1.45,2.95,-1,.86,1],["",1.7,1.55,.5,1,.02,1]]},brute:{make:S0,r:2.25,h:3.1,y:1.15,yaw:-28,marks:[["foreR",.32,-.11,.16,1,.8],["spine",.8,1.05,.51,1,0,1]]},spitter:{make:_0,r:1.6,h:2.6,y:1.05,yaw:-28,marks:[["spine",.12,.13,.53,-1,.5],["head",.01,.34,.31,1,.08]]},boss:{make:M0,r:15.5,h:26,y:10,yaw:-30,marks:[["chest",-.34,-1.33,7.27,-1,.6],["lamps2chest",7.72,9.07,3.78,1,.02,1]]},"dog.shanghai":{slab:!0,make:()=>Dh(il,"shanghai"),few:{make:Ih(il,"shanghai"),r:3,h:2.2,y:.8},r:3,h:2,y:.7,yaw:-26,marks:[["",.04,1.39,1.89,-1,.04],["",2.07,1.03,-.3,1,.1]]},"dog.tokyo":{slab:!0,make:()=>Dh(rl,"tokyo"),few:{make:Ih(rl,"tokyo"),r:3,h:2.2,y:.8},r:3,h:2,y:.7,yaw:-26,marks:[["",-.01,1.37,1.82,-1,.04],["",1.85,1.08,-.32,1,.1]]},"charger.shanghai":{slab:!0,hush:"head",make:()=>na("foe.buffalo"),r:2.6,h:2.9,y:1.1,yaw:-40,marks:[["chest",.06,.75,.35,1,.02,1],["head",.05,.07,.38,-1,.7]]},"charger.tokyo":{slab:!0,make:()=>na("foe.boar"),r:2,h:2.2,y:.85,yaw:-40,marks:[["chest",.04,.87,.58,1,.02,1],["head",-.47,.02,.59,-1,.6]]},"siege.shanghai":{slab:!0,make:()=>na("foe.elephant"),r:6.5,h:8.4,y:3.4,yaw:-40,marks:[["chest",-.02,3.15,-.21,1,.02,1],["head",.85,-1.44,2.85,-1,.78]]},"siege.tokyo":{slab:!0,make:()=>na("foe.bear"),r:5,h:6,y:2.2,yaw:-40,marks:[["chest",.05,2.35,.37,1,.02,1],["foreR",.34,-.26,.4,1,.76]]}};if(xn["herd.cn"])for(let i of["cn","us","ru"])zt["herd."+i]={make:()=>Xo(ut.me,i),r:4.4,h:3.6,y:1.3,yaw:-38,marks:[["turret",-1.3,.7,.4,-1,.06,1],["gun",0,.1,2.4,-1,.3],["hull",1.8,0,.4,1,.84]]},zt["mule."+i]={make:()=>Yo(ut.me,i),r:3.6,h:3.2,y:1.2,yaw:-38,marks:[["gun",0,.06,1.2,-1,.12,1],["crate1",.2,.5,0,1,.06,1],i==="cn"?["hull",1.2,0,.4,1,.8]:["hull",0,.5,-3.1,1,.8]]};for(let[i,e]of Object.entries(zt))e.files=xn[i].files;var pn=Math.PI/180,Rt={tilt:13.5,h:4.8,far:16,turn:24,bars:-9.5},E0=Math.tan(Rt.tilt*pn),vt=Rt.h+.69,Ph=2**.35,cl=(i,e)=>new M(-Math.sin(i*pn)*Math.cos(e*pn),Math.sin(e*pn),Math.cos(i*pn)*Math.cos(e*pn));function T0(){let i=[],e=[],t=[],n=(f,d,p,m,v)=>{let g=new M(...d).sub(new M(...f)),y=new M(...m).sub(new M(...f)),b=g.cross(y).normalize();for(let x of[f,d,p,f,p,m])i.push(...x),e.push(b.x,b.y,b.z),t.push(v)},r=(f,d,p)=>{for(let m=0;m<4;m++){let v=(m+1)%4;n(f[m],f[v],d[v],d[m],p)}n(...d,p)},s=(f,d,p,m,v)=>[[f,p,v],[d,p,v],[d,p,m],[f,p,m]],a=(f,d,p,m,v,g,y)=>r(s(f,d,p,v,g),s(f,d,m,v,g),y),o=-Rt.far,l=f=>o-f*E0,c=90;n([-c,0,o],[c,0,o],[c,vt,l(vt)],[-c,vt,l(vt)],0),n([-c,vt,l(vt)],[c,vt,l(vt)],[c,vt,l(vt)-3],[-c,vt,l(vt)-3],1);let h=l(Rt.h)-.5;for(let f=-45;f<60;f+=3)a(f-.045,f+.045,vt,Rt.h+1.79,h-.045,h+.045,2);for(let f of[1.25,1.77])a(-60,c,Rt.h+f-.04,Rt.h+f+.04,h-.04,h+.04,2);for(let f=2;f<34;f+=7){let d=o+1.6;r(s(f-1.25,f+1.25,0,d-.75,d+.75),s(f-1.25,f+1.25,.35,d-.7,d+.7),1),r(s(f-1.25,f+1.25,.35,d-.7,d+.7),s(f-1.22,f+1.22,.5,d-.45,d+.45),1),a(f-1.2,f+1.2,.5,1.1,d-.45,d+.45,1)}n([-120,0,90],[120,0,90],[120,0,-60],[-120,0,-60],3),n([-260,-8,-70],[260,-8,-70],[260,90,-70],[-260,90,-70],4);let u=new _e;return u.setAttribute("position",new te(i,3)),u.setAttribute("normal",new te(e,3)),u.setAttribute("aK",new te(t,1)),u}function R0(i){let e=new Ut({dithering:!0}),t=n=>new Z(n);return Object.assign(i,{tN3:{value:In},uWall:{value:t(Ce.armorPaleN)},uBar:{value:t("#a94402").lerp(t("#5b626b"),.06)},uSeam:{value:t("#0b0e12")},uRail:{value:t(Ce.gunmetal)},uRoad:{value:t("#515464")},uLine:{value:t(Ce.liveryWhite)},uSky0:{value:t("#04080c")},uSky1:{value:t("#0a141d")},uWash:{value:t("#9ecbff").multiplyScalar(.4/Math.PI)},uFoot:{value:new We(0,0,1,1)},uYaw:{value:0}}),e.onBeforeCompile=n=>{Object.assign(n.uniforms,i),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float aK;varying float vK;varying vec3 vL,vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK=aK;vL=position;vW=(modelMatrix*vec4(position,1.)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vK;varying vec3 vL,vW;uniform vec3 uWall,uBar,uSeam,uRail,uRoad,uLine,uSky0,uSky1,uWash;uniform vec4 uFoot;uniform float uYaw;${un}
      float band(float d,float w,float a){a=a*.75+1e-5;return 1.-smoothstep(w-a,w+a,abs(d));}`).replace("#include <color_fragment>",`float open=1.;vec3 own=vec3(0.),col=uRail;
        if(vK<.5){float H=${Rt.h.toFixed(2)},sx=mod(vL.x+3.,6.)-3.,sy=vL.y-H*.5;col=uWall*(.95+.1*vn(vL*1.3));
          float bar=vL.x-(${(Rt.bars-1.1).toFixed(2)})-vL.y*.5,fx=fwidth(vL.x),fy=fwidth(vL.y),fb=fwidth(bar),on=max(band(bar-.75,.75,fb),band(bar-3.15,.75,fb))*step(vL.y,H);col=mix(col,uBar*(.94+.12*vn(vL*2.1)),on);
          float seam=max(max(band(sx,.035,fx),band(sy,.035,fy))*step(vL.y,H),band(vL.y-H-.025,.03,fy)),lip=max(band(sx,.075,fx),band(sy,.075,fy))*step(vL.y,H);col=mix(mix(col,col*1.3,lip),uSeam,seam);
          open=mix(.55,1.,smoothstep(0.,.9,vL.y));own=uWash*(1.-seam);}
        else if(vK<1.5){col=uWall;open=mix(.45,1.,smoothstep(0.,.5,vL.y));own=uWash*.7*max(dot(normalize(vNormal),vec3(0.,0.,1.)),.25);}
        else if(vK>2.5&&vK<3.5){float d=vL.z+${Rt.far.toFixed(1)};col=uRoad*mix(.9,1.,vn(vL*9.))*(.94+.12*vn(vL*.6));float x=mod(vL.x+16.,16.)-8.;col=mix(col,uLine,band(vL.z+6.4,.17,fwidth(vL.z))*band(x-4.,4.,fwidth(vL.x)));open=mix(.5,1.,smoothstep(0.,1.6,d));
          vec2 q=vW.xz;float c=cos(uYaw),s=sin(uYaw);q=vec2(q.x*c-q.y*s,q.x*s+q.y*c)-uFoot.xy;vec2 e=abs(q)-uFoot.zw;float o=length(max(e,0.))+min(max(e.x,e.y),0.);open*=mix(.12,1.,smoothstep(-.35,.75,o));}
        diffuseColor.rgb=col;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=own*col*open;").replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=open*.3;reflectedLight.directDiffuse*=open;").replace("#include <opaque_fragment>",`if(vK>3.5)outgoingLight=mix(uSky0,uSky1,smoothstep(.42,.6,fbm(vec3(vL.x*.035,vL.y*.16,3.)*1.6)));
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"night",e}function C0(){let i=new At({transparent:!0,depthWrite:!1,blending:Ns,uniforms:{uPx:{value:1}},vertexShader:"attribute vec4 aC;varying vec3 vC;uniform float uPx;void main(){vC=aC.rgb;vec4 p=modelViewMatrix*vec4(position,1.);p.xyz-=normalize(p.xyz)*.3;gl_Position=projectionMatrix*p;gl_PointSize=min(aC.w*uPx/-p.z,400.);}",fragmentShader:"varying vec3 vC;void main(){float r=length(gl_PointCoord-.5)*2.;float a=max(1.-r,0.);gl_FragColor=vec4(vC*(a*a*a*.75),1.);}"}),e=new ir(new _e,i);return e.frustumCulled=!1,e.renderOrder=3,e.visible=!1,e}function Nh(i,e){let t={},n=new ze(T0(),R0(t)),r=new M(0,0,-Rt.far);n.rotation.y=Rt.turn*pn,n.position.copy(r).sub(r.clone().applyEuler(n.rotation)),n.receiveShadow=!0,n.castShadow=!0,n.frustumCulled=!1,n.renderOrder=-3;let s=new Yn("#22364a","#5a4a3c",.5),a=new on("#9fc0dc",.4),o=new Dn("#3b5d80",1,0,1.5,1),l=new Dn("#7fa3c6",1,0,1.45,1),c=new Dn("#ffcf9a",1,0,37.5*pn,.12),h=[0,1].map(()=>new Dn("#ffe2b0",0,0,13*pn,.7)),u=C0(),f=[n,s,a,a.target,o,o.target,l,l.target,c,c.target];for(let[d,p,m]of[[c,2048,1.2],[l,1024,7]])d.castShadow=!0,d.shadow.mapSize.setScalar(p),d.shadow.radius=m,d.shadow.bias=-8e-4,d.shadow.normalBias=.03;return c.shadow.normalBias=.06,l.shadow.intensity=.5,l.shadow.focus=.33,i.add(...f),e.add(u,...h.flatMap(d=>[d,d.target])),{own:t,glow:u,on:!1,show(d){this.on=d;for(let p of f)p.visible=d;for(let p of h)p.visible=d;u.visible=d&&!!u.geometry.attributes.position},size(d,p,m=1){let v=(d/4)**2,g=(y,b,x,S,T,E=0)=>{y.position.copy(cl(b,x)).multiplyScalar(S*d),y.position.y+=p+E*d,y.target.position.set(0,p,0),y.intensity=T};g(a,-120,42,8,.4),g(o,50,32,3.2,480*v*m/Math.PI),g(l,150,38,3,380*4*v/Math.PI),g(c,-62,0,1.25,760*4*v/(4*Math.PI),2.1);for(let y of[c,l]){let b=y.shadow.camera;b.near=d,b.far=d*7,b.updateProjectionMatrix()}},dress(d,[p,m],v){let g=d.foot??[0,0,1,1];t.uFoot.value.set(g[0]+p,g[1]+m,g[2],g[3]);let y=d.lamps??[];u.geometry.dispose(),u.geometry=new _e,y.length&&(u.geometry.setAttribute("position",new te(y.flatMap(x=>[x.at[0]+p,x.at[1],x.at[2]+m]),3)),u.geometry.setAttribute("aC",new te(y.flatMap(x=>[...x.mat==="lamp"?x.c:[1,.55,.16],x.mat==="lamp"?1.5:2.2*(x.size<.06?.09:Math.max(.4,Math.min(1,x.size*3)))]),4))),u.visible=y.length>0,h.forEach((x,S)=>{let T=d.heads?.[S];if(x.intensity=T?1e3*(v/4)**2/(4*Math.PI):0,T){let[E,w]=T;x.position.set(E[0]+p,E[1],E[2]+m),x.target.position.set(E[0]+p+w[0],E[1]+w[1],E[2]+m+w[2])}})},beams(d){for(let p of h)d?p.userData.was!==void 0&&(p.intensity=p.userData.was,delete p.userData.was):(p.userData.was??=p.intensity,p.intensity=0)},frame(d,p){t.uYaw.value=d,u.material.uniforms.uPx.value=p}}}var Ht={"anvil.cn":{marks:[["turret",-.1,.92,-1.2,1,.06,1],["turret",1.2,.5,1.5,-1,.2],["hull",1,.45,4.05,-1,.84]]},"rain.cn":{marks:[["",1.1,4.32,-.55,1,.02,1],["",.5,2.36,2.8,-1,.3],["",1.33,.75,.45,1,.78]]},"herd.cn":{marks:[["turret",-1.3,.7,.4,-1,.06,1],["gun",0,.02,2.2,-1,.3],["",2.02,1,.5,1,.84]]},"mule.cn":{marks:[["gun",0,0,1.2,-1,.12,1],["crate1",.2,.55,0,1,.06,1],["",1.3,.95,.3,1,.8]]},"owl.cn":{fly:0,r:6,h:4.6,y:1.9,fill:2.4,marks:[["",2.4,1.64,0,1,.7],["",.9,1.75,-6.1,1,.04,1],["",0,.62,5.4,-1,.8]]},"owl.ru":{fly:0,r:6.6,h:5.4,y:2.2,fill:2.4,marks:[["rotorR",.2,.2,.2,-1,.04,1],["",3.48,1.42,-.6,1,.66],["",1.1,1,3.6,-1,.8]]},"herd.ru":{marks:[["turret",-1.5,.82,-.9,-1,.06,1],["gun",0,.02,3.4,-1,.3],["",2.05,1,.4,1,.84]]},"anvil.ru":{was:[["turret",2.1,1,-.3,1,.06,1],["barrelL",.21,.17,3.35,-1,.24],["hull",1,.1,3.9,-1,.84]],marks:[["",2.5,2.26,-.2,1,.06,1],["",0,2.2,5,-1,.22],["",1,.75,4.44,-1,.84]]},"rain.ru":{marks:[["",1.1,4.52,-.53,1,.02,1],["",.7,2.2,5.2,-1,.3],["",1.93,1,.24,1,.78]]},"mule.ru":{was:[["gun",0,.06,1.2,-1,.12,1],["crate1",.2,.5,0,1,.06,1],["hull",1.2,0,.4,1,.8]],marks:[["gun",0,0,1,-1,.12,1],["",.7,2.06,-1.8,1,.06,1],["",1.45,1.2,.5,1,.8]]},"herd.us":{marks:[["",-1.75,2.4,.42,-1,.06,1],["gun",0,.06,2.4,-1,.3],["",2.05,1.45,.6,1,.84]]},"rain.us":{marks:[["",1.3,3.73,-.32,1,.2,1],["",.53,4.96,.37,-1,0,1],["",.9,2.38,5.12,-1,.3]]},"mule.us":{was:[["gun",0,.06,1.2,-1,.12,1],["crate1",.2,.5,0,1,.06,1],["hull",1.2,0,.4,1,.8]],marks:[["gun",0,0,1.1,-1,.12,1],["",.7,1.92,-2.2,1,.06,1],["",1.35,1.2,.3,1,.8]]},"owl.us":{fly:0,r:6.6,h:5,y:2,fill:2.4,was:[["body",.5,.4,-6.6,1,.04,1],["body",2.6,-.78,2.2,1,.72],["gun",.09,-.35,1.7,-1,.8]],marks:[["",-.55,2.58,-7.49,1,.04,1],["",1.45,.75,.98,1,.72],["",0,.66,4.4,-1,.8]]},"wick.cn":{r:2.5,h:3,y:1.2,yaw:-44,marks:[["",-3.25,.84,4.85,-1,.72],["drone",0,.06,0,1,0,1],["",-4.07,1.76,3.32,-1,.08,1]]},"wick.ru":{r:2.5,h:3,y:1.2,yaw:-44,marks:[["",-3.25,.84,4.85,-1,.72],["drone",0,.06,0,1,0,1],["",-4.07,1.76,3.32,-1,.08,1]]},"wick.us":{r:2.5,h:3,y:1.2,yaw:-44,marks:[["",-3.25,.84,4.85,-1,.72],["drone",0,.06,0,1,0,1],["",-4.07,1.76,3.32,-1,.08,1]]},"anvil.us":{marks:[["",1.2,2.36,-2.6,1,.06,1],["",2.17,1.9,-.9,1,.56],["hull",.02,.19,3.52,-1,.84]]},walker:{files:["runner.fine"],crew:["walker.thin","walker.broad","walker.fat"],at:[.4,4.2],lit:[["#aec8ed",6,35,25],["#bcd7ff",20,150,35],["#bcd7ff",16,-135,30]],marks:[["",.4,1.3,4.7,-1,.3,1],["",1.7,1.55,.5,1,.02,1]]}},D0=1,ra=new Map,ii=new Map,kh=i=>new M(...i),sa=matchMedia("(pointer: coarse)").matches?0:9,Fh=i=>{let e=Ht[i];return e.files?[...e.files,...e.crew.flatMap(t=>sa?[t+".lite",t+".fine"]:[t+".lite"])]:[i]},Oh=i=>Promise.all(Fh(i).map(I0)).then(e=>e.every(Boolean)),I0=i=>ra.get(i)??(ra.set(i,new Promise(e=>{let t=document.createElement("script"),n=r=>{t.remove(),r||ra.delete(i),e(r)};t.src=`assets/fine/${i}.js`,t.onload=()=>{let r=!1;try{r=L0(i)}catch(s){console.info(s)}n(r)},t.onerror=()=>n(!1),document.body.append(t)})),ra.get(i));function L0(i){let e=globalThis.LSFINE?.[i];if(!e||e.v!==D0)return!1;delete globalThis.LSFINE[i];let t=atob(e.data),n=new Uint8Array(t.length);for(let p=0;p<n.length;p++)n[p]=t.charCodeAt(p);let r=Bs(n),s=new DataView(r.buffer,r.byteOffset).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(r.subarray(4,4+s))),o=a.verts,l=a.tris*3,c=new Int16Array(o*4),h=new Int8Array(o*4),u=new Uint8Array(o*4),f=o>65535?new Uint32Array(l):new Uint16Array(l),d=4+s;for(let p=0;p<3;p++,d+=2*o)for(let m=0,v=0;m<o;m++){let g=r[d+m]|r[d+o+m]<<8;v+=g&1?-(g+1)/2:g/2,c[m*4+p]=v}for(let p=0,m=0,v=0;p<o;p++){m=m+r[d+p]<<24>>24,v=v+r[d+o+p]<<24>>24;let g=m/127,y=v/127,b=1-Math.abs(g)-Math.abs(y);if(b<0){let S=g;g=(1-Math.abs(y))*(g<0?-1:1),y=(1-Math.abs(S))*(y<0?-1:1)}let x=127/Math.hypot(g,y,b);h[p*4]=Math.round(g*x),h[p*4+1]=Math.round(y*x),h[p*4+2]=Math.round(b*x)}d+=2*o;for(let p=0,m=0;p<o;p++){let v=r[d+p];m=m+r[d+o+p]&255,u[p*4]=v>>1,u[p*4+1]=(v&1)*255,u[p*4+2]=Math.round(m*255/63)}d+=2*o;for(let p=0,m=0;p<l;p++){let v=m-(r[d+p]|r[d+l+p]<<8);f[p]=v,v===m&&m++}return ii.set(i,{head:a,P:c,N:h,S:u,I:f}),!0}function Bh(i,e=[],t=!1){let n=i.mats,r={uC:{value:n.map(a=>kh(a.c))},uQ:{value:n.map(a=>new We(a.r,a.m,a.dust,a.glow))},uE:{value:n.map(a=>a.edge)},uDust:{value:kh(i.dust.c)},uAt:{value:new he(...i.dust.at)},tN3:{value:In},uLit:{value:e.map(([a,o])=>new Z(a).multiplyScalar(o))},uTo:{value:e.map(([,,a,o])=>cl(a,o))}},s=new tt({roughness:1,metalness:1});return s.shadowSide=pr,s.onBeforeCompile=a=>{Object.assign(a.uniforms,r),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aS;uniform vec3 uC[${n.length}];uniform vec4 uQ[${n.length}];uniform float uE[${n.length}];varying vec3 vC,vP;varying vec4 vQ;varying float vS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
int k=int(aS.x+.5);vC=mix(uC[k],min(uC[k]*1.9+.025,1.),aS.y/255.*uE[k]*.6);vQ=uQ[k];vS=aS.z/255.;vP=position*${i.grid.toFixed(6)};`),t&&zh(a,i.grid,!0),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uDust;uniform vec2 uAt;varying vec3 vC,vP;varying vec4 vQ;varying float vS;`+(e.length?`uniform vec3 uLit[${e.length}],uTo[${e.length}];`:"")+un).replace("#include <color_fragment>","float dust=clamp((uAt.y-vP.y-(fbm(vP*5.)-.5)*.3)/(uAt.y-uAt.x),0.,1.)*mix(.72,1.,vn(vP*11.))*vQ.z;diffuseColor.rgb=mix(vC*(.97+.06*vn(vP*1.7)),uDust,dust);").replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(vQ.x,.95,dust);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vQ.y*(1.-dust);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vQ.w>10.?vC*4.:vQ.w>0.?vec3(.62,.15,.05):vec3(0.);").replace("#include <aomap_fragment>",(e.length?`for(int i=0;i<${e.length};i++)reflectedLight.directDiffuse+=uLit[i]*max(dot(normal,(viewMatrix*vec4(uTo[i],0.)).xyz),0.)*BRDF_Lambert(material.diffuseColor);`:"")+"float sky=vS*vS;reflectedLight.indirectDiffuse*=sky;reflectedLight.indirectSpecular*=sky;reflectedLight.directDiffuse*=mix(.22,1.,vS);reflectedLight.directSpecular*=vS;")},t&&(r.uShow=hl,s.side=s.shadowSide=Ze),s.customProgramCacheKey=()=>"fine"+n.length+i.grid+(e.length||"")+(t?"crowd":""),s}var hl={value:0},Uh=(...i)=>{let e=0;for(let[n,r]of i.entries())e+=r*[12.9898,78.233,37.719][n];let t=Math.sin(e)*43758.5453;return t-Math.floor(t)};function zh(i,e,t){i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
${t?"varying float vMir;":"attribute vec4 aS;"}attribute vec4 aPut_0,aPut_1,aPut_2,aLean_0,aLean_1,aLean_2;vec4 A,B;
      vec3 put(vec3 p){float t=clamp((p.y-.45)/1.2,0.,1.3),a=B.z*t*t*(3.-2.*min(t,1.))+B.w*clamp((p.y-1.38)/.25,0.,1.),c=cos(a),s=sin(a);p=vec3(p.x*c+p.z*s+B.y*t*t,p.y-dot(B.xy,B.xy)*t*t*t*.5,p.z*c-p.x*s+B.x*t*t)*abs(A.w);p.x*=sign(A.w);c=cos(A.z);s=sin(A.z);return vec3(p.x*c+p.z*s+A.x,p.y,p.z*c-p.x*s+A.y);}`).replace("void main() {",`void main() {
A=aS.w<.5?aPut_0:aS.w<1.5?aPut_1:aPut_2;B=aS.w<.5?aLean_0:aS.w<1.5?aLean_1:aLean_2;vec3 at=position*${e.toFixed(6)};`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed=put(at);`),t&&(i.vertexShader=i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
{vec3 n=objectNormal,u=normalize(cross(n,abs(n.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.))),w=cross(n,u),o=put(at);objectNormal=normalize(cross(put(at+u*.01)-o,put(at+w*.01)-o))*sign(A.w);vMir=A.w<0.?1.:0.;}`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying float vMir;uniform float uShow;`).replace("#include <clipping_planes_fragment>","if(gl_FrontFacing==(vMir>.5))discard;").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal*=faceDirection;nonPerturbedNormal=normal;`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
if(uShow>.5)gl_FragColor=vec4(vec3(uShow-1.),1.);`))}var Bi=null,P0=i=>Bi||(Bi=new cr({depthPacking:Eo}),Bi.onBeforeCompile=e=>zh(e,i,!1),Bi.customProgramCacheKey=()=>"crowd",Bi);function N0(i){let e=i.join();if(ii.has(e))return ii.get(e);let t=i.map(f=>ii.get(f)),n=t.reduce((f,d)=>f+d.head.verts,0),r=[],s=new Int16Array(n*4),a=new Int8Array(n*4),o=new Uint8Array(n*4),l=new Uint32Array(t.reduce((f,d)=>f+d.I.length,0)),c=0,h=0;for(let[f,d]of t.entries()){let p=d.head.mats.map(m=>{let v=r.findIndex(g=>g.name===m.name);return v<0&&(v=r.push(m)-1),v});s.set(d.P,c*4),a.set(d.N,c*4);for(let m=0;m<d.head.verts;m++){let v=m*4,g=(c+m)*4;o[g]=p[d.S[v]],o[g+1]=d.S[v+1],o[g+2]=d.S[v+2],o[g+3]=f}for(let m=0;m<d.I.length;m++)l[h+m]=d.I[m]+c;c+=d.head.verts,h+=d.I.length}let u={head:{...t[0].head,mats:r},P:s,N:a,S:o,I:l};return ii.set(e,u),u}function Hh(i,e){let t=Ht[i],n=new Je,r=e.map(({x:f,z:d},p)=>{let m=g=>Uh(p,g,4.4)*2-1,v=1+.055*m(1);return{kind:p%3,sc:v,at:new M(f,1.2,d),A:[f,d,-f*.05+.42*m(6),Uh(p,9.1)>.5?-v:v],B:[.1*m(2),.1*m(3),.38*m(4),.35*m(5)]}}),s=r.length/3,a=(sa?[".fine",".lite"]:[".lite"]).map(f=>{let d=N0(t.crew.map(v=>v+f)),p=new ln;p.setAttribute("position",new Ie(d.P,4)),p.setAttribute("normal",new Ie(d.N,4,!0)),p.setAttribute("aS",new Ie(d.S,4)),p.setIndex(new Ie(d.I,1));for(let v of["aPut_0","aPut_1","aPut_2","aLean_0","aLean_1","aLean_2"])p.setAttribute(v,new Wn(new Float32Array(s*4),4));let m=new ze(p,d.paint??=Bh(d.head,t.lit,!0));if(m.customDepthMaterial=P0(d.head.grid),m.frustumCulled=!1,m.castShadow=m.receiveShadow=!0,n.add(m),f===".lite"){let v=0;m.onBeforeShadow=(g,y,b,x)=>{v=p.instanceCount,x.matrixWorld.elements[14]<0&&(p.instanceCount=0)},m.onAfterShadow=()=>{p.instanceCount=v}}return m}),o="",l=new Set,c=new M,h=new M,u=()=>{for(let[f,d]of a.entries()){let p=d.geometry.attributes,m=r.filter(v=>(l.has(v)?0:a.length-1)===f);for(let v=0;v<3;v++)m.filter(g=>g.kind===v).forEach((g,y)=>{p["aPut_"+v].array.set(g.A,y*4),p["aLean_"+v].array.set(g.B,y*4)}),p["aPut_"+v].needsUpdate=p["aLean_"+v].needsUpdate=!0;d.geometry.instanceCount=m.length/3}};return u(),hl.value=0,n.userData={near(f){if(!sa)return;n.updateWorldMatrix(!0,!1);for(let m of r)n.localToWorld(c.copy(m.at)),m.d=c.distanceTo(f.position)-(l.has(m)?.3:0),h.copy(c).project(f),(Math.abs(h.x)>1.15||Math.abs(h.y)>1.6)&&(m.d+=1e3);let d=[0,1,2].flatMap(m=>r.filter(v=>v.kind===m).sort((v,g)=>v.d-g.d).slice(0,sa/3)),p=d.map(m=>r.indexOf(m)).sort().join();p!==o&&(o=p,l=new Set(d),u())},show(f){hl.value=f?2:1},points:()=>r.flatMap(f=>ii.get(t.crew[f.kind]+".lite").head.hull.flatMap(([d,p])=>Array.from({length:8},(m,v)=>new M(f.at.x+Math.cos(v*Math.PI/4)*(p*f.sc+.12),d*f.sc,f.at.z+Math.sin(v*Math.PI/4)*(p*f.sc+.12))))),drop(){for(let f of a)f.geometry.dispose()}},n}function k0(i){let e=new _e;e.setAttribute("position",new te(i.p,3)),e.setAttribute("normal",new te(i.n,3)),e.setAttribute("uv",new te(i.uv,2));let t=new tt({color:new Z(...i.c),roughness:i.r,metalness:i.m,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});t.onBeforeCompile=r=>{r.uniforms.tN3={value:In},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;varying vec2 vF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position;vF=uv;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP;varying vec2 vF;`+un).replace("#include <color_fragment>",`diffuseColor.a*=1.-smoothstep(${(1+i.rag/2-i.soft).toFixed(3)},${(1+i.rag/2).toFixed(3)},length(vF)+fbm(vP*9.)*${i.rag.toFixed(3)});`)},t.customProgramCacheKey=()=>`stain${i.rag},${i.soft}`;let n=new ze(e,t);return n.receiveShadow=!0,n.renderOrder=1,n}function Vh(i){let e=ii.get(Fh(i)[0]),{head:t,P:n,N:r,S:s,I:a}=e,o=new Je,l=new _e;l.setAttribute("position",new Ie(n,4)),l.setAttribute("normal",new Ie(r,4,!0)),l.setAttribute("aS",new Ie(s,4)),l.setIndex(new Ie(a,1));let c=new ze(l,e.paint??=Bh(t,Ht[i].lit)),h=t.marks.map((f,d)=>{let p=k0(f);return(e.stains??=[])[d]?p.material=e.stains[d]:e.stains[d]=p.material,p});c.scale.setScalar(t.grid),c.frustumCulled=!1,c.castShadow=c.receiveShadow=!0;let u=Object.fromEntries(Object.entries(t.parts).map(([f,d])=>{let p=new ye;return p.position.set(...d),o.add(p),[f,p]}));return o.add(c,...h),o.userData={body:c,extra:h,parts:u,mats:t.mats.map(f=>f.name),tris:t.tris,tall:t.tall,mid:t.mid,hull:t.hull,foot:t.foot,heads:t.heads,lamps:t.glow.map(f=>({...f,c:t.mats.find(d=>d.name===f.mat).c})),drop:()=>{for(let f of[c,...h])f.geometry.dispose()}},o}var zi=(i,e,t)=>Math.min(t,Math.max(e,i));var U0={zh:{in:"放大",out:"缩小",home:"复位",deck:"缩放和标尺"},en:{in:"Zoom in",out:"Zoom out",home:"Reset",deck:"Zoom and ruler"}},F0=i=>`<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${i}"/></svg>`,O0=[["out","M+4 10h12"],["in","M+4 10h12M+10 4v12"],["home","M+3 7V3h4M+13 3h4v4M+17 13v4h-4M+7 17H3v-4M+8 10h4M+10 8v4"]],Gh=`
.deck { position: absolute; z-index: 2; display: flex; background: rgb(4 6 8 / .72); } .deck[hidden] { display: none; }
.deck button { width: 44px; height: 44px; padding: 0; display: grid; place-items: center; border: 1px solid var(--line); background: none; color: var(--soft); touch-action: manipulation; } .deck button + button { margin-left: -1px; }
.deck button:hover { color: var(--bone); border-color: var(--dim); z-index: 1; position: relative; } .deck button:disabled { color: var(--faint); border-color: var(--line); cursor: default; } .deck svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 1.5; }
.marks { transition: opacity .18s; } .marks.away { opacity: 0; } @media (prefers-reduced-motion: reduce) { .marks { transition: none; } }`;function Wh(i,e,t){let n=1,r=0,s=0,a=1,o=null,l=6,c=null,h=null,u=null,f=null,d=null,p=new Map,m=document.createElement("div"),v={};m.className="deck",m.setAttribute("role","group");for(let[_,A]of O0){let k=v[_]=document.createElement("button");k.type="button",k.dataset.zoom=_,k.innerHTML=F0(A),k.onclick=()=>_==="home"?w():E(_==="in"?1.5:1/1.5),m.append(k)}let g=()=>{let _=U0[document.documentElement.lang.startsWith("zh")?"zh":"en"];m.setAttribute("aria-label",_.deck);for(let A in v)v[A].title=_[A],v[A].setAttribute("aria-label",_[A])},y=_=>{let A=i.getBoundingClientRect();return[_.clientX-A.left,_.clientY-A.top]},b=([_,A])=>[(_-o.fx-r)/n,(A-o.fy-s)/n],x=()=>{let _=n<=1?0:Math.min(n,2.2*(n-1))/2;r=zi(r,-o.fw*_,o.fw*_),s=zi(s,-o.fh*_,o.fh*_)},S=()=>{v.in.disabled=(c?.z??n)>l*.999,v.out.disabled=(c?.z??n)<.5*1.001};function T(_,A=[o.fx,o.fy]){let k=zi(_,.5,l);k>1.3&&k>n&&e.settle(),c={z:k,m:A,q:b(A)},S(),t()&&C(1),e.wake()}let E=_=>o&&T((c?.z??n)*_);function w(_){if(_){c=h=u=f=null,n=1,r=s=0,S();return}o&&(c={z:1,home:!0,pose:e.turning()?null:e.rest()},S(),t()&&C(1),e.wake())}function C(_){if(!c||!o)return!1;let A=t()?1:1-Math.exp(-_*13),k=c,z=Math.abs(Math.log(k.z/n));if(n=z<.002||A===1?k.z:n*(k.z/n)**A,k.home?(r*=1-A,s*=1-A,z=Math.max(z,(Math.abs(r)+Math.abs(s))/400)):(r=k.m[0]-o.fx-k.q[0]*n,s=k.m[1]-o.fy-k.q[1]*n),k.pose){let[F,W]=e.pose(),$=Math.PI*2,j=((k.pose[0]-F)%$+$*1.5)%$-Math.PI,le=k.pose[1]-W;Math.abs(j)+Math.abs(le)<.003||A===1?e.pose(k.pose[0],k.pose[1]):(e.pose(F+j*A,W+le*A),z=1)}return(z<.002||A===1)&&(n=k.z,k.home&&(r=s=0),c=null),x(),S(),!0}let I=_=>_.stopImmediatePropagation(),R={capture:!0},D=([_,A])=>Math.hypot(_[0]-A[0],_[1]-A[1]),P=([_,A])=>[(_[0]+A[0])/2,(_[1]+A[1])/2];i.addEventListener("pointerdown",_=>{if(!o)return;let A=y(_);if(c?.pose&&(c.pose=null),_.pointerType==="touch"){if(p.set(_.pointerId,A),p.size>1){if(I(_),f=d=null,p.size===2){e.hold(),c=null;let k=[...p.values()];h={d:Math.max(20,D(k)),z:n,q:b(P(k))};for(let z of p.keys())try{i.setPointerCapture(z)}catch{}}return}}else if(n>1&&(_.button===1||_.button===2||_.button===0&&_.shiftKey)){I(_),_.preventDefault(),c=null,u={p:A,x:r,y:s,id:_.pointerId};try{i.setPointerCapture(_.pointerId)}catch{}return}d=_.button?null:{p:A,at:_.timeStamp}},R),i.addEventListener("pointermove",_=>{if(p.has(_.pointerId)){if(p.set(_.pointerId,y(_)),h&&p.size===2){I(_);let A=[...p.values()],k=P(A);n=zi(h.z*D(A)/h.d,.5,l),r=k[0]-o.fx-h.q[0]*n,s=k[1]-o.fy-h.q[1]*n,x(),S(),e.moved()}}else if(u?.id===_.pointerId){I(_);let A=y(_);r=u.x+A[0]-u.p[0],s=u.y+A[1]-u.p[1],x(),e.moved()}},R);let N=_=>{if(p.delete(_.pointerId),h){I(_),p.size<2&&(h=null),d=f=null;return}if(u){I(_),u=null;return}let A=y(_),k=d;if(d=null,_.type!=="pointerup"||!k||D([A,k.p])>8||_.timeStamp-k.at>300){f=null;return}f&&_.timeStamp-f.at<350&&D([A,f.p])<26?(f=null,w()):f={p:A,at:_.timeStamp}};i.addEventListener("pointerup",N,R),i.addEventListener("pointercancel",N,R),i.addEventListener("contextmenu",_=>{n>1&&_.preventDefault()}),i.addEventListener("wheel",_=>{if(!o||o.scrolls&&!_.ctrlKey)return;_.preventDefault();let A=zi(_.deltaY*[1,16,400][_.deltaMode],-240,240);T((c?.z??n)*Math.exp(-A*(_.ctrlKey?.01:.002)),y(_))},{passive:!1});for(let _ of["touchstart","touchmove"])i.addEventListener(_,A=>{A.touches.length>1&&A.cancelable&&A.preventDefault()},{passive:!1});for(let _ of["gesturestart","gesturechange"])i.addEventListener(_,A=>A.preventDefault());return document.addEventListener("keydown",_=>{if(!o||!e.live()||!i.isConnected||_.ctrlKey||_.metaKey||_.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(_.target.tagName))return;let A={"+":1.5,"=":1.5,"-":1/1.5,_:1/1.5,0:0}[_.key];A!==void 0&&(_.preventDefault(),A?E(A):w())}),g(),{el:m,by:E,home:w,step:C,words:g,get z(){return n},get max(){return l},get ppm(){return a},get moving(){return!!c},get at(){return[r,s]},get plain(){return n>.85&&n<1.12&&Math.abs(r)+Math.abs(s)<40},get slow(){return Math.max(1,n)},fit(_,A){if(_!==o){o&&(r*=_.fw/o.fw,s*=_.fh/o.fh);let k=_.scrolls;m.style.cssText=k?"right:10px;bottom:10px":`left:${_.fx.toFixed(1)}px;top:${(_.fy+_.fh/2).toFixed(1)}px;transform:translate(-50%,-100%)`}o=_,a=A,l=zi(520/A,6,12),n>l&&(n=l),x(),S()},view(_){_.setViewOffset(o.w*n,o.h*n,o.w*n/2-o.fx-r,o.h*n/2-o.fy-s,o.w,o.h)}}}var qh=1.8,B0={zh:{hull:"车体长",gun:"含炮管",long:"长",body:"机身长",wide:"宽",high:"高",tall:"身高",stood:"站直身高",rotor:"旋翼直径",man:"人",m:"米",on:"标尺",aria:"标尺，单位米"},en:{hull:"Hull",gun:"With gun",long:"Length",body:"Fuselage",wide:"Width",high:"Height",tall:"Height",stood:"Standing",rotor:"Rotor",man:"Man",m:"m",on:"Ruler",aria:"Ruler, in metres"}},Yh=`
.sizes { position: absolute; inset: 0; pointer-events: none; z-index: 1; overflow: hidden; } .sizes svg { position: absolute; inset: 0; width: 100%; height: 100%; } .sizes path { fill: none; stroke: var(--bone); stroke-width: 1; opacity: .8; } .sizes path.thin { opacity: .34; }
.sizes div { position: absolute; left: 0; top: 0; display: flex; align-items: baseline; gap: 4px; padding: 0 5px; white-space: nowrap; background: rgb(4 6 8 / .72); color: var(--soft); font: 12px/1.5 var(--sans); } .sizes b { font: 700 18px/1.25 var(--cond); font-variant-numeric: tabular-nums; color: var(--bone); } .sizes .man { color: var(--dim); } .sizes .man b { font-size: 14px; color: var(--soft); }
.deck .gauge { width: auto; padding: 0 12px; display: flex; align-items: center; gap: 7px; font: 13px/1 var(--sans); } .deck .gauge.on { color: var(--bone); box-shadow: inset 0 -2px 0 var(--bone); }
@media (max-width: 700px) { .sizes b { font-size: 15px; } .sizes div { font-size: 11px; gap: 3px; padding: 0 3px; } }`,mn=new M;function aa(i,e){let t=i.userData,n=[],r=[];i.updateMatrixWorld(!0);let s=i.matrixWorld.clone().invert();if(i.traverse(a=>{if(!a.isMesh||!a.visible||a===t.fx||t.extra?.includes(a))return;a.skeleton?.update();let o=a.geometry,l=o.attributes.position.count,c=n.length/3,h=s.clone().multiply(a.matrixWorld),u=o.index?.array,f=u?u.length:l;for(let d=0;d<l;d++)a.getVertexPosition(d,mn).applyMatrix4(h),n.push(mn.x,mn.y,mn.z);for(let d=0;d<f;d++)r.push(c+(u?u[d]:d))}),e)for(let a=0;a<n.length;a+=3)e(n[a],n[a+1],n[a+2])&&(n[a]=NaN);return{P:n,F:r}}function ul({P:i,F:e},t){let n=[],r=[];for(let a=0;a<e.length;a+=3){let[o,l,c]=[e[a]*3,e[a+1]*3,e[a+2]*3],h=((i[l+2]-i[o+2])*(i[c]-i[o])-(i[l]-i[o])*(i[c+2]-i[o+2]))/2;if(!(h>0))continue;let u=(i[o+1]+i[l+1]+i[c+1])/3,f=Math.max(0,Math.round(u*50));n[f]=(n[f]??0)+h,r[f]=Math.max(r[f]??0,u)}let s=0;for(let a=n.length-1;a>=0;a--)if((s+=n[a]??0)>=t)return r[a];return 0}var yt=(i,e,t=()=>!0)=>{let n=1e9,r=-1e9;for(let s=0;s<i.length;s+=3){let a=i[s+e];a===a&&t(i[s],i[s+1],i[s+2])&&(a<n&&(n=a),a>r&&(r=a))}return[n,r]};function z0(i,e){i.updateMatrixWorld(!0);let t=i.userData,n=e.split(".")[0],r=c=>t.parts?.[c]&&i.worldToLocal(t.parts[c].getWorldPosition(new M));if(n==="owl"){let c=aa(i),h=["rotorL","rotorR"].map(r).filter(m=>m&&m.y>3),u=h[0],f=c.P,d=0;if(!u)return null;for(let m=0;m<f.length;m+=3)Math.abs(f[m]-u.x)>1.6&&Math.abs(f[m+1]-u.y)<.4&&(d=Math.max(d,Math.hypot(f[m]-u.x,f[m+2]-u.z)));let p=(m,v)=>h.every(g=>v<g.y-.4||v>g.y+.3);return{x:yt(f,0,p),z:yt(f,2,p),y:ul(c,.03),rotor:[u.x,Math.max(...h.map(m=>m.y)),u.z,d]}}if(n==="wick"){let c=r("drone"),h=aa(i,c&&((d,p,m)=>p>c.y-.35&&Math.hypot(d-c.x,m-c.z)<1.5)),u=t.mats?.indexOf("w.face")??-1,f=0;if(u>=0){let d=t.body.geometry.attributes.aS,p=t.body.matrix,m=Object.keys(t.parts).filter(g=>/^m\d/.test(g)).map(r),v=t.body.geometry.attributes.position;for(let g of m){let y=0,b=0,x=0;for(let S=0;S<d.count;S++)Math.round(d.getX(S))===u&&(mn.fromBufferAttribute(v,S).applyMatrix4(p),Math.hypot(mn.x-g.x,mn.z-g.z)<.55&&(y++,b+=mn.x,x+=mn.z));y&&(f=Math.max(f,yt(h.P,1,(S,T,E)=>Math.hypot(S-b/y,E-x/y)<.13)[1]))}}return{x:yt(h.P,0),z:yt(h.P,2),y:f||ul(h,.004),man:!0}}if(t.tall){let c=aa(t.body).P,h=t.body.scale.x,u=t.body.position;return{x:yt(c,0).map(f=>f*h+u.x),z:yt(c,2).map(f=>f*h+u.z),y:t.tall,man:!0,foe:!0,stood:!0}}let s=aa(i),a=s.P;if(!t.hull&&!/^(anvil|rain|herd|mule)$/.test(n)){let c=yt(a,1);return{x:yt(a,0),z:yt(a,2),y:c[1]-Math.max(0,c[0]),man:!/^(boss|dog|charger|siege)$/.test(n),foe:!0}}let o=yt(a,2),l=yt(a,2,c=>Math.abs(c)>.4)[1];return{x:yt(a,0),z:o,hull:o[1]-l>.15?l:null,y:ul(s,.03)}}var Xh=[[0,1.8],[.05,1.79],[.085,1.745],[.095,1.68],[.083,1.61],[.055,1.56],[.055,1.5],[.13,1.47],[.2,1.43],[.235,1.35],[.255,1.18],[.275,1],[.29,.84],[.275,.74],[.24,.74],[.225,.84],[.213,1],[.19,1.19],[.165,1.05],[.175,.92],[.178,.74],[.16,.5],[.15,.28],[.125,.08],[.17,0],[.06,0],[.055,.1],[.052,.3],[.045,.5],[.018,.8]];function Zh(i,e){let t={uA:{value:new he},uS:{value:new he}},n=new kt({color:new Z(Ce.bone).multiplyScalar(.5),transparent:!0,opacity:.6,depthWrite:!1,side:Ze,forceSinglePass:!0});n.onBeforeCompile=R=>{Object.assign(R.uniforms,t),R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aB;attribute float aV;uniform vec2 uA,uS;varying float vA;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z+=uS.x;vA=aV<1.5?uA.x:uA.y;`).replace("#include <project_vertex>","vec4 mvPosition=modelViewMatrix*vec4(transformed,1.);mvPosition.xyz+=(viewMatrix*vec4(aB.x+uS.y,aB.y,0.,0.)).xyz;gl_Position=projectionMatrix*mvPosition;"),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
varying float vA;`).replace("#include <color_fragment>","diffuseColor.a*=vA;if(diffuseColor.a<.01)discard;")},n.customProgramCacheKey=()=>"ruler";let r=new ze(new _e,n);r.frustumCulled=!1,r.renderOrder=2,r.visible=!1,i.add(r);let s=document.createElement("div"),a=document.createElementNS("http://www.w3.org/2000/svg","svg"),[o,l]=["thin",""].map(R=>{let D=document.createElementNS("http://www.w3.org/2000/svg","path");return R&&D.setAttribute("class",R),a.append(D),D}),c=document.createElement("button"),h=new Map;s.className="sizes",s.setAttribute("role","img"),c.type="button",c.className="gauge",c.onclick=()=>T({on:!u});let u=!0,f=null,d=0,p=0,m=[],v=[];function g(){let{X:R,Z:D,y:P,hull:N,rotor:_,man:A,foe:k}=f,z=f.s,F=[];if(!A&&!k)for(let[W,$,j]of[[1,R[1],1],[2,R[0],-1]]){let le=(L,q,B,Y)=>F.push({key:L,side:W,m:B-D[0],a:[$,0,q],b:[$,0,B],n:[j,0,0],gap:Y*z});N?(le("hull",D[0],N,.45),le("gun",D[0],D[1],1.05)):le(_?"body":"long",D[0],D[1],.45)}if(!A&&!k)for(let[W,$,j]of[[3,N??D[1],1],[4,D[0],-1]])F.push({key:"wide",side:W,m:R[1]-R[0],a:[R[0],0,$],b:[R[1],0,$],n:[0,0,j],gap:.45*z});for(let W of[1,2])F.push({key:f.stood?"stood":A?"tall":"high",side:W,m:P,a:[f.post[W-1],0,f.pz],b:[f.post[W-1],P,f.pz],up:!0});return _&&F.push({key:"rotor",side:0,m:_[3]*2,disc:_}),F}function y(){let R=[],D=[],P=[],N=[...Xh,...Xh.slice(1).reverse().map(([z,F])=>[-z,F])],_=lr.triangulateShape(N.map(z=>new he(...z)),[]);for(let z of[1,2])for(let F of _)for(let W of F)R.push(f.stand[z-1],0,f.pz),D.push(...N[W]),P.push(z);let A=new _e,k=(z,F,W)=>A.setAttribute(z,new te(F,W));k("position",R,3),k("aB",D,2),k("aV",P,1),r.geometry.dispose(),r.geometry=A}let b=()=>B0[document.documentElement.lang.startsWith("zh")?"zh":"en"],x=(R,D)=>R.toFixed(D?2:1);function S(){let R=b();c.innerHTML='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M+2 7h16v6H2zM+5 7v3M+8 7v2M+11 7v3M+14 7v2"/></svg>',c.append(R.on),c.title=R.aria,c.setAttribute("aria-label",R.aria),c.disabled=!f,c.classList.toggle("on",u&&!!f),c.setAttribute("aria-pressed",String(u));let D=u&&!!f;if(s.style.display=D?"":"none",r.visible=D,!f)return;m=g(),v=[...[...new Set(m.map(N=>N.key))],"man"].map(N=>{let _=m.find(z=>z.key===N),A=document.createElement("div"),k=document.createElement("b");return k.textContent=_?x(_.m,f.man):x(qh,!0),A.dataset.size=N,_||(A.className="man"),A.append(...document.documentElement.lang.startsWith("zh")||_?[R[N]]:[R.man],k,R.m),{key:N,e:A,w:0,t:.5}}),s.setAttribute("aria-label",v.slice(0,-1).map(N=>N.e.textContent).join(" · ")),s.replaceChildren(a,...v.map(N=>N.e))}function T(R){u=R.on??u,S(),e.wake()}let E=new M,w=(R,D,P)=>{let N=0,_=1,A=[D[0]-R[0],D[1]-R[1]];for(let[k,z]of[[-A[0],R[0]-P[0]],[A[0],P[2]-R[0]],[-A[1],R[1]-P[1]],[A[1],P[3]-R[1]]])if(k)k<0?N=Math.max(N,z/k):_=Math.min(_,z/k);else if(z<0)return null;return N<_?[N,_]:null},C=(R,D)=>R[0]<D[2]+4&&D[0]<R[2]+4&&R[1]<D[3]+2&&D[1]<R[3]+2,I=R=>{let D=Math.min(1,Math.max(0,(R+.05)/.1));return D*D*(3-2*D)};return{el:s,btn:c,set:T,words:S,mesh:r,get on(){return u},get sizes(){return f&&Object.fromEntries(m.map(R=>[R.key,R.m]))},strip(){f=null,m=[],r.visible=!1,S()},dress(R,D,P,N){if(N.fly||/^wick/.test(D)&&!R.userData.fine){f=null,S();return}let _=D+!!R.userData.fine,A=h.get(_);if(A||h.set(_,A=z0(R,D)),!A){f=null,S();return}let k=A.x.map(q=>q+P[0]),z=A.z.map(q=>q+P[1]),F=Math.min(3,Math.max(.6,N.r/5.2)),W=A.man||A.foe,$=A.rotor?.2:W?.1+.1*F:.35*F,j=A.stood?z[0]+.2:/^(walker|dog)/.test(D)?z[1]-.2:W?(z[0]+z[1])/2-(z[1]-z[0])*.3:z[0]-.3,le=[k[1]+$,k[0]-$],L=.42+.1*F;f={...A,X:k,Z:z,s:F,hull:A.hull&&A.hull+P[1],rotor:A.rotor&&[A.rotor[0]+P[0],A.rotor[1],A.rotor[2]+P[1],A.rotor[3]],pz:j,lim:N.r-.3-.1*F,post:le,stand:[le[0]+L,le[1]-L]},y(),S()},aim(R,D,P){if(!f)return;d=p=0;{let _=Math.cos(R),A=Math.sin(R),k=f.stand[-A>=0?0:1],z=k*_+f.pz*A,F=D.h/2/Math.tan(13*Math.PI/180)/P,W=D.half/P*(1-(f.pz*_-k*A)/F)-.5,$=Math.min(f.lim,W);Math.abs(z)>$&&Math.abs(A)>.15&&(d=Math.min(f.pz<0?-f.pz:0,Math.max(0,(Math.sign(z)*$-k*_)/A-f.pz)));let j=z+d*A;p=Math.sign(j)*Math.min(0,W-Math.abs(j))}t.uS.value.set(d,p);let N=I(-Math.sin(R));t.uA.value.set(N,1-N)},frame(R,D,P,N){if(!f||!u)return;let _=f.s,A=B=>!B.side||[-Math.sin(D),Math.sin(D),Math.cos(D),-Math.cos(D)][B.side-1]>=0,k=([B,Y,V])=>(E.set(B,Y,V).applyMatrix4(i.matrixWorld).project(R),[(E.x*.5+.5)*P.w,(.5-E.y*.5)*P.h]),z=[Math.max(4,P.fx-P.half),4,Math.min(P.w-4,P.fx+P.half),P.scrolls?P.h-58:P.fy+P.fh/2-50],F="",W="",$=[...N],j=Math.sin(D),le=Math.cos(D),L=(B,Y)=>`M${B[0].toFixed(1)} ${B[1].toFixed(1)}L${Y[0].toFixed(1)} ${Y[1].toFixed(1)}`,q=(B,Y)=>{let V=Math.hypot(Y[0]-B[0],Y[1]-B[1])||1,K=[-(Y[1]-B[1])/V*5,(Y[0]-B[0])/V*5];F+=L(B,Y);for(let ne of[B,Y])F+=L([ne[0]-K[0],ne[1]-K[1]],[ne[0]+K[0],ne[1]+K[1]])};for(let B of v){let Y=B.key==="man"?null:m.find(Q=>Q.key===B.key&&A(Q));B.w||=B.e.offsetWidth,B.h||=B.e.offsetHeight;let V,K,ne,we=0,Ae=null;if(Y)if(Y.disc){let[Q,ce,ee,se]=Y.disc,He=ce+.5;V=k([Q-se*le,He,ee-se*j]),K=k([Q+se*le,He,ee+se*j]),ne=[0,-1];for(let xe of[-1,1])W+=L(k([Q+xe*se*le,ce,ee+xe*se*j]),k([Q+xe*se*le,He+.15,ee+xe*se*j]))}else if(Y.up){let Q=ce=>k([ce[0]+p*le,ce[1],ce[2]+d+p*j]);V=Q(Y.a),K=Q(Y.b),!f.man&&!f.foe&&(W+=L(k([Y.side===1?f.X[1]:f.X[0],Y.m,Y.a[2]+d]),K)),q(V,K),V=K,ne=[0,-1]}else{let Q=Y.gap,ce=(xe,Xe)=>k([xe[0]+Y.n[0]*Xe,0,xe[2]+Y.n[2]*Xe]);V=ce(Y.a,Q),K=ce(Y.b,Q);for(let xe of[Y.a,Y.b])W+=L(ce(xe,.1),ce(xe,Q+.16*_));let ee=ce(Y.a,Q+_),se=V,He=Math.hypot(ee[0]-se[0],ee[1]-se[1])||1;ne=[(ee[0]-se[0])/He,(ee[1]-se[1])/He],we=Math.hypot(V[0]-K[0],V[1]-K[1])<26?1:0}else{let Q=-Math.sin(D)>=0?0:1,ce=ee=>k([f.stand[Q]+p*le,ee,f.pz+d+p*j]);Ae=[ce(0),[...ce(qh),-1]],V=K=Ae[0],ne=[0,1]}Y&&V!==K&&q(V,K);let qe=Q=>Q[0]>z[0]&&Q[0]<z[2]&&Q[1]>z[1]&&Q[1]<z[3],Re=V===K,Ne=Re?[0,1]:w(V,K,z),Ee=null;if(Ne&&!we)for(let Q of Re?Ae??[V]:[B.t,.5,.36,.64,.22,.78,.1,.9]){if(Re){if(V=K=Q,!qe(V))continue;Q[2]&&(ne=[0,Q[2]])}let ce=Ne[0]+(Ne[1]-Ne[0])*(Re?0:Q),ee=(Math.abs(ne[0])*B.w+Math.abs(ne[1])*B.h)/2+5,se=Math.min(z[2]-B.w/2,Math.max(z[0]+B.w/2,V[0]+(K[0]-V[0])*ce+ne[0]*ee)),He=Math.min(z[3]-B.h/2,Math.max(z[1]+B.h/2,V[1]+(K[1]-V[1])*ce+ne[1]*ee)),xe=[se-B.w/2,He-B.h/2,se+B.w/2,He+B.h/2];if(!$.some(Xe=>C(xe,Xe))){Ee=xe,Re||(B.t=Q);break}}B.e.style.visibility=Ee?"":"hidden",Ee&&($.push(Ee),B.e.style.transform=`translate(${Ee[0].toFixed(1)}px,${Ee[1].toFixed(1)}px)`)}a.style.clipPath=`inset(0 ${(P.w-z[2]).toFixed(0)}px ${(P.h-z[3]).toFixed(0)}px ${z[0].toFixed(0)}px)`,l.setAttribute("d",F),o.setAttribute("d",W)}}}var Kh={r:5.2,h:3.4,y:1.3,yaw:0,marks:[]},fl=20,H0=16e5,dl=26,bt=Math.PI/180,Jh=i=>i*i*(3-2*i),oa=(i,e,t)=>Math.min(t,Math.max(e,i)),V0={arsenal:{night:!0,env:[[.42,.6,.8],.22],floor:["#5f584f","#c8b49a"],line:Ce.lamp,ex:Ph},foes:{hemi:["#b4c0cc","#1a1d20",.8],key:["#dbe9ff",3.4,[-2.5,12,4]],rim:["#b8341a",1.6,[7,3,-7]],fill:["#c4d0dc",1.4,[-5,2.5,9]],env:[[.85,.92,1],.45],floor:["#3b3f43","#a9b6c2"],line:Ce.cold,ex:1.08}},G0=.5,la=i=>new Z(i).convertLinearToSRGB();function Qh([i,e,t]){let s=new Uint16Array(131072),a=Hn.toHalfFloat,o=a(1);for(let c=0;c<128;c++)for(let h=0;h<256;h++){let u=c/128,f=h/256,d=u>.72&&u<.8&&(f>.08&&f<.3||f>.58&&f<.8)?9:u>.5?.22+.5*(u-.5):.05+.1*u,p=(c*256+h)*4;s[p]=a(d*i),s[p+1]=a(d*e),s[p+2]=a(d*t),s[p+3]=o}let l=new Gn(s,256,128,Kn,gr);return l.mapping=wo,l.magFilter=l.minFilter=Li,l.needsUpdate=!0,l}var W0="#31383f",q0="#24292e",X0="#14181c";function Y0(){let i={uLine:{value:new Z},uR:{value:5},uFoe:{value:0},uFlat:{value:0},uClip:{value:new he(0,1e5)},uGround:{value:la(q0)},uShade:{value:la(X0)},uTint:{value:new Z},uInk:{value:new Z(Ce.ink).convertLinearToSRGB()}},e=new Ut({transparent:!0,depthWrite:!1,dithering:!0});e.onBeforeCompile=r=>{Object.assign(r.uniforms,i),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=(modelMatrix*vec4(position,1.)).xz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vQ;uniform vec3 uLine,uTint,uInk,uGround,uShade;uniform vec2 uClip;uniform float uR,uFoe,uFlat;float ln(float d,float w){float a=fwidth(d)+1e-5;return 1.-smoothstep(w,w+a*1.4,abs(d));}`).replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`).replace("#include <opaque_fragment>",`float r=length(vQ),W=uR*.004,mark;outgoingLight=uTint*dot(outgoingLight,vec3(.08,.3,.1));
        if(uFoe<.5){float a=atan(vQ.y,vQ.x)/6.2831853,n=72.,k=fract(a*n+.5)-.5,l=mod(floor(a*n+.5),6.)<.5?.07:.03,arc=abs(k)/n*6.2831853*r;
          mark=ln(r-uR,W)+(1.-smoothstep(W,W*2.,arc))*step(uR,r)*step(r,uR*(1.+l));
          mark=clamp(mark,0.,1.)*.5;}
        else{vec2 c=abs(vQ);float s=max(c.x,c.y);mark=ln(s-uR*.86,W)*.42;outgoingLight*=mix(.35,1.,1.-smoothstep(uR*.84,uR*.9,s));}
        float far=1.-smoothstep(uR*.9,uR*2.3,r);outgoingLight+=uLine*mark*(uFoe<.5?.5:.45);
        #include <opaque_fragment>`).replace("#include <premultiplied_alpha_fragment>","gl_FragColor=vec4(mix(uInk,gl_FragColor.rgb,far*far),1.);").replace("#include <dithering_fragment>",`#include <dithering_fragment>
        if(uFlat>.5){vec2 c=abs(vQ);float s=max(c.x,c.y),on=step(uClip.x,gl_FragCoord.x)*step(gl_FragCoord.x,uClip.y);gl_FragColor=vec4(mix(mix(uShade,uGround,step(.5,getShadowMask())),uLine,ln(s-uR*.86,uR*.004)*.42),on*(1.-smoothstep(0.,fwidth(vQ.y),c.y-uR*.864)));}`)};let t=new Xn(1,1).rotateX(-Math.PI/2),n=new ze(t,e);return n.receiveShadow=!0,n.renderOrder=-2,n.userData.own=i,n}function Z0(){let i=new At({transparent:!0,depthWrite:!1,uniforms:{uC:{value:new Z(Ce.cold)},uK:{value:1}},vertexShader:"varying vec2 q;void main(){q=position.xy*2.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform vec3 uC;uniform float uK;void main(){vec2 h=vec2(.2,.62),w=fwidth(q),d=(abs(q)-h)/w;float in_=step(max(d.x,d.y),0.),foot=smoothstep(-1.,-.5,q.y);
      float edge=(1.-smoothstep(.6,1.6,abs(q.x-h.x)/w.x))*step(abs(q.y),h.y)*foot+(1.-smoothstep(.5,1.4,abs(q.y-h.y)/w.y))*step(abs(q.x),h.x)*.4;
      float g=length(vec2((q.x-h.x*.4)*1.15,(q.y-.05)*.9)),halo=pow(max(1.-g,0.),2.)*.12*uK*(1.-in_*.82)*foot;gl_FragColor=vec4(uC*(edge*.75+halo),0.);}`});i.blending=Ci,i.blendSrc=Di,i.blendDst=Zn;let e=new ze(new Xn(2.4,2).translate(0,-.5,0),i);return e.renderOrder=-1,e}function K0(){let i=new At({depthTest:!1,depthWrite:!1,uniforms:{uBox:{value:new We},uThin:{value:1},uWall:{value:la(W0)},uLine:{value:la(Ce.cold)}},vertexShader:"void main(){gl_Position=vec4(position.xy*2.,0.,1.);}",fragmentShader:"uniform vec4 uBox;uniform float uThin;uniform vec3 uWall,uLine;void main(){vec2 p=gl_FragCoord.xy;if(p.x<uBox.x||p.x>uBox.y||p.y<uBox.z)discard;gl_FragColor=vec4(mix(uWall,uLine,step(abs(p.x-uBox.w),uThin*.5)*.62),1.);}"}),e=new ze(new Xn(1,1),i);return e.frustumCulled=!1,e.renderOrder=-3,e}function J0(i,e=-1){let t=new kt({color:"#ffffff",vertexColors:!0,side:Ze,toneMapped:!1}),n=i.attributes.aS?"aS.z":"aE";return t.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute ${i.attributes.aS?"vec4 aS":"float aE"};varying float vLit;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLit=step(1.,${n})*step(color.g*2.,color.r)${e<0?"":`*step(.5,abs(skinIndex.x-${e}.))`};`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vLit;`).replace("#include <color_fragment>","diffuseColor.rgb=mix(vec3(.0006,.0009,.0012),vec3(.782,.051,.030),step(.5,vLit));")},t.customProgramCacheKey=()=>"outline"+n+e,t}function pl(i,e){let t=globalThis.LS3.WebGLRenderer,n=new t({canvas:i,antialias:!0,alpha:!0,stencil:!1,powerPreference:"low-power"});n.shadowMap.enabled=!0,n.shadowMap.type=Ps,n.shadowMap.autoUpdate=!1,n.toneMapping=Ii,n.setClearColor(0,0);let r=new tr,s=new Ri(dl,1,.5,200),a=new Yn,o=new on,l=new on,c=new on,h=Y0(),u=Z0(),f=K0(),d=new Je,p=new kt({color:"#010203",side:Ze}),m={},v=Nh(r,d),g=new Map,y=new Set;s.layers.enable(1),o.castShadow=!0,o.shadow.mapSize.setScalar(1024),o.shadow.normalBias=.03,o.shadow.bias=-4e-4,o.shadow.radius=3,r.add(a,o,o.target,l,l.target,c,c.target,h,u,f,d),v.show(!1);let b=null,x=null,S=null,T=[],E=0,w=0,C=0,I=0,R=0,D=!1,P=!1,N=null,_=0,A=null,k=!1,z=0,F=matchMedia("(prefers-reduced-motion: reduce)").matches,W=new M,$=new M,j=new ae,le=new kt({color:"#ffffff",side:Ze,toneMapped:!1}),L=[],q=0,B=!1,Y=[0,0],V=Wh(i,{wake:()=>xe(),moved(){ee(),P=!0,xe()},hold(){Xe(),N=null,_=0},settle:()=>Xe(),turning:()=>D,live:()=>k,rest:()=>[S.yaw*bt,qe(S)],pose(U,X){if(U===void 0)return[E,w];E=U,w=X}},()=>F),K=Zh(d,{wake(){P=!0,xe()}});function ne(){if(!x)return;d.remove(x);let U=x.userData;U.dark?.forEach(X=>X.dispose()),L=[],q=0,U.drop?U.drop():x.traverse(X=>{X.isMesh&&(X.geometry.dispose(),X.skeleton?.dispose())}),x=null,T=[]}function we(U){let X=Vh(U),ie=zt[U],pe=X.userData;if(!ie.mates)return X;let[oe,Oe]=Ht[U].at,fe=Hh(U,ie.mates),Be=pe.drop,J=pe.body.geometry.attributes.position,ve=fe.userData.points();for(let Se of X.children)Se.position.x+=oe,Se.position.z+=Oe;X.add(fe);for(let Se=0;Se<J.count;Se+=5)ve.push(new M().fromBufferAttribute(J,Se).multiplyScalar(pe.body.scale.x).add(pe.body.position));return Object.assign(pe,{more:fe,hull:null,points:ve,drop(){Be(),fe.userData.drop()}}),X}function Ae(U,X,ie,pe){let oe=[U,X,ie].join(),Oe=!ie&&!pe&&y.has(U);if(oe===b&&Oe===!!x?.userData.fine)return P=!0,xe(),!0;let fe=pe&&zt[U].few?{...zt[U],...zt[U].few,marks:[]}:Oe?{...zt[U],...Ht[U]}:Ht[U]?.was?{...zt[U],marks:Ht[U].was}:zt[U];if(!Oe&&!fe.files.every(th))return!1;let Be=oe===b&&{yaw:E,pitch:w,t:R,speed:_,turning:D};ne(),b=oe,S=fe,x=Oe?g.get(U)??we(U):fe.make(),g.delete(U);let J=x.userData;if(J.fine=Oe,fe.fly&&(x.position.y=fe.fly,J.setAltitude?.(fe.fly-.05)),ie){if(J.body.material=p,fe.slab&&!pe){let ve=fe.hush?J.body.skeleton.bones.findIndex(Se=>Se.name===fe.hush):-1;J.dark=[J0(J.body.geometry,ve)],J.body.material=J.dark[0]}J.fx&&(J.fx.visible=!1)}return fe.night&&!ie&&!Oe&&J.body.material.color.setScalar(G0),pe||Re(),T=fe.marks.map(([ve,Se,dt,st])=>{let at=new ye;return at.position.set(Se,dt,st),(J.parts?.[ve]??x).add(at),at}),d.add(x),Ee(X,ie),E=fe.yaw*bt,w=qe(fe),R=0,_=0,D=!F,Be?{yaw:E,pitch:w,t:R,speed:_,turning:D}=Be:V.home(!0),ie||pe?K.strip():K.dress(x,U,Y,fe),P=!0,ee(),xe(),!0}let qe=U=>(U.pitch??(b?.split(",")[1]==="arsenal"?7:15))*bt;function Re(){let U=x.userData;if(U.hull){Y=[-U.mid[0],-U.mid[1]],x.position.x=Y[0],x.position.z=Y[1],L=U.hull,q=Math.max(...L.map(J=>J[1]));return}let X=U.points??[],ie=x.userData.fx;x.updateMatrixWorld(!0),U.points||x.traverse(J=>{if(!J.isMesh||J===ie)return;J.skeleton?.update();let ve=J.geometry.attributes.position.count;for(let Se=0;Se<ve;Se++)X.push(J.getVertexPosition(Se,new M).applyMatrix4(J.matrixWorld).applyMatrix4(j))});let pe=0,oe=0,Oe=()=>X.reduce((J,ve)=>Math.hypot(ve.x-pe,ve.z-oe)>Math.hypot(J.x-pe,J.z-oe)?ve:J,X[0]);for(let J=1;J<60;J++){let ve=Oe();pe+=(ve.x-pe)/(J+1),oe+=(ve.z-oe)/(J+1)}x.position.x-=pe,x.position.z-=oe,Y=[-pe,-oe];{let J=X.filter(Se=>Se.y<1),ve=Se=>{let dt=J.reduce((at,Vi)=>Math.min(at,Vi[Se]),1e9),st=J.reduce((at,Vi)=>Math.max(at,Vi[Se]),-1e9);return[(dt+st)/2,(st-dt)/2]};if(J.length){let[Se,dt]=ve("x"),[st,at]=ve("z");U.foot=[Se,st,dt,at]}}let fe=Math.max(S.h,.1)/24,Be=new Map;for(let J of X){let ve=Math.floor(J.y/fe),Se=Math.hypot(J.x-pe,J.z-oe);Se>(Be.get(ve)??0)&&Be.set(ve,Se)}L=[...Be].flatMap(([J,ve])=>[[J*fe,ve],[(J+1)*fe,ve]]),q=Math.max(...L.map(J=>J[1]))}function Ne(U){ne(),V.home(!0),K.strip(),b=[null,U].join(),S=Kh,Ee(U,!1),w=qe(Kh),D=!1,_=0,P=!0,ee(),xe()}function Ee(U,X){let ie=S,pe=ie.night&&!X?"arsenal":U,oe=V0[pe],Oe=ie.dim??[],fe=!!oe.night&&!X;B=!!X;for(let dt of[a,o,l,c,h])dt.visible=!fe;if(v.show(fe),n.toneMapping=fe?mr:Ii,u.visible=U==="foes"&&!X&&!fe,f.visible=B,fe){v.size(ie.r,ie.y,ie.fill),v.dress(ie.mates?{foot:[0,0,-1,-1]}:x?.userData??{foot:[0,0,0,0]},Y,ie.r),r.environment=m[pe]??=Qh(oe.env[0]),r.environmentIntensity=oe.env[1],n.toneMappingExposure=oe.ex;return}if(oe.night)return;a.color.set(oe.hemi[0]),a.groundColor.set(oe.hemi[1]),a.intensity=oe.hemi[2]*(Oe[3]??1);let Be=ie.r;for(let[dt,[st,at]]of[[o,oe.key],[l,oe.rim],[c,oe.fill]].entries())st.color.set(at[0]),st.intensity=at[1]*(Oe[dt]??1),st.position.set(...at[2]).multiplyScalar(Be/4),st.position.y+=ie.y,st.target.position.set(0,ie.y,0);let J=o.shadow.camera,ve=Math.max(Be,ie.h,q)*1.15;Object.assign(J,{left:-ve,right:ve,top:ve,bottom:-ve,near:.1,far:Be*7}),J.updateProjectionMatrix(),r.environment=m[U]??=Qh(oe.env[0]),r.environmentIntensity=oe.env[1],n.toneMappingExposure=oe.ex;let Se=h.userData.own;Se.uLine.value.set(oe.line),Se.uR.value=ce(ie),Se.uFoe.value=U==="foes"?1:0,Se.uFlat.value=X?1:0,h.material.color.set(oe.floor[0]),Se.uTint.value.set(oe.floor[1]),h.scale.set(ce(ie)*5.2,1,ce(ie)*5.2),u.material.uniforms.uK.value=Oe[4]??1}function Q(U){A=U;let X=Math.min(2,devicePixelRatio||1,Math.sqrt(H0/(U.w*U.h)));n.setPixelRatio(X),n.setSize(U.w,U.h,!1),ee(),k&&S&&se(),P=!0,xe()}let ce=U=>Math.max(U.r,B?q/.72:0);function ee(){if(!A||!S)return;let U=Math.min(A.fw/(2*S.r),A.fh/S.h),X=A.h/2/Math.tan(dl/2*bt),ie=Math.sin(w),pe=Math.cos(w),oe=L.reduce((Be,[J,ve])=>Math.max(Be,ie*(J-S.y)+Math.hypot(ve*X/((A.reach??A.half)-6),ve*pe)),X/U);s.aspect=A.w/A.h,s.near=Math.max(.1,oe*.2),s.far=Math.max(oe*4,oe+120),V.fit(A,U),V.view(s);let Oe=S.y+(v.on&&!A.scrolls?S.h*.14:0);s.position.set(0,Oe+Math.sin(w)*oe,Math.cos(w)*oe),s.lookAt(0,Oe,0),s.updateProjectionMatrix(),s.updateMatrixWorld();let fe=Math.max(S.h,S.r*.8);if(u.position.set(S.r*.1,fe*.85,-S.r*1.9),u.scale.set(fe*5,fe*2.6,1),B){let Be=ce(S)*.86,J=n.getPixelRatio(),ve=(at,Vi,su)=>(W.set(at,Vi,su).project(s),[(W.x*.5+.5)*A.w*J,(W.y*.5+.5)*A.h*J]),Se=(A.fx-A.half)*J,dt=(A.fx+A.half)*J,st=Math.round(J);f.material.uniforms.uBox.value.set(Se,dt,ve(0,0,-Be)[1],Math.round(ve(Be*.5,0,-Be)[0])+st%2/2,0),f.material.uniforms.uThin.value=st,h.userData.own.uClip.value.set(Se,dt)}}function se(){d.rotation.y=E+(D?Jh(oa(R/fl,0,1))*Math.PI*2:0),Go.uniforms.uT.value=1,v.frame(d.rotation.y,i.height/2/Math.tan(dl/2*bt)*V.z),K.aim(d.rotation.y,A,V.ppm),x?.userData.more?.userData.near(s),n.shadowMap.needsUpdate=!0,n.render(r,s),z++,P=!1,e.marks(T.map((U,X)=>{U.getWorldPosition(W),$.set(W.x,0,W.z);let ie=S.marks[X][6]||$.lengthSq()<.04?1:$.normalize().z;return W.project(s),{x:(W.x*.5+.5)*A.w,y:(.5-W.y*.5)*A.h,front:ie,side:S.marks[X][4],v:S.marks[X][5]}}),V.plain),K.frame(s,d.rotation.y,A,e.words?.()??[])}function He(U){if(C=0,!k||document.hidden||!S||!A){I=0;return}let X=I?Math.min(.05,(U-I)/1e3):.016;I=U,D&&(R+=X,R>=fl&&(D=!1),P=!0),!N&&Math.abs(_)>.02&&(E+=_*X,_*=Math.exp(-X*4),P=!0),V.step(X)&&(ee(),P=!0),P&&se(),D||N||V.moving||Math.abs(_)>.02?C=requestAnimationFrame(He):I=0}function xe(){k&&!C&&(C=requestAnimationFrame(He))}let Xe=()=>{D&&(E+=Jh(oa(R/fl,0,1))*Math.PI*2,D=!1)};i.addEventListener("pointerdown",U=>{if(!U.button){Xe(),N={x:U.clientX,y:U.clientY,at:U.timeStamp},_=0;try{i.setPointerCapture(U.pointerId)}catch{}xe()}}),i.addEventListener("pointermove",U=>{if(!N)return;let X=U.clientX-N.x,ie=U.clientY-N.y,pe=Math.max(1,U.timeStamp-N.at)/1e3;E+=X*.009/V.slow,_=oa(X*.009/pe,-5,5)/V.slow,(U.pointerType==="mouse"||!A.scrolls)&&(w=oa(w+ie*.005/V.slow,4*bt,60*bt),ee()),N={x:U.clientX,y:U.clientY,at:U.timeStamp},P=!0,xe()});let Gt=U=>{N&&((U.timeStamp-N.at>90||F)&&(_=0),N=null,xe())};return i.addEventListener("pointerup",Gt),i.addEventListener("pointercancel",Gt),i.addEventListener("keydown",U=>{let X={ArrowLeft:-1,ArrowRight:1}[U.key];X&&(U.preventDefault(),Xe(),E+=X*.2,P=!0,xe())}),document.addEventListener("visibilitychange",()=>{document.hidden||(P=!0,xe())}),i.addEventListener("webglcontextlost",()=>e.lost(!0)),i.addEventListener("webglcontextrestored",()=>{e.lost(!1);for(let X in m)delete m[X];let U=b?.split(",");b=null,U&&(U[0]?Ae(U[0],U[1],U[2]==="true"):Ne(U[1]))}),{show:Ae,hide:Ne,layout:Q,lens:V,ruler:K,async warm(U,X){if(b?.split(",")[1]!==X&&Ne(X),y.has(U))return;let ie=g.get(U)??we(U);g.set(U,ie),await n.compileAsync(ie,s,r),y.add(U)},primed:U=>y.has(U),start(){k=!0,P=!0,xe()},stop(){k=!1,cancelAnimationFrame(C),C=0,I=0},rest(U,X){Xe(),_=0,V.home(!0),S&&(E=(U??S.yaw)*bt,w=X===void 0?qe(S):X*bt,ee()),P=!0,k&&S&&A&&se()},spin(){R=0,D=!0,xe()},mask(U,X,ie,pe,oe,Oe){Ae(U,X,!0,!0);let fe=S,Be=Math.min((ie-2)/(2*fe.r),(pe-2)/fe.h);return D=!1,A={w:ie,h:pe,fx:ie/2,fy:pe/2,fw:ie,fh:pe,half:ie/2},n.setPixelRatio(1),n.setSize(ie,pe,!1),v.show(!1),h.visible=u.visible=f.visible=!1,x.userData.drone?.scale.setScalar(.001),E=oe*bt,w=Oe*bt,ee(),se(),h.visible=!0,i},paint(U){let X=x.userData;d.visible=U!==null,v.glow.visible=K.mesh.visible=!1,v.beams(U===!1);for(let ie of X.extra??[])ie.visible=!U;X.body.material=U?le:X.dark?.[0]??p,X.more?.userData.show(U),se()},info:()=>({model:b,fine:!!x?.userData.fine,frames:z,moving:!!C,calls:n.info.render.calls,triangles:n.info.render.triangles,geometries:n.info.memory.geometries,textures:n.info.memory.textures,w:i.width,h:i.height,yaw:d.rotation.y/bt,pitch:w/bt,zoom:V.z,sizes:K.sizes}),probe(U,X){let ie=new dr;ie.setFromCamera(new he(U/A.w*2-1,1-X/A.h*2),s);let pe=x.userData.body,oe=ie.intersectObject(pe,!1)[0];if(!oe)return null;let Oe=pe.geometry.attributes,fe=oe.point.clone();if(!Oe.skinIndex)return{bone:"",at:x.worldToLocal(fe).toArray().map(J=>+J.toFixed(2))};let Be=pe.skeleton.bones[Oe.skinIndex.getX(oe.face.a)];return{bone:Be.name,at:Be.worldToLocal(fe).toArray().map(J=>+J.toFixed(2))}}}}var ca=["walker","brute","spitter","boss","dog.shanghai","dog.tokyo","charger.shanghai","charger.tokyo","siege.shanghai","siege.tokyo"],jh=i=>typeof i=="object"&&i!==null&&!Array.isArray(i),Q0=i=>{let e=typeof i=="number"||typeof i=="string"||i===!0?Math.floor(Number(i)):0;return e>=2?2:e>=1?1:0},j0=i=>{try{let e=JSON.parse(i);return jh(e)&&jh(e.foes)?e:null}catch{return null}};function ml(i){if(i==null||i==="")return{found:"none",level:()=>2};let e=j0(i);return e?{found:"ok",level:t=>Object.hasOwn(e.foes,t)?Q0(e.foes[t]):0}:{found:"broken",level:()=>2}}var Z_={nothing:'{"v":1,"foes":{}}',lit:JSON.stringify({v:1,foes:Object.fromEntries(ca.map(i=>[i,1]))}),full:JSON.stringify({v:1,foes:Object.fromEntries(ca.map(i=>[i,2]))}),mixed:'{"v":1,"foes":{"walker":2,"brute":1,"dog.shanghai":2,"charger.shanghai":1,"siege.tokyo":1}}',torn:'{"v":1,"foes":{"walker":2,',odd:'{"v":1,"foes":{"walker":"2","brute":true,"spitter":null,"boss":-4,"dog.shanghai":9,"dog.tokyo":{},"crow.london":2}}',later:'{"v":7,"foes":{"walker":2,"brute":1},"machines":{"swarm":1}}',wrong:"[1,2,3]"},$h=i=>JSON.stringify({v:1,foes:/^[12]$/.test(i)?Object.fromEntries(ca.map(e=>[e,+i])):Object.fromEntries(i.split(",").map(e=>e.split(":")).filter(([e])=>ca.includes(e)).map(([e,t])=>[e,+(t??2)]))});var ha={cn:"family-v1-cn-1920.webp",us:"family-v1-us-1920.webp",ru:"family-v1-eu-1920.webp"};document.head.append(Object.assign(document.createElement("style"),{textContent:Sl+Gh+Yh}));var $0=["cn","us","ru"],be={arsenal:"anvil",family:!1,sys:null,foes:"walker",town:"shanghai"},ua=new Map,H={},Ge=null,ft="",Te=null,gn=!1,Vt=null,Dr=null,da=null,fa="",gl=i=>String(i).padStart(2,"0"),Dt=(i,...e)=>i.replaceChildren(...e.flat(9).filter(t=>t!=null&&t!==!1&&t!=="")),pa=ml(null),nu=()=>{let i=Ge.ask("seen");pa=ml(i===null?Ge.seen():$h(i))},yl=(i,e=be.town)=>oi(i)?`${i}.${e}`:i,Hi=(i,e)=>pa.level(yl(i,e)),bl=i=>(oi(i)&&!Hi(i)?Lr.find(e=>Hi(i,e)):null)??be.town,eg=i=>ua.get(i)??(ua.set(i,new Promise(e=>{let t=document.createElement("script");t.src=`portal-models/${i}.js`,t.onload=()=>e(!0),t.onerror=()=>{t.remove(),ua.delete(i),e(!1)},document.body.append(t)})),ua.get(i)),xl=new Set,iu=()=>ft==="arsenal"&&!xl.has(be.sys)&&ha[be.sys]?`assets/${ha[be.sys]}`:null,ma=()=>be.family&&!!iu();function tg(){let[i,e]=Ge.words(),t=Gi[i],{h:n,en:r}=Ge,s=t.num,a=x=>x.toLocaleString("en-US"),o=(x,S)=>({name:t.bars[x],k:S.k,say:t.said[x](S,be[ft])});if(ma())return{small:[e.nav.arsenal],name:e.arsenal[be.sys].name,two:!0,code:t.family,line:t.familyLine,id:null,bars:[],nums:[],trait:null};if(ft==="arsenal"){let x=be.arsenal,S=`${x}.${be.sys}`,T={small:[e.nav.arsenal,i==="zh"?r(ig[x]):null,t.class[x]],name:e.unit[x][0],code:`${e.unit[x][0]} · ${t.pattern[be.sys]}`,line:t.line[x]};if(!Nr(x))return{...T,id:null,empty:t.emptyLine,bars:["fire","guard","move"].map(I=>({name:t.bars[I],k:0,say:"—"})),nums:["range","ammo","crew","price"].map(I=>[s[I][0],"—"]),trait:[t.trait,t.empty,t.emptyNote]};let E=kl(x),[w,C]=t.does[x](E);return{...T,id:S,marks:t.marks[S],bars:["fire","guard","move"].map(I=>o(I,E.bars[I])),nums:[[s.range[0],a(E.range),s.range[1],E.least?t.sub.least(E.least):E.pierce?t.sub.clear(E.pierce):""],[s.ammo[0],a(E.ammo),s.ammo[1],x==="wick"?t.sub.rifle:t.sub.shot(E.period)],x==="wick"?[s.men[0],E.crew,s.men[1],t.sub.most(E.most,e.unit[x][2])]:[s.crew[0],E.crew,s.crew[1],t.sub.board],[s.price[0],a(E.price),s.price[1],E.price?t.sub.most(E.most,e.unit[x][2]):t.sub.free]],trait:[t.trait,w,C,t.weak[x](E)],tale:t.tales[S]}}let l=be.foes,c=t.foe[l],h=oi(l),u=Fl(l,h?be.town:void 0),f=yl(l),d=Hi(l),[p,m]=Sa(l),v=[t.kinds[p],t.no(gl(m.indexOf(l)+1),gl(m.length))],g=u.where?.map(x=>t.towns[x]).join(i==="zh"?"、":", ")??null,y=[s.where[0],n("span",{class:"zh"},g??t.every),"",""],b=typeof c.also=="object"?c.also[be.town]:c.also??"";return d?d===1?{small:[...v,t.half],name:c.name,code:b,line:c.line,id:f,dark:!0,bars:["harm","tough","speed"].map(x=>({name:t.bars[x],k:0,say:t.unknown})),nums:[...["n","speed","wave"].map(x=>[s[x][0],"—"]),y],trait:[t.next,null,t.toFull]}:{small:v,name:c.name,code:b,line:c.line,id:f,marks:t.marks[f],bars:["harm","tough","speed"].map(x=>o(x,u.bars[x])),nums:[[s.n[0],a(u.n),"",typeof c.unit=="function"?c.unit(u):c.unit],[s.speed[0],u.speed,s.speed[1],""],[s.wave[0],i==="zh"?[n("small",{},"第"),u.wave]:[n("small",{},"Wave"),u.wave],i==="zh"?u.after?t.after:s.wave[1]:u.after?t.after:"",""],y],trait:[t.counter,null,c.do(u)]}:{small:v,name:t.blank,id:null,line:t.blankLine,bars:[],nums:[],trait:null,rumour:[t.rumour(g),t.toLit]}}function ng(i,e){Ge=e,ft=i,be.sys??=Ge.arsenal(),xl.clear(),nu(),be.town=bl(be.foes);let{h:t,button:n,sheet:r,go:s}=Ge,[,a]=Ge.words(),o=i==="arsenal"?"foes":"arsenal";if(!Vt){Vt=t("canvas",{tabindex:"0",role:"img"});try{Te=pl(Vt,{marks:ag,words:og,lost:h=>{gn=h,H.lost&&si(h)}})}catch(h){console.info(h),gn=!0}}let l=Gi[Ge.words()[0]],c=r(i,a.nav[i],"",[H.view=t("div",{class:"view"},Vt,H.big=t("img",{class:"fam",hidden:!0,decoding:"async"}),H.lines=t("div",{class:"marks","aria-hidden":"true"}),Te?.ruler.el,Te?.lens.el,H.lost=t("div",{class:"gonepic",hidden:!0})),H.free=t("div",{class:"free"},H.none=t("div",{class:"none"})),t("div",{class:"lside"},H.id=t("div",{class:"id"}),H.bars=t("div",{class:"bars"}),H.trait=t("div",{class:"trait"})),t("div",{class:"rside"},H.nums=t("dl",{class:"nums"}),H.set=t("div",{class:"set"})),H.sys=t("div",{class:"sys",role:"group"}),H.card=t("button",{type:"button",class:"famcard","data-key":"family",hidden:!0,onclick:()=>ri("family",!0)},H.thumb=t("img",{alt:"",decoding:"async",onerror:()=>{xl.add(be.sys),vl()}}),H.said=t("span",{class:"zh"})),H.kinds=t("div",{class:"kinds",role:"group"}),H.strip=t("div",{class:"strip",role:"group"})]);return Te&&(Te.lens.el.append(Te.ruler.btn),Te.lens.words(),Te.ruler.words()),c.classList.add("room"),c.querySelector(".grow").after(t("nav",{class:"tools"},n("",()=>s(o),a.nav[o]))),si(gn),vl(),requestAnimationFrame(()=>{Vt.isConnected&&(Dr?.disconnect(),(Dr=new ResizeObserver(lg)).observe(H.view),Dr.observe(H.free),da?.disconnect(),(da=new IntersectionObserver(h=>{Te&&(h.at(-1).isIntersecting&&!ma()?Te.start():Te.stop())})).observe(Vt))}),c}var ig={anvil:"Anvil",owl:"Falcon",rain:"Flail",wick:"Wick",herd:"Shepherd",mule:"Mule"};function ri(i,e){be[i]=e,i==="arsenal"&&(be.family=!1),nu(),i==="foes"&&(be.town=bl(e));let t=document.activeElement?.dataset?.key;vl(),t&&H.strip.parentNode.querySelector(`[data-key="${t}"]`)?.focus({preventScroll:!0})}function vl(){let[i,e]=Ge.words(),t=Gi[i],{h:n,button:r,en:s}=Ge,a=tg(),o=ft==="arsenal",l=o?Ir:Pr,c=be[ft],h=iu(),u=ma();H.card.hidden=!h,H.big.hidden=!u,H.view.classList.toggle("posed",u),H.view.parentNode.classList.toggle("hasfam",!!h),h?(H.thumb.getAttribute("src")!==h&&(H.thumb.src=h),H.said.textContent=t.family,H.card.classList.toggle("on",u),H.card.setAttribute("aria-pressed",String(u))):H.thumb.removeAttribute("src"),u?(H.big.src=h,H.big.alt=t.familyOf(e.arsenal[be.sys].name)):H.big.removeAttribute("src"),Dt(H.id,n("div",{class:"small"},a.small.filter(Boolean).map(g=>n("span",{},g))),n("h2",{class:"zh"+(a.name.length>(i==="zh"?5:9)?" long":"")+(a.two?" two":"")},a.name),a.code?n("div",{class:"code2"},n("span",{class:"zh"},a.code)):null,n("p",{},a.line)),Dt(H.bars,a.bars.map(g=>n("div",{class:"b"},n("div",{},n("span",{class:"zh"},g.name),n("small",{},g.say)),n("div",{class:"bar",role:"img","aria-label":`${g.name} ${Math.round(g.k*100)}%`},n("i",{style:`width:${g.k*100}%`}))))),Dt(H.trait,a.trait?[n("div",{class:"k"},n("span",{class:"zh"},a.trait[0])),a.trait[1]?n("h3",{class:"zh"},a.trait[1]):null,a.trait.slice(2).filter(Boolean).map(g=>n("p",{},g))]:null,a.tale?n("div",{class:"tale"},n("b",{},t.tale),n("p",{},a.tale," ",n("small",{},t.taleNote))):null),Dt(H.nums,a.nums.map(([g,y,b,x])=>n("div",{},n("dt",{},g),n("dd",{},n("span",{class:"num"},y),b?n("small",{},b):null),x?n("dd",{class:"sub"},x):null))),H.sys.setAttribute("aria-label",o?t.sys:t.pickTown);let f=(g,y,b,...x)=>n("button",{type:"button",class:y?"on":"","data-key":g,"aria-pressed":String(y),onclick:b},...x);Dt(H.sys,o?$0.map(g=>f(g,be.sys===g,()=>ri("sys",g),Ge.fed(g))):oi(c)?Lr.map(g=>f(g,be.town===g,()=>ri("town",g),n("span",{},t.towns[g]),n("small",{},Hi(c,g)?t.foe[c].also[g]:t.rumoured))):null);let d=Ge.arsenal()===be.sys,p=e.arsenal[be.sys];Dt(H.set,o?[n("button",{type:"button",class:"pick"+(d?" mine":" go2"),"data-key":"set","aria-pressed":String(d),onclick:()=>{Ge.arsenal(be.sys),ri("sys",be.sys)}},d?e.arsenal.picked:e.arsenal.pick),n("div",{class:"edge"},n("b",{class:"zh"},p.line),n("small",{class:"trial"},e.arsenal.trial),n("p",{},p.rule))]:rg(t,n));let m=g=>`grid-column:span ${Math.max(1,g.length)}`;H.kinds.setAttribute("aria-label",t.pickKind),Dt(H.kinds,o?null:Zt.map(([g,y])=>y.length?f(g,y.includes(c),()=>ri("foes",y[0]),n("span",{class:"zh"},t.kinds[g])):n("span",{class:"gone"},n("span",{class:"zh"},t.kinds[g]),n("small",{},t.unseen)))),o||[...H.kinds.children].forEach((g,y)=>{g.style.cssText=m(Zt[y][1])}),H.strip.setAttribute("aria-label",o?t.pickClass:t.pickFoe),H.strip.parentNode.style.setProperty("--n",o?l.length:Zt.reduce((g,[,y])=>g+Math.max(1,y.length),0));let v=g=>{let y=g===c&&!u,b=o||y?be.town:bl(g),x=o?2:Hi(g,b),S=o?!Nr(g):!x,T=o?`${g}.${be.sys}`:yl(g,b),E=(o?!S:x)?_l[T]??Ge.shapes[T]:null;return n("button",{type:"button",class:(y?"on":"")+(S?" off":"")+(x===1?" half":""),"data-key":g,"aria-pressed":String(y),onclick:()=>ri(ft,g)},n("i",{style:E?`-webkit-mask-image:url(${E});mask-image:url(${E})`:"",class:E?"":"nil"}),n("span",{class:"zh"},o?e.unit[g][0]:S?t.blank:t.foe[g].name),n("small",{},o?S?t.empty:e.unit[g][1]:gl(Sa(g)[1].indexOf(g)+1)))};Dt(H.strip,o?l.map(v):Zt.map(([,g])=>g.length?g.map(v):n("i",{class:"gap","aria-hidden":"true"}))),H.strip.querySelector(".on")?.scrollIntoView?.({block:"nearest",inline:"center"}),Vt.setAttribute("aria-label",t.model(a.name)),Dt(H.none,a.empty?[n("div",{class:"seal tall"},t.empty),n("p",{},a.empty)]:a.rumour?[n("div",{class:"zh rumour"},a.rumour[0]),n("p",{},a.rumour[1])]:null),H.none.hidden=!a.empty&&!a.rumour,H.none.classList.toggle("heard",!!a.rumour),ru(a)}var rg=(i,e)=>{let t=Pr.flatMap(o=>(oi(o)?Lr:[void 0]).map(l=>Hi(o,l))),n=t.filter(Boolean).length,r=pa.found==="ok",[s,a]=i.found(Zt.filter(([,o])=>o.length).length,Zt.length,n,r?t.filter(o=>o===2).length:void 0);return[e("p",{class:"found"},e("span",{},s," ·")," ",e("span",{},a)),r?null:e("p",{},pa.found==="none"?i.open:i.broken)]};function si(i,e){let[t,n]=Ge.words(),r=Gi[t],{h:s,button:a}=Ge;H.lost.hidden=!i,i&&Dt(H.lost,e?[s("p",{},n.late[1]),a("pick",e,n.late[2])]:[s("span",{class:"zh"},r.lost),s("p",{},r.lostLine)])}async function ru(i){let e=ma(),t=fa=[i.id,ft,!!i.dark,be.sys,be[ft],e].join(),{h:n}=Ge;if(!Te||(e?(Te.rest(),Te.stop()):Vt.isConnected&&Te.start(),H.words=i.marks??[],Dt(H.lines,H.words.length?sg():null,H.words.map((o,l)=>n("div",{class:"m","data-m":l},n("span",{},o)))),H.lines.classList.remove("on"),e))return;if(!i.id){Te.hide(ft);return}let r=!i.dark&&i.id in Ht,s=()=>{Te.show(i.id,ft,!!i.dark),Ge.held()&&Te.rest()};if(r&&Te.primed(i.id)){si(gn),s();return}r&&Oh(i.id).then(o=>o&&fa===t&&!gn&&Te.warm(i.id,ft).then(()=>{fa===t&&Vt.isConnected&&(si(gn),s())})).catch(o=>console.info(o));let a=await Promise.all(xn[i.id].files.map(eg));if(!(fa!==t||!Vt.isConnected||r&&Te.primed(i.id))){if(!a.every(Boolean)){Te.hide(ft),H.words=[],Dt(H.lines),si(!0,()=>{si(gn),ru(i)});return}si(gn),s()}}var sg=()=>{let i=document.createElementNS("http://www.w3.org/2000/svg","svg");return i.append(...H.words.flatMap(()=>["polyline","rect"].map(e=>document.createElementNS("http://www.w3.org/2000/svg",e)))),i},Ct=null;function ag(i,e){if(H.lines?.classList.toggle("away",!e),!H.lines?.isConnected||!Ct||i.length!==H.words.length)return;let t=H.lines.firstChild;t&&(t.setAttribute("viewBox",`0 0 ${Ct.w} ${Ct.h}`),H.lines.classList.add("on"),i.forEach((n,r)=>{let s=H.lines.children[r+1],a=n.side<0,o=s.offsetWidth,l=a?Ct.fx-Ct.fw/2:Ct.fx+Ct.fw/2-o,c=Ct.fy-Ct.fh/2+n.v*Ct.fh,h=a?l:l+o,u=a?l+o:l;s.style.transform=`translate(${l.toFixed(1)}px,${c.toFixed(1)}px)`;let f=c+s.offsetHeight+3,d=t.children[r*2],p=t.children[r*2+1],m=n.front<-.25;d.setAttribute("points",`${h.toFixed(1)},${f.toFixed(1)} ${u.toFixed(1)},${f.toFixed(1)} ${n.x.toFixed(1)},${n.y.toFixed(1)}`),p.setAttribute("x",(n.x-3).toFixed(1)),p.setAttribute("y",(n.y-3).toFixed(1)),p.setAttribute("width",6),p.setAttribute("height",6);for(let v of[d,p,s])v.classList.toggle("far",m)}))}var og=()=>{if(!H.lines?.classList.contains("on")||H.lines.classList.contains("away"))return[];let i=H.view.getBoundingClientRect();return[...H.lines.querySelectorAll(".m")].map(e=>{let t=e.getBoundingClientRect();return[t.left-i.left,t.top-i.top,t.right-i.left,t.bottom-i.top]})};function lg(){if(!Vt.isConnected||!Te)return;let i=H.view.getBoundingClientRect(),e=H.free.getBoundingClientRect(),t=getComputedStyle(H.view).position==="absolute",n=t?0:10;if(!i.width||!i.height)return;let r=e.left-i.left+e.width/2,[s,a]=[H.id.parentNode,H.nums.parentNode].map(o=>o.getBoundingClientRect());Ct=t?{w:i.width,h:i.height,fx:r,fy:e.top-i.top+e.height/2,fw:e.width,fh:e.height,half:Math.min(r-s.right+i.left,a.left-i.left-r)-20}:{w:i.width,h:i.height,fx:i.width/2,fy:i.height/2+14,fw:i.width-2*n,fh:i.height-40,half:i.width/2,reach:Math.min(i.width/2,i.height*.65),scrolls:!0},Te.layout(Ct),Ge.held()&&Te.rest()}function cg(){Te?.stop(),Dr?.disconnect(),da?.disconnect(),Dr=da=null}globalThis.LSDOSSIER={room:ng,leave:cg,pick:ri,createStage:pl,MODELS:xn,FINE:Ht,FAMILY:ha,get stage(){return Te},at:be,OURS:Ir,THEIRS:Pr,info:()=>({side:ft,...be,dead:gn,...Te?.info()})};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.3
  *)
*/
