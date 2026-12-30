// 标记图集里有哪些字（STYLE.md §2「大字」）。只有数据：tools/style-font.mjs 按它做字体子集，style-marks.js 按它排图集。
// 加字：写进 HANZI，跑 node tools/style-font.mjs，再打包。图集是 1024 见方，汉字一格 72 像素、每行 14 个，最多 10 行（140 个）；西文在汉字下面，一格高 72，最多 3 行（约 50 个）。只往后加，不改已有的字。
export const HANZI = '北南东西中美俄关口街坊号门闸塔灯亮着的地方是我们在城守这条点活到天静默第八区射界米止禁步行线补给医停机库入出環壁関防砲層外甲结集弄二三四限高内枢';
export const LATIN = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ·-/.+';
