// The flags of the three federations, as the owner drew them: docs/design/ninth-day/flags/*-v1.svg, letter for letter (tools/portal-check.mjs, "words", compares them). Nothing about them may be changed here, not a line and not a colour; when he draws a new one, put the new text in.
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
<path d="M793,124 L793,210 L833,210 L833,176 L879,176 L879,272 L855,272 L855,340 L880,340 L880,307 L923,307 L923,340 L957,340 L957,307 L1000,307 L1000,340 L1032,340 L1032,307 L1080,307 L1080,368 L1055,395 L1055,593 L768,850 L481,593 L481,395 L456,368 L456,307 L504,307 L504,340 L536,340 L536,307 L579,307 L579,340 L613,340 L613,307 L656,307 L656,340 L681,340 L681,272 L657,272 L657,176 L703,176 L703,210 L743,210 L743,124Z" fill="#feefd0"/>
<path d="M768,247 C822,312 861,395 861,465 C861,465 861,716 861,716 C861,716 768,800 768,800 C768,800 675,716 675,716 C675,716 675,465 675,465 C675,395 714,312 768,247Z" fill="#013f44"/>
<path d="M899,419 L911.5,407 L924,419 L924,531 L899,531Z" fill="#013f44"/>
<path d="M949,419 L961.5,407 L974,419 L974,531 L949,531Z" fill="#013f44"/>
<path d="M1000,419 L1012.5,407 L1025,419 L1025,531 L1000,531Z" fill="#013f44"/>
<path d="M637,419 L624.5,407 L612,419 L612,531 L637,531Z" fill="#013f44"/>
<path d="M587,419 L574.5,407 L562,419 L562,531 L587,531Z" fill="#013f44"/>
<path d="M536,419 L523.5,407 L511,419 L511,531 L536,531Z" fill="#013f44"/>
<path d="M768,307.9 C771.6,344.2 777,368.2 786,377.8 C793.8,387.4 811.2,393.4 830.1,397 C811.2,400.6 793.8,406.6 786,416.2 C777,425.8 771.6,449.8 768,486.1 C764.4,449.8 759,425.8 750,416.2 C742.2,406.6 724.8,400.6 705.9,397 C724.8,393.4 742.2,387.4 750,377.8 C759,368.2 764.4,344.2 768,307.9Z" fill="#e99f17"/>
</svg>`,
};
/** A flag as HTML. name: what a screen reader says. The page sets only its width (.flag { width: … }); the height follows, three to two. It stands in a flex or grid row; elsewhere the page adds display: block. */
export const flag = (k, name, cls = '') => `<span class="flag ${cls}" role="img" aria-label="${name}" data-flag="${k}" style="flex:none;aspect-ratio:3/2">${FLAGS[k].replace('<svg ', '<svg aria-hidden="true" style="display:block;width:100%;height:100%" ')}</span>`;
