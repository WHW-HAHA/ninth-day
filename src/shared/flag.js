// The flags of the three federations, as the owner drew them: docs/design/ninth-day/flags/ (asia-v1, america-v1, europe-v2: the simpler one he chose on 30 December), letter for letter (tools/portal-check.mjs, "words", compares them). Nothing about them may be changed here, not a line and not a colour; when he draws a new one, put the new text in.
// One piece for every page: the portal, the works, the start page of the game. It makes text, so it needs no page. Which places a flag may stand in is decided page by page; where it would be too small to read (a tab), only the name stands.
// Keys: the short names the game's address and the browser's memory use. cn: Asian, us: American, ru: European Federation.
export const FLAGS = {
  cn: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1536 1024">
<rect width="1536" height="1024" fill="#53010a"/>
<path d="M777,127 L777,288 L961,397 L961,602 L1097,682 L1097,317Z" fill="#feefd0"/>
<path d="M759,127 L759,288 L575,397 L575,602 L439,682 L439,317Z" fill="#feefd0"/>
<path d="M583,618 L768,726 L953,618 L1096,703 L768,892 L440,703Z" fill="#feefd0"/>
<path d="M768,360 C774,420.5 783,460.5 798,476.5 C811,492.5 840,502.5 871.5,508.5 C840,514.5 811,524.5 798,540.5 C783,556.5 774,596.5 768,657 C762,596.5 753,556.5 738,540.5 C725,524.5 696,514.5 664.5,508.5 C696,502.5 725,492.5 738,476.5 C753,460.5 762,420.5 768,360Z" fill="#e99f17"/>
</svg>`,
  us: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1536 1024">
<rect width="1536" height="1024" fill="#0a1f44"/>
<path d="M787,345 L796.5,474 L827,846 L915,846 L821.5,474Z" fill="#feefd0"/>
<path d="M801,368 L832.5,474 L944,846 L1023,846 L855,474Z" fill="#feefd0"/>
<path d="M868,473 L878,473 L1140,846 L1051,846Z" fill="#feefd0"/>
<path d="M749,345 L739.5,474 L709,846 L621,846 L714.5,474Z" fill="#feefd0"/>
<path d="M735,368 L703.5,474 L592,846 L513,846 L681,474Z" fill="#feefd0"/>
<path d="M668,473 L658,473 L396,846 L485,846Z" fill="#feefd0"/>
<path d="M768,111.1 C772.4,155.9 779.1,185.5 790.2,197.3 C799.8,209.2 821.3,216.6 844.6,221 C821.3,225.4 799.8,232.8 790.2,244.7 C779.1,256.5 772.4,286.1 768,330.9 C763.6,286.1 756.9,256.5 745.8,244.7 C736.2,232.8 714.7,225.4 691.4,221 C714.7,216.6 736.2,209.2 745.8,197.3 C756.9,185.5 763.6,155.9 768,111.1Z" fill="#e99f17"/>
</svg>`,
  ru: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1536 1024">
<rect width="1536" height="1024" fill="#013f44"/>
<path d="M439,262 L505,262 L505,322 L569,322 L569,262 L635,262 L635,765 L439,590Z" fill="#feefd0" fill-rule="evenodd"/>
<path d="M1097,262 L1031,262 L1031,322 L967,322 L967,262 L901,262 L901,765 L1097,590Z" fill="#feefd0" fill-rule="evenodd"/>
<path d="M653,128 L727,128 L727,196 L809,196 L809,128 L883,128 L883,781 L768,884 L653,781Z M768,300 C812,344 842,396 842,450 L842,640 L768,706 L694,640 L694,450 C694,396 724,344 768,300Z" fill="#feefd0" fill-rule="evenodd"/>
<path d="M768.0,387.9 C771.7,425.4 777.3,450.2 786.6,460.2 C794.7,470.1 812.6,476.3 832.2,480.0 C812.6,483.7 794.7,489.9 786.6,499.8 C777.3,509.8 771.7,534.6 768.0,572.1 C764.3,534.6 758.7,509.8 749.4,499.8 C741.3,489.9 723.4,483.7 703.8,480.0 C723.4,476.3 741.3,470.1 749.4,460.2 C758.7,450.2 764.3,425.4 768.0,387.9Z" fill="#e99f17"/>
</svg>`,
};
/** A flag as HTML. name: what a screen reader says. The page sets only its width (.flag { width: … }); the height follows, three to two. It stands in a flex or grid row; elsewhere the page adds display: block. */
export const flag = (k, name, cls = '') => `<span class="flag ${cls}" role="img" aria-label="${name}" data-flag="${k}" style="flex:none;aspect-ratio:3/2">${FLAGS[k].replace('<svg ', '<svg aria-hidden="true" style="display:block;width:100%;height:100%" ')}</span>`;
