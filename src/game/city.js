// Which city this page shows (docs/design/TECH.md 10.1). First import of main.js and of the test ground: nearly every other module works things out from the map as it loads.
// ?city=shanghai | tokyo | block8. Anything else, or nothing, is Block 8. The rest of the page asks `layout.free`: false is Block 8 with its grid of streets, exactly as it always was.
import { useCity } from '../shared/layout.js';
useCity(typeof location === 'undefined' ? null : new URLSearchParams(location.search).get('city'));
