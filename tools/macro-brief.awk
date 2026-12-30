# short reminder of section 1 of CLAUDE.md for the UserPromptSubmit hook: titles only, taken from the file each time
/^## / { n++ }
n == 1 && /^\*\*边界/ { edge = 1 }
n == 1 && (/^[0-9]+\. \*\*/ || /^   ? ? ?- \*\*/) { s = $0; i = index(s, "**"); r = substr(s, i + 2); e = index(r, "**"); if (!seen++) print "【宏要求标题；全文在 CLAUDE.md 第一节，以全文为准。处理前先对照】"; print substr(s, 1, i - 1) substr(r, 1, e - 1) }
n == 1 && (/^- 评审的意见不等于/ || /^\*\*每份交付处理完自查/) { print }
END { if (!seen) print "MACRO NOT LOADED: read CLAUDE.md section 1 by hand before acting." }
