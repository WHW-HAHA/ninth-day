#!/bin/bash
# all review pictures for the models: bash tools/sheet.sh [only names matching regex]
cd "$(dirname "$0")/.."; RAW=docs/play/draft/models/raw; OUT=docs/play/draft/models; rm -rf $RAW; mkdir -p $RAW
G="view=game&d=150&crop=240,160"; J=(
 "anvil_game=m=anvil&$G" "anvil_front_game=m=anvil&$G&ry=205&aim=-25" "anvil_close=m=anvil&view=close" "anvil_back=m=anvil&view=close&ry=-35"
 "rain_game=m=rain&$G" "rain_front_game=m=rain&$G&ry=205" "rain_close=m=rain&view=close" "rain_back=m=rain&view=close&ry=-35"
 "wick_game=m=wick&$G" "wick_front_game=m=wick&$G&ry=205" "wick_close=m=wick&view=close" "wick_back=m=wick&view=close&ry=-35&s=walk&t=0.35"
 "owl_game=m=owl&$G" "owl_front_game=m=owl&$G&ry=205" "owl_close=m=owl&view=close" "owl_back=m=owl&view=close&ry=-35"
 "brute_game=m=brute&$G&ry=205" "brute_close=m=brute&view=close&ry=150&zoom=.85" "brute_attack=m=brute&view=close&s=attack&t=.5&ry=150" "brute_die=m=brute&view=close&s=die&t=1&ry=120"
 "spitter_game=m=spitter&$G&ry=205" "spitter_close=m=spitter&view=close&ry=150&zoom=.85" "spitter_attack=m=spitter&view=close&s=attack&t=.72&ry=150" "spitter_die=m=spitter&view=close&s=die&t=1&ry=120"
 "boss_game=m=boss&$G&ry=205" "boss_back_game=m=boss&$G&ry=30" "boss_close=m=boss&view=close&ry=150&zoom=.9" "boss_attack=m=boss&view=close&s=attack&t=1.35&ry=150&el=15&zoom=1.35" "boss_die=m=boss&view=close&s=die&t=3&ry=150"
 "barricade_ok_game=m=barricade&view=game&d=150&crop=240,160&ry=180" "barricade_ok_close=m=barricade&view=close&ry=20&zoom=.85" "barricade_hurt_close=m=barricade&s=hurt&view=close&ry=20&zoom=.85" "barricade_broken_close=m=barricade&s=broken&view=close&ry=20&zoom=.85" "barricade_broken_game=m=barricade&s=broken&view=game&d=150&crop=240,160&ry=180"
 "relay_lit_game=m=relay&$G&ry=-20" "relay_dark_game=m=relay&$G&ry=-20&s=dark&t=.4" "relay_lit_close=m=relay&view=close&ry=-25" "relay_dark_close=m=relay&view=close&ry=-25&s=dark&t=.4"
 "respawn_close=m=respawn&view=close" "units_top=m=units&view=top&team=mate&vw=1500&vh=560&zoom=.42" "units_white=m=units&view=game&d=150&crop=600,220&ry=205&team=other"
 "units_sil=m=units&view=game&d=150&sil=1&crop=600,220&ry=30" "units_lit=m=units&view=game&d=150&crop=600,220&ry=30" )
S=(); for j in "${J[@]}"; do [[ -z "$1" || "${j%%=*}" =~ $1 ]] && S+=("$j"); done
node tools/build-models.mjs && node tools/models.mjs $RAW "${S[@]}" && python tools/models-sheet.py $RAW $OUT; rm -rf $RAW
