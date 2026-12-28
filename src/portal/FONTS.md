# 门户页的字体

两种字体都随页面分发（子集、woff2、base64 写在 `fonts.css` 里），都是 SIL Open Font License 1.1，允许做子集、嵌入和商用；不能单独出售字体文件。

| 用途 | 字体 | 来源 | 取了什么 |
|---|---|---|---|
| 中文标题、英文标题 `LS Serif` | 思源宋体 Noto Serif SC 2.02，© 2017–2023 Adobe | 本机 `C:\Windows\Fonts\NotoSerifSC-VF.ttf`（上游 github.com/notofonts/noto-cjk） | 字重 900；只有 `text.js` 的 `serif()` 列出的字 |
| 西文标签和数字 `LS Cond` | Barlow Condensed，© 2017 The Barlow Project Authors | github.com/google/fonts 的 `ofl/barlowcondensed`（下载在 `.tmp/fonts/`，含 `OFL.txt`） | 字重 500、700；ASCII 加 `· × − – — ° ’ “ ”`；等宽数字用字体自带的 `tnum` |

许可全文：https://openfontlicense.org 。

**文案改了就重跑** `python tools/portal-font.py`，再跑 `node tools/portal-build.mjs`。`.tmp` 清空过的话先装工具、重新下载 Barlow：

```
pip install --target E:\last-street\.tmp\py fonttools brotli
```

漏跑也不会出乱码，只是缺的字会换成系统字体；`node tools/portal-check.mjs` 会查出来。玩家昵称什么字都可能有，不用宋体，用正文字体加粗。
